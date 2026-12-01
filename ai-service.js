const https = require('https');
const http = require('http');

/**
 * AI Service for HirePoster AI
 * Supports:
 * - OpenAI (DALL-E 3 / DALL-E 2)
 * - Hugging Face (FLUX.1-schnell / SDXL)
 * - Stability AI (SDXL)
 * - Google Gemini (Imagen 3)
 * - Built-in intelligent recruitment copywriter engine
 */

// Helper to make fetch requests with timeout
async function fetchWithTimeout(url, options = {}, timeoutMs = 30000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

/**
 * Fetch an image URL and convert to Base64 data URL
 * This prevents CORS canvas-tainting in Fabric.js when exporting high-res posters!
 */
async function fetchImageAsBase64(imageUrl) {
  try {
    const res = await fetchWithTimeout(imageUrl, {}, 25000);
    if (!res.ok) {
      throw new Error(`Failed to fetch image: ${res.status} ${res.statusText}`);
    }
    const contentType = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!contentType.startsWith('image/')) {
      throw new Error(`URL did not return an image (content-type: ${contentType || 'unknown'})`);
    }
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString('base64');
    return `data:${contentType};base64,${base64}`;
  } catch (err) {
    console.error('Error converting image to base64:', err.message);
    throw err;
  }
}

/**
 * Generate AI Background Image
 */
