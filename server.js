require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { generateBackgroundImage, generateJobText, fetchImageAsBase64, testOpenRouterConnection } = require('./server/ai-service');
const { curatedBackgrounds } = require('./server/templates-data');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust reverse proxy headers (required for Render & cloud hosts)
app.set('trust proxy', 1);

// Basic security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

// Middleware
app.use(cors());
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Helper: validate that a URL is a safe public http/https URL (prevents SSRF)
function isSafeExternalHttpUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || rawUrl.length > 2048) return false;
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch (_) {
    return false;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local') ||
    /^10\./.test(host) ||
    /^192\.168\./.test(host) ||
    /^169\.254\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
  ) {
    return false;
  }
  return true;
}

// Helper: safely clamp string fields from request body
function sanitizeTextField(value, maxLen = 500) {
  if (value === undefined || value === null) return undefined;
  return String(value).trim().slice(0, maxLen);
}

// Serve frontend static files from "public" directory
app.use(express.static(path.join(__dirname, 'public')));

/**
 * Health check & AI Provider status
 */
app.get('/api/status', (req, res) => {
  const provider = (process.env.AI_IMAGE_PROVIDER || 'openai').toLowerCase().trim();

  const hasOpenAiKey = Boolean(
    process.env.OPENAI_API_KEY && 
    !process.env.OPENAI_API_KEY.includes('your_openai_api_key_here')
  );
  const hasHuggingFace = Boolean(
    process.env.HUGGINGFACE_TOKEN && 
    !process.env.HUGGINGFACE_TOKEN.includes('your_huggingface_token_here')
  );
  const hasStabilityKey = Boolean(
    process.env.STABILITY_API_KEY && 
    !process.env.STABILITY_API_KEY.includes('your_stability_api_key_here')
  );
  const hasOpenRouterKey = Boolean(
    process.env.OPENROUTER_API_KEY &&
    !process.env.OPENROUTER_API_KEY.includes('your_openrouter_api_key_here')
  );

  // A key is "configured" if any image key OR the OpenRouter text key is set
  const hasAnyKey = hasOpenAiKey || hasHuggingFace || hasStabilityKey || hasOpenRouterKey;

  res.json({
    status: 'online',
    appName: 'HirePoster AI API',
    currentProvider: provider,
    hasConfiguredKey: hasAnyKey,
    hasOpenRouterKey,            // used by frontend to show accurate AI copy status
    textAIProvider: hasOpenRouterKey ? 'OpenRouter' : (hasOpenAiKey ? 'OpenAI' : null),
    providers: {
      openrouter: {
        name: 'OpenRouter (Free LLM)',
        type: 'Free Text AI',
        requiresKey: true,
        ready: hasOpenRouterKey,
        description: 'Free access to powerful LLMs (Mistral, Llama, Gemma) via OpenRouter for recruitment copy generation.'
      },
      openai: {
        name: 'OpenAI DALL-E 3',
        type: 'Commercial AI Model',
        requiresKey: true,
        ready: hasOpenAiKey,
        description: 'Ultra-high quality photo-realistic studio images via OpenAI API.'
      },
      huggingface: {
        name: 'Hugging Face (FLUX.1-schnell)',
        type: 'Free Tier Available',
        requiresKey: true,
        ready: hasHuggingFace,
        description: 'Community FLUX & SDXL models via Hugging Face token.'
      },
      stability: {
        name: 'Stability AI (SDXL)',
        type: 'Commercial AI Model',
        requiresKey: true,
        ready: hasStabilityKey,
        description: 'Industry-standard Stable Diffusion XL image synthesis.'
      }
    }
  });
});

/**
 * AI Background Image Generator Endpoint
 */
app.post('/api/generate-background', async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_REQUEST',
        message: 'Request body must be a JSON object.'
      });
    }
    const prompt = sanitizeTextField(req.body.prompt, 1000);
    const jobTitle = sanitizeTextField(req.body.jobTitle, 150);
    const industry = sanitizeTextField(req.body.industry, 150);
    const style = sanitizeTextField(req.body.style, 80);

    const result = await generateBackgroundImage({ prompt, jobTitle, industry, style });

    if (!result.success) {
      const statusCode = result.code === 'MISSING_API_KEY' ? 400 : 500;
      return res.status(statusCode).json(result);
    }

    return res.json(result);
  } catch (err) {
    console.error('Error in /api/generate-background:', err);
    return res.status(500).json({
      success: false,
      code: 'SERVER_ERROR',
      message: err.message || 'Internal server error while generating image'
    });
  }
});