async function generateBackgroundImage({ prompt, jobTitle, industry, style = 'modern' }) {
  const provider = (process.env.AI_IMAGE_PROVIDER || 'openai').toLowerCase().trim();
  const openaiKey = process.env.OPENAI_API_KEY;
  const huggingfaceToken = process.env.HUGGINGFACE_TOKEN;
  const stabilityKey = process.env.STABILITY_API_KEY;

  // Build an optimized prompt for recruitment poster background
  const subjectRole = jobTitle || 'Professional Workplace';
  const roleIndustry = industry || 'Technology & Business';
  
  const basePrompt = prompt && prompt.trim().length > 0 
    ? prompt.trim() 
    : `Professional aesthetic background for a recruitment poster hiring for ${subjectRole} in ${roleIndustry}, clean architectural interior, modern minimalist workspace, soft ambient lighting, shallow depth of field, high-end commercial photography, ultra-high resolution, flyer layout with negative space for text`;

  // Check if any key is available
  const hasOpenAI = Boolean(openaiKey && openaiKey.trim() && !openaiKey.includes('your_openai_api_key_here'));
  const hasHF = Boolean(huggingfaceToken && huggingfaceToken.trim() && !huggingfaceToken.includes('your_huggingface_token_here'));
  const hasStability = Boolean(stabilityKey && stabilityKey.trim() && !stabilityKey.includes('your_stability_api_key_here'));

  // 1. OPENAI DALL-E 3
  if (provider === 'openai' || (!hasHF && !hasStability && provider !== 'huggingface' && provider !== 'stability')) {
    if (!hasOpenAI) {
      return {
        success: false,
        code: 'MISSING_API_KEY',
        provider: 'openai',
        message: 'No AI Image API key configured. Please configure OPENAI_API_KEY or HUGGINGFACE_TOKEN in your .env file, or upload your own image.',
        setupGuide: {
          recommendedProvider: 'OpenAI (DALL-E 3) or Hugging Face (FLUX)',
          envVar: 'OPENAI_API_KEY',
          steps: [
            '1. Open the .env file in the project folder.',
            '2. Add your API key: OPENAI_API_KEY=sk-...',
            '3. (Or add HUGGINGFACE_TOKEN=hf_... for free Hugging Face FLUX)',
            '4. Restart the server with: npm start'
          ],
          alternatives: [
            'Upload custom background image directly in Studio',
            'Select from curated professional stock backgrounds in Studio'
          ]
        }
      };
    }

    try {
      const response = await fetchWithTimeout('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openaiKey}`
        },
        body: JSON.stringify({
          model: 'dall-e-3',
          prompt: basePrompt + ', professional commercial photography, subtle background for flyer, high resolution',
          n: 1,
          size: '1024x1024',
          quality: 'standard'
        })
      });

      const data = await response.json();
      if (!response.ok) {
        return {
          success: false,
          code: 'API_ERROR',
          provider: 'openai',
          message: data.error?.message || 'OpenAI API error during image generation.'
        };
      }

      const rawUrl = data.data[0].url;
      const base64Data = await fetchImageAsBase64(rawUrl);

      return {
        success: true,
        provider: 'OpenAI (DALL-E 3)',
        imageUrl: base64Data,
        promptUsed: basePrompt,
        revisedPrompt: data.data[0].revised_prompt
      };
    } catch (err) {
      return {
        success: false,
        code: 'REQUEST_FAILED',
        provider: 'openai',
        message: `Failed to reach OpenAI API: ${err.message}`
      };
    }
  }

  // 2. HUGGING FACE (FLUX.1-schnell or SDXL)
  if (provider === 'huggingface') {
    if (!hasHF) {
      return {
        success: false,
        code: 'MISSING_API_KEY',
        provider: 'huggingface',
        message: 'Hugging Face API token is missing. Please configure HUGGINGFACE_TOKEN in your .env file.',
        setupGuide: {
          envVar: 'HUGGINGFACE_TOKEN',
          portalUrl: 'https://huggingface.co/settings/tokens',
          steps: [
            'Create a free token at huggingface.co/settings/tokens',
            'Set HUGGINGFACE_TOKEN=hf_... in .env',
            'Restart server'
          ]
        }
      };
    }

    try {
      const response = await fetchWithTimeout(
        'https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell',
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${huggingfaceToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ inputs: basePrompt })
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        return {
          success: false,
          code: 'API_ERROR',
          provider: 'huggingface',
          message: `Hugging Face API returned error: ${errorText}`
        };
      }

      const arrayBuffer = await response.arrayBuffer();
      const base64 = Buffer.from(arrayBuffer).toString('base64');
      const contentType = response.headers.get('content-type') || 'image/jpeg';

      return {
        success: true,
        provider: 'Hugging Face (FLUX.1-schnell)',
        imageUrl: `data:${contentType};base64,${base64}`,
        promptUsed: basePrompt
      };
    } catch (err) {
      return {
        success: false,
        code: 'REQUEST_FAILED',
        provider: 'huggingface',
        message: `Failed to generate image via Hugging Face: ${err.message}`
      };
    }
  }

  // 3. STABILITY AI
  if (provider === 'stability') {
    if (!hasStability) {
      return {
        success: false,
        code: 'MISSING_API_KEY',
        provider: 'stability',
        message: 'Stability AI API key is missing. Please configure STABILITY_API_KEY in your .env file.',
        setupGuide: {
          envVar: 'STABILITY_API_KEY',
          portalUrl: 'https://platform.stability.ai'
        }
      };
    }

    try {
      const response = await fetchWithTimeout('https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${stabilityKey}`
        },
        body: JSON.stringify({
          text_prompts: [{ text: basePrompt, weight: 1 }],
          cfg_scale: 7,
          height: 1024,
          width: 1024,
          samples: 1,
          steps: 30
        })
      });

      const data = await response.json();
      if (!response.ok) {
        return {
          success: false,
          code: 'API_ERROR',
          provider: 'stability',
          message: data.message || 'Stability API error.'
        };
      }

      const base64Data = `data:image/png;base64,${data.artifacts[0].base64}`;
      return {
        success: true,
        provider: 'Stability AI (SDXL)',
        imageUrl: base64Data,
        promptUsed: basePrompt
      };
    } catch (err) {
      return {
        success: false,
        code: 'REQUEST_FAILED',
        provider: 'stability',
        message: `Stability API error: ${err.message}`
      };
    }
  }

  return {
    success: false,
    code: 'UNKNOWN_PROVIDER',
    message: `Unknown AI Image Provider "${provider}". Available providers: 'openai', 'huggingface', 'stability'.`
  };
}

/**
 * Safely read and parse an HTTP fetch Response without throwing on empty or non-JSON bodies.
 */