/**
 * AI Job Description & Recruitment Copy Generator Endpoint
 */
app.post('/api/generate-text', async (req, res) => {
  try {
    if (req.body !== undefined && (typeof req.body !== 'object' || req.body === null || Array.isArray(req.body))) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_REQUEST',
        message: 'Request body must be a JSON object.'
      });
    }

    const body = req.body || {};
    const payload = {
      companyName: sanitizeTextField(body.companyName, 150),
      companyIndustry: sanitizeTextField(body.companyIndustry, 150),
      industry: sanitizeTextField(body.industry, 150),
      jobTitle: sanitizeTextField(body.jobTitle, 150),
      jobLocation: sanitizeTextField(body.jobLocation, 150),
      jobType: sanitizeTextField(body.jobType, 80),
      skills: sanitizeTextField(body.skills, 500),
      experience: sanitizeTextField(body.experience, 120),
      qualification: sanitizeTextField(body.qualification, 200),
      salaryRange: sanitizeTextField(body.salaryRange, 120),
      vacancies: sanitizeTextField(body.vacancies, 80),
      numVacancies: sanitizeTextField(body.numVacancies, 80)
    };

    const result = await generateJobText(payload);
    if (!result.success) {
      const statusCode = result.code === 'MISSING_API_KEY' ? 400 : 502;
      return res.status(statusCode).json(result);
    }
    return res.json(result);
  } catch (err) {
    console.error('Error in /api/generate-text:', err);
    return res.status(500).json({
      success: false,
      code: 'SERVER_ERROR',
      message: err.message || 'Internal server error while generating text'
    });
  }
});

/**
 * Test AI Connection (OpenRouter) — called from the Settings page
 */
app.all('/api/test-ai', async (req, res) => {
  try {
    const result = await testOpenRouterConnection();
    return res.json(result);
  } catch (err) {
    return res.status(500).json({
      success: false,
      code: 'SERVER_ERROR',
      message: err.message || 'Internal server error during AI connection test'
    });
  }
});

/**
 * Curated professional backgrounds list
 */
app.get('/api/curated-backgrounds', (req, res) => {
  res.json({
    success: true,
    backgrounds: curatedBackgrounds
  });
});

/**
 * Proxy external image to base64 (Prevents CORS canvas-tainting during export)
 */
app.post('/api/proxy-image', async (req, res) => {
  try {
    const { url } = req.body || {};
    if (!url || !isSafeExternalHttpUrl(url)) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_URL',
        message: 'A valid public http/https image URL is required.'
      });
    }
    const base64Data = await fetchImageAsBase64(url.trim());
    res.json({ success: true, dataUrl: base64Data });
  } catch (err) {
    res.status(502).json({ success: false, code: 'PROXY_FAILED', message: err.message });
  }
});

// JSON 404 for unmatched /api/* routes
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    code: 'NOT_FOUND',
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`
  });
});

// Single Page Application fallback - catch-all for GET routes not matched by static or api
app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Global error handler (returns JSON for API routes, e.g. malformed JSON body)
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err.message);
  if (res.headersSent) return next(err);
  if (req.path.startsWith('/api')) {
    const status = err.status || 400;
    return res.status(status).json({
      success: false,
      code: err.type === 'entity.parse.failed' ? 'INVALID_JSON' : 'SERVER_ERROR',
      message: err.type === 'entity.parse.failed'
        ? 'Invalid JSON in request body.'
        : (err.message || 'Internal server error')
    });
  }
  return res.status(500).send('Internal Server Error');
});

// Start server
app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 HirePoster AI Server running at: http://localhost:${PORT}`);
  console.log(`🎨 Open your browser and navigate to http://localhost:${PORT}`);
  console.log(`======================================================\n`);
});