async function safeReadJsonResponse(response) {
  const rawText = await response.text().catch(() => '');
  const trimmed = (rawText || '').trim();
  if (!trimmed) {
    return { data: null, rawText: '', parseError: 'Empty response body' };
  }
  try {
    return { data: JSON.parse(trimmed), rawText: trimmed, parseError: null };
  } catch (err) {
    return { data: null, rawText: trimmed, parseError: err.message };
  }
}

/**
 * Format clear, user-friendly error messages for OpenRouter HTTP/API errors.
 */
function formatOpenRouterError(status, parsedData, rawText) {
  const apiMsg = parsedData?.error?.message || parsedData?.message || '';
  const detail = (apiMsg || rawText || '').replace(/\s+/g, ' ').trim().slice(0, 220);

  if (status === 401 || status === 403) {
    return `OpenRouter authentication failed (HTTP ${status}). Please check your OPENROUTER_API_KEY.${detail ? ` (${detail})` : ''}`;
  }
  if (status === 402) {
    return `OpenRouter credits or free quota exhausted (HTTP 402).${detail ? ` (${detail})` : ''}`;
  }
  if (status === 404) {
    return `Selected OpenRouter model is currently unavailable (HTTP 404). Please retry.${detail ? ` (${detail})` : ''}`;
  }
  if (status === 429) {
    return `OpenRouter rate limit exceeded (HTTP 429). Please wait a moment and click Retry.${detail ? ` (${detail})` : ''}`;
  }
  if (status >= 500) {
    return `OpenRouter server/model error (HTTP ${status}). Please click Retry.${detail ? ` (${detail})` : ''}`;
  }
  return `OpenRouter API error (HTTP ${status || 'unknown'}): ${detail || 'No error details returned.'}`;
}

/**
 * Extract and parse a JSON object from an LLM text response,
 * handling <think> blocks, markdown fences, and partial/malformed output safely.
 */
function extractJsonFromAIContent(rawContent) {
  let text = '';
  if (typeof rawContent === 'string') {
    text = rawContent;
  } else if (Array.isArray(rawContent)) {
    text = rawContent
      .map(part => (typeof part === 'string' ? part : part?.text || ''))
      .join('\n');
  }

  // Remove <think>...</think> reasoning blocks if present
  text = text.replace(/<think>[\s\S]*?<\/think>/gi, '');
  // Remove markdown code fences
  text = text.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();

  if (!text) {
    throw new Error('Model returned an empty text response.');
  }

  // Try direct parse first, then extract outermost { ... } block
  const candidates = [text];
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    candidates.push(text.slice(firstBrace, lastBrace + 1));
  }

  for (const candidate of candidates) {
    try {
      const obj = JSON.parse(candidate);
      if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
        return obj;
      }
    } catch (_) {
      // Try next candidate
    }
  }

  throw new Error('Model response was not valid JSON (possibly truncated or plain text). Please retry.');
}

/**
 * Normalize parsed recruitment JSON so every expected field is in the right shape.
 */
function normalizeRecruitmentCopy(parsed, fallbackDefaults) {
  const toArray = (val) => {
    if (Array.isArray(val)) return val.map(v => String(v).trim()).filter(Boolean);
    if (typeof val === 'string') {
      return val.split(/\n|•|;/).map(s => s.replace(/^[-*•\d.)\s]+/, '').trim()).filter(Boolean);
    }
    return [];
  };

  const headline = (parsed.headline || parsed.title || 'WE ARE HIRING!').toString().trim();
  const overview = (parsed.overview || parsed.description || parsed.jobDescription || '').toString().trim();
  const responsibilities = toArray(parsed.responsibilities);
  const skills = toArray(parsed.skills);
  const qualifications = toArray(parsed.qualifications || parsed.requirements);
  const perks = toArray(parsed.perks || parsed.benefits);

  if (!overview && responsibilities.length === 0) {
    throw new Error('Model returned JSON without job description or responsibilities.');
  }

  return {
    headline,
    subheadline: (parsed.subheadline || '').toString().trim(),
    overview: overview || fallbackDefaults.overview,
    responsibilities: responsibilities.length > 0 ? responsibilities : fallbackDefaults.responsibilities,
    skills: skills.length > 0 ? skills : fallbackDefaults.skills,
    qualifications: qualifications.length > 0 ? qualifications : fallbackDefaults.qualifications,
    requirements: qualifications.length > 0 ? qualifications : fallbackDefaults.qualifications,
    perks: perks.length > 0 ? perks : fallbackDefaults.perks,
    callToAction: (parsed.callToAction || fallbackDefaults.callToAction).toString().trim()
  };
}

/**
 * Generate Professional Job Description and Recruitment Text
 * Uses OpenRouter (openrouter/free) via OpenAI-compatible Chat Completions API.
 * Falls back to OpenAI if configured, or returns structured error + demo fallbackData.
 */
async function generateJobText({
  companyName = 'Acme Corp',
  companyIndustry = 'Technology',
  industry,
  jobTitle = 'Senior Software Engineer',
  jobLocation = 'Remote',
  jobType = 'Full-time',
  skills = 'React, Node.js, TypeScript',
  experience = '3+ Years',
  qualification = "Bachelor's Degree or Equivalent",
  salaryRange = '$100k - $140k',
  vacancies,
  numVacancies = '1 Opening'
}) {
  const effectiveIndustry = industry || companyIndustry || 'Technology';
  const effectiveVacancies = vacancies || numVacancies || '1 Opening';
  const appReferer = process.env.RENDER_EXTERNAL_URL || 'https://hireposter.ai';
  const openRouterKey  = process.env.OPENROUTER_API_KEY;
  const openaiKey      = process.env.OPENAI_API_KEY;

  const hasOpenRouter = Boolean(
    openRouterKey &&
    openRouterKey.trim() &&
    !openRouterKey.includes('your_openrouter_api_key_here')
  );
  const hasOpenAI = Boolean(
    openaiKey &&
    openaiKey.trim() &&
    !openaiKey.includes('your_openai_api_key_here')
  );

  const smartCopy = generateSmartRecruitmentCopy({
    companyName, jobTitle, jobLocation, jobType,
    skills, experience, salaryRange, numVacancies: effectiveVacancies
  });

  // Shared prompt builders
  const systemPrompt = `You are an expert HR copywriter and talent acquisition specialist. Return ONLY valid JSON — no markdown, no code blocks, no extra text. Format exactly:
{
  "headline": "Short punchy 2-5 word recruitment headline (e.g., WE ARE HIRING!)",
  "subheadline": "Catchy 6-10 word role pitch",
  "overview": "Engaging 2-3 sentence job description summarizing the role and its impact",
  "responsibilities": ["Responsibility 1", "Responsibility 2", "Responsibility 3", "Responsibility 4"],
  "skills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4", "Skill 5"],
  "qualifications": ["Qualification 1", "Qualification 2", "Qualification 3"],
  "perks": ["Perk 1", "Perk 2", "Perk 3"],
  "callToAction": "Action-oriented call to apply"
}`;

  const userPrompt = `Generate professional recruitment poster content for:
Company: ${companyName}
Industry: ${effectiveIndustry}
Job Title: ${jobTitle}
Location: ${jobLocation} (${jobType})
Experience: ${experience}
Current Qualification: ${qualification}
Salary: ${salaryRange}
Openings: ${effectiveVacancies}
Seed Skills: ${skills}`;

  let lastErrorMessage = '';

  // ── 1. TRY OPENROUTER (openrouter/free) ────────────────────────────────────
  if (hasOpenRouter) {
    const maxAttempts = 2; // Free router can occasionally pick a busy/empty model; retry once automatically
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      if (attempt > 1) {
        await new Promise((resolve) => setTimeout(resolve, 350));
      }
      try {
        console.log(`[AI] Calling OpenRouter API (openrouter/free) attempt ${attempt}/${maxAttempts}…`);
        const response = await fetchWithTimeout(
          'https://openrouter.ai/api/v1/chat/completions',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${openRouterKey.trim()}`,
              'HTTP-Referer': appReferer,
              'X-Title': 'HirePoster AI'
            },
            body: JSON.stringify({
              model: 'openrouter/free',
              messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user',   content: userPrompt }
              ],
              temperature: 0.7,
              max_tokens: 1500
            })
          },
          45000
        );

        const { data: result, rawText, parseError } = await safeReadJsonResponse(response);

        if (!response.ok) {
          lastErrorMessage = formatOpenRouterError(response.status, result, rawText);
          console.warn('[AI]', lastErrorMessage);
          // Do not retry auth errors or rate limits immediately
          if (response.status === 401 || response.status === 403 || response.status === 429) {
            break;
          }
          continue;
        }

        if (!result) {
          lastErrorMessage = `OpenRouter returned an invalid or empty response (${parseError || 'empty body'}). Please retry.`;
          console.warn('[AI]', lastErrorMessage);
          continue;
        }

        if (result.error) {
          lastErrorMessage = formatOpenRouterError(result.error.code || response.status, result, rawText);
          console.warn('[AI]', lastErrorMessage);
          continue;
        }

        const choice = result.choices?.[0];
        const rawContent = choice?.message?.content;
        if (!rawContent || (typeof rawContent === 'string' && !rawContent.trim())) {
          const reason = choice?.finish_reason ? ` (finish_reason: ${choice.finish_reason})` : '';
          lastErrorMessage = `OpenRouter model returned empty content${reason}. Please retry.`;
          console.warn('[AI]', lastErrorMessage);
          continue;
        }

        const parsed = extractJsonFromAIContent(rawContent);
        const normalized = normalizeRecruitmentCopy(parsed, smartCopy);

        console.log('[AI] OpenRouter generation successful:', result.model || 'openrouter/free');
        return {
          success: true,
          provider: `OpenRouter (${result.model || 'openrouter/free'})`,
          aiPowered: true,
          data: normalized
        };
      } catch (err) {
        if (err.name === 'AbortError') {
          lastErrorMessage = 'OpenRouter request timed out. Please try again.';
        } else {
          lastErrorMessage = `OpenRouter request failed: ${err.message}`;
        }
        console.warn('[AI]', lastErrorMessage);
      }
    }
  }

  // ── 2. TRY OPENAI GPT-4o-mini (optional secondary) ────────────────────────
  if (hasOpenAI) {
    try {
      console.log('[AI] Calling OpenAI API for recruitment copy…');
      const response = await fetchWithTimeout('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openaiKey.trim()}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user',   content: userPrompt }
          ],
          temperature: 0.7,
          response_format: { type: 'json_object' }
        })
      });

      const { data: result } = await safeReadJsonResponse(response);
      if (response.ok && result?.choices?.[0]?.message?.content) {
        const parsed = extractJsonFromAIContent(result.choices[0].message.content);
        const normalized = normalizeRecruitmentCopy(parsed, smartCopy);
        return {
          success: true,
          provider: 'OpenAI GPT-4o-mini',
          aiPowered: true,
          data: normalized
        };
      }
    } catch (err) {
      lastErrorMessage = lastErrorMessage || `OpenAI request failed: ${err.message}`;
      console.warn('[AI] OpenAI text generation failed:', err.message);
    }
  }

  // ── 3. NO KEY OR API ERROR -> RETURN ERROR WITH DEMO FALLBACK DATA ─────────
  if (!hasOpenRouter && !hasOpenAI) {
    return {
      success: false,
      code: 'MISSING_API_KEY',
      provider: 'None',
      aiPowered: false,
      message: 'OPENROUTER_API_KEY is not configured in your server .env file. Add your free OpenRouter API key and restart the server, or use Demo Copy below.',
      fallbackData: smartCopy
    };
  }

  return {
    success: false,
    code: 'AI_REQUEST_FAILED',
    provider: 'OpenRouter',
    aiPowered: false,
    message: lastErrorMessage || 'Failed to generate AI content from OpenRouter. Please try again.',
    fallbackData: smartCopy
  };
}

/**
 * Test OpenRouter connectivity — called by /api/test-ai
 * Returns { success, provider, model, message }
 */
async function testOpenRouterConnection() {
  const openRouterKey = process.env.OPENROUTER_API_KEY;
  const hasKey = Boolean(
    openRouterKey &&
    openRouterKey.trim() &&
    !openRouterKey.includes('your_openrouter_api_key_here')
  );

  if (!hasKey) {
    return {
      success: false,
      code: 'MISSING_KEY',
      message: 'OPENROUTER_API_KEY is not configured in .env'
    };
  }

  try {
    const appReferer = process.env.RENDER_EXTERNAL_URL || 'https://hireposter.ai';
    const response = await fetchWithTimeout(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openRouterKey.trim()}`,
          'HTTP-Referer': appReferer,
          'X-Title': 'HirePoster AI'
        },
        body: JSON.stringify({
          model: 'openrouter/free',
          messages: [
            { role: 'user', content: 'Reply with only the word: CONNECTED' }
          ],
          max_tokens: 10,
          temperature: 0
        })
      },
      20000
    );

    const { data, rawText, parseError } = await safeReadJsonResponse(response);

    if (!response.ok) {
      return {
        success: false,
        code: response.status === 429 ? 'RATE_LIMIT' : 'API_ERROR',
        message: formatOpenRouterError(response.status, data, rawText)
      };
    }

    if (!data) {
      return {
        success: false,
        code: 'INVALID_RESPONSE',
        message: `OpenRouter returned an empty or non-JSON response (${parseError || 'empty body'}).`
      };
    }

    if (data.error) {
      return {
        success: false,
        code: 'API_ERROR',
        message: formatOpenRouterError(data.error.code || response.status, data, rawText)
      };
    }

    const model = data.model || 'openrouter/free';
    const reply = data.choices?.[0]?.message?.content?.trim() || 'CONNECTED';
    return {
      success: true,
      provider: 'OpenRouter',
      model,
      message: `AI Connected — model: ${model}. Reply: "${reply}"`
    };
  } catch (err) {
    return {
      success: false,
      code: 'NETWORK_ERROR',
      message: err.name === 'AbortError'
        ? 'Connection test timed out reaching OpenRouter.'
        : `Could not reach OpenRouter: ${err.message}`
    };
  }
}

/**
 * Intelligent domain-aware recruitment text synthesizer
 */
function generateSmartRecruitmentCopy({
  companyName,
  jobTitle,
  jobLocation,
  jobType,
  skills,
  experience,
  salaryRange,
  numVacancies
}) {
  const titleLower = (jobTitle || '').toLowerCase();
  const skillsList = (skills || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  let category = 'tech';
  if (titleLower.includes('design') || titleLower.includes('art') || titleLower.includes('ui') || titleLower.includes('ux')) {
    category = 'creative';
  } else if (titleLower.includes('market') || titleLower.includes('growth') || titleLower.includes('seo') || titleLower.includes('content')) {
    category = 'marketing';
  } else if (titleLower.includes('sale') || titleLower.includes('account') || titleLower.includes('business dev')) {
    category = 'sales';
  } else if (titleLower.includes('data') || titleLower.includes('analyst') || titleLower.includes('ai') || titleLower.includes('machine learning')) {
    category = 'data';
  } else if (titleLower.includes('manager') || titleLower.includes('lead') || titleLower.includes('director') || titleLower.includes('hr')) {
    category = 'management';
  }

  const headlines = [
    "WE ARE HIRING!",
    "JOIN OUR INNOVATION TEAM",
    "CAREER OPPORTUNITY",
    "WE'RE LOOKING FOR TALENT",
    "COME GROW WITH US"
  ];

  const subheadlines = {
    tech: `Be part of building groundbreaking digital experiences with ${companyName}`,
    creative: `Bring visionary creative concepts to life at ${companyName}`,
    marketing: `Drive hyper-growth and brand impact with the ${companyName} team`,
    sales: `Accelerate high-impact partnerships and revenue at ${companyName}`,
    data: `Turn massive data streams into actionable intelligence at ${companyName}`,
    management: `Lead mission-critical operations and drive organizational excellence at ${companyName}`
  };

  const overviews = {
    tech: `${companyName} is searching for an exceptional ${jobTitle} to architect scalable solutions, collaborate with cross-functional peers, and push technological boundaries.`,
    creative: `${companyName} is on the lookout for a talented ${jobTitle} with an eye for stunning aesthetics, user-centered intuition, and brand storytelling.`,
    marketing: `Join ${companyName} as our next ${jobTitle} to craft viral campaigns, expand customer acquisition funnels, and solidify market leadership.`,
    sales: `${companyName} is expanding our revenue team with an ambitious ${jobTitle} passionate about client relationships, solution selling, and closing deals.`,
    data: `${companyName} is recruiting an analytical ${jobTitle} to transform complex datasets into high-impact strategic insights and predictive models.`,
    management: `${companyName} is seeking a dynamic ${jobTitle} to empower high-performing teams, optimize operational workflows, and execute strategic visions.`
  };

  const responsibilitiesMap = {
    tech: [
      `Design, build, and maintain mission-critical modules using modern best practices`,
      `Collaborate with product managers and designers to deliver customer-facing features`,
      `Conduct code reviews, optimize system performance, and maintain comprehensive test coverage`
    ],
    creative: [
      `Create elegant visual designs, design systems, and engaging multimedia assets`,
      `Translate product requirements into intuitive user journeys and high-fidelity mockups`,
      `Collaborate with marketing and engineering teams to ensure pixel-perfect brand consistency`
    ],
    marketing: [
      `Develop and execute multi-channel growth campaigns across digital and organic funnels`,
      `Analyze campaign metrics, conversion funnels, and customer retention data to optimize ROI`,
      `Produce compelling copywriting, visual creative briefs, and community engagement initiatives`
    ],
    sales: [
      `Identify, prospect, and qualify high-value business opportunities and executive leads`,
      `Deliver persuasive product demonstrations and tailor solutions to client pain points`,
      `Negotiate contracts, meet quarterly revenue milestones, and nurture long-term accounts`
    ],
    data: [
      `Build robust data pipelines, analytics dashboards, and automated reporting systems`,
      `Perform exploratory data analysis and uncover actionable trends across business metrics`,
      `Collaborate with stakeholders to translate business questions into quantitative models`
    ],
    management: [
      `Lead cross-functional initiatives from ideation through successful execution and delivery`,
      `Mentor and coach team members, fostering a culture of innovation and continuous growth`,
      `Align departmental objectives with company-wide strategic roadmaps and performance KPIs`
    ]
  };

  const requirementsList = [
    `${experience || '2+ years'} of proven hands-on experience as ${jobTitle} or similar role`,
    skillsList.length > 0 ? `Proficiency in ${skillsList.slice(0, 3).join(', ')} and related tools` : `Solid understanding of modern industry standards and methodologies`,
    `Strong problem-solving abilities, excellent communication skills, and collaborative mindset`
  ];

  return {
    headline: headlines[Math.floor(Math.random() * headlines.length)],
    subheadline: subheadlines[category] || subheadlines.tech,
    overview: overviews[category] || overviews.tech,
    responsibilities: responsibilitiesMap[category] || responsibilitiesMap.tech,
    skills: skillsList.length > 0 ? skillsList : ['Problem Solving', 'Team Collaboration', 'Communication', 'Agile Delivery'],
    qualifications: requirementsList,
    requirements: requirementsList,
    perks: [
      `Competitive salary (${salaryRange || 'Market competitive'}) & performance incentives`,
      `Flexible work model (${jobLocation || 'Hybrid / Remote'}) with modern equipment setup`,
      `Comprehensive healthcare, generous PTO, and continuous learning stipends`
    ],
    callToAction: `Ready to elevate your career? Apply now with your portfolio / CV!`
  };
}

module.exports = {
  generateBackgroundImage,
  generateJobText,
  fetchImageAsBase64,
  testOpenRouterConnection
};
