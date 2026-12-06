/**
 * HIREPOSTER AI - AI CLIENT & GENERATOR CONTROLLER
 * Communicates with backend endpoints (/api/generate-background, /api/generate-text, /api/status)
 * Handles loading spinners, provider setup modals, and stock backgrounds.
 */

const AIServiceClient = {
  editor: null,
  isAIConnected: false,
  lastFallbackData: null,

  init(canvasEditor) {
    this.editor = canvasEditor;
    this.bindAIEvents();
    this.loadCuratedBackgrounds();
    this.setConnectionUI(false, 'Test in Settings');
    this.checkAPIStatus();
  },

  /**
   * Update all AI connection indicators across Dashboard, Sidebar, and Settings.
   * Only shows "AI Connected" after a verified API test succeeds.
   */
  setConnectionUI(connected, detailText = '') {
    this.isAIConnected = Boolean(connected);

    const statusPill = document.getElementById('sidebar-ai-status');
    const aiModeEl   = document.getElementById('stat-ai-mode');
    const aiLabelEl  = document.getElementById('stat-ai-label');
    const settingsBadge = document.getElementById('settings-ai-status-badge');

    if (connected) {
      const sub = detailText || 'OpenRouter (openrouter/free)';
      if (statusPill) {
        statusPill.innerHTML = `
          <div class="ai-status-dot" style="background: #10b981; box-shadow: 0 0 8px #10b981;"></div>
          <div>
            <div class="ai-status-text">AI Connected</div>
            <div class="ai-status-sub">${sub}</div>
          </div>
        `;
      }
      if (aiModeEl) {
        aiModeEl.textContent = 'AI Connected';
        aiModeEl.style.color = '#10b981';
      }
      if (aiLabelEl) {
        aiLabelEl.textContent = sub;
      }
      if (settingsBadge) {
        settingsBadge.textContent = 'AI Connected';
        settingsBadge.style.background = 'rgba(16, 185, 129, 0.15)';
        settingsBadge.style.color = '#34d399';
        settingsBadge.style.borderColor = 'rgba(16, 185, 129, 0.35)';
      }
    } else {
      const sub = detailText || 'Test in Settings';
      if (statusPill) {
        statusPill.innerHTML = `
          <div class="ai-status-dot" style="background: #f59e0b; box-shadow: 0 0 8px #f59e0b;"></div>
          <div>
            <div class="ai-status-text">AI Not Connected</div>
            <div class="ai-status-sub">${sub}</div>
          </div>
        `;
      }
      if (aiModeEl) {
        aiModeEl.textContent = 'AI Not Connected';
        aiModeEl.style.color = '#f59e0b';
      }
      if (aiLabelEl) {
        aiLabelEl.textContent = sub;
      }
      if (settingsBadge) {
        settingsBadge.textContent = 'AI Not Connected';
        settingsBadge.style.background = 'rgba(245, 158, 11, 0.15)';
        settingsBadge.style.color = '#fbbf24';
        settingsBadge.style.borderColor = 'rgba(245, 158, 11, 0.35)';
      }
    }
  },

  /**
   * Safely fetch and parse JSON without throwing "Unexpected end of JSON input"
   */
  async safeFetchJson(url, options = {}) {
    const res = await fetch(url, options);
    const rawText = await res.text();
    const trimmed = (rawText || '').trim();
    if (!trimmed) {
      throw new Error(`Server returned an empty response (HTTP ${res.status}).`);
    }
    let data;
    try {
      data = JSON.parse(trimmed);
    } catch (_) {
      throw new Error(`Server returned invalid JSON (HTTP ${res.status}).`);
    }
    return { res, data };
  },

  /**
   * Check configured backend provider status (never claims AI Connected until tested)
   */
  async checkAPIStatus() {
    try {
      const { data } = await this.safeFetchJson('/api/status');

      if (!this.isAIConnected && data.status === 'online') {
        const sub = data.hasOpenRouterKey
          ? 'Key set — Test in Settings'
          : 'Add OPENROUTER_API_KEY';
        this.setConnectionUI(false, sub);
      }
    } catch (err) {
      console.warn('Could not query /api/status:', err);
      if (!this.isAIConnected) {
        this.setConnectionUI(false, 'Server offline');
      }
    }
  },

  /**
   * Test OpenRouter API Connection from Settings
   */
  async testAIConnection() {
    const btn = document.getElementById('btn-test-ai-connection');
    const resultBox = document.getElementById('settings-ai-test-result');
    const originalHtml = btn ? btn.innerHTML : '';

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<span class="btn-spinner"></span> Testing Connection...`;
    }
    if (resultBox) {
      resultBox.classList.remove('hidden');
      resultBox.style.background = 'rgba(124, 58, 237, 0.1)';
      resultBox.style.border = '1px solid rgba(124, 58, 237, 0.3)';
      resultBox.style.color = '#cbd5e1';
      resultBox.innerHTML = 'Contacting OpenRouter API via backend...';
    }

    try {
      const { data } = await this.safeFetchJson('/api/test-ai');

      if (data.success) {
        this.setConnectionUI(true, data.model || 'openrouter/free');
        if (resultBox) {
          resultBox.style.background = 'rgba(16, 185, 129, 0.12)';
          resultBox.style.border = '1px solid rgba(16, 185, 129, 0.35)';
          resultBox.style.color = '#6ee7b7';
          resultBox.innerHTML = `✅ <strong>AI Connected</strong> — ${data.message}`;
        }
        if (window.App?.showToast) {
          window.App.showToast('AI Connected! OpenRouter is ready.', 'success');
        }
      } else {
        this.setConnectionUI(false, data.code === 'MISSING_KEY' ? 'Add OPENROUTER_API_KEY' : 'Connection failed');
        if (resultBox) {
          resultBox.style.background = 'rgba(239, 68, 68, 0.12)';
          resultBox.style.border = '1px solid rgba(239, 68, 68, 0.35)';
          resultBox.style.color = '#fca5a5';
          resultBox.innerHTML = `❌ <strong>AI Not Connected</strong> — ${data.message}`;
        }
        if (window.App?.showToast) {
          window.App.showToast(`AI Connection Test Failed: ${data.message}`, 'error');
        }
      }
    } catch (err) {
      this.setConnectionUI(false, 'Network error');
      if (resultBox) {
        resultBox.style.background = 'rgba(239, 68, 68, 0.12)';
        resultBox.style.border = '1px solid rgba(239, 68, 68, 0.35)';
        resultBox.style.color = '#fca5a5';
        resultBox.innerHTML = `❌ <strong>AI Not Connected</strong> — ${err.message}`;
      }
      if (window.App?.showToast) {
        window.App.showToast(`Connection test error: ${err.message}`, 'error');
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
      }
    }
  },

  bindAIEvents() {
    // 1. "Generate with AI" & Retry / Demo fallback buttons in Create Poster
    const genTextBtn = document.getElementById('btn-ai-generate-text');
    if (genTextBtn) {
      genTextBtn.addEventListener('click', () => this.generateRecruitmentCopy());
    }
    const retryTextBtn = document.getElementById('btn-ai-retry-text');
    if (retryTextBtn) {
      retryTextBtn.addEventListener('click', () => this.generateRecruitmentCopy());
    }
    const useDemoBtn = document.getElementById('btn-ai-use-demo');
    if (useDemoBtn) {
      useDemoBtn.addEventListener('click', () => {
        if (this.lastFallbackData) {
          this.applyGeneratedCopy(this.lastFallbackData);
          document.getElementById('ai-text-error-box')?.classList.add('hidden');
          window.App?.showToast('Applied editable demo recruitment copy.', 'info');
        }
      });
    }

    // 1b. "Test AI Connection" button in Settings
    const testAiBtn = document.getElementById('btn-test-ai-connection');
    if (testAiBtn) {
      testAiBtn.addEventListener('click', () => this.testAIConnection());
    }

    // 2. Open AI Background Generator Modal
    const openBgModalBtn = document.getElementById('btn-open-ai-bg-modal');
    if (openBgModalBtn) {
      openBgModalBtn.addEventListener('click', () => {
        // Pre-fill role & industry from form
        const jobTitle = document.getElementById('input-job-title')?.value || '';
        const roleInput = document.getElementById('ai-bg-role-input');
        if (roleInput && jobTitle) {
          roleInput.value = jobTitle;
        }
        if (window.App && window.App.openModal) {
          window.App.openModal('modal-ai-bg');
        }
      });
    }

    // 3. Trigger AI Background Generation inside modal
    const generateBgBtn = document.getElementById('btn-run-ai-bg-generate');
    if (generateBgBtn) {
      generateBgBtn.addEventListener('click', () => this.generateAIBackground());
    }

    // 4. Custom Background Upload
    const customBgInput = document.getElementById('custom-bg-upload-input');
    if (customBgInput) {
      customBgInput.addEventListener('change', (e) => this.handleCustomBgUpload(e));
    }

    // 5. Background opacity slider
    const bgOpacitySlider = document.getElementById('bg-opacity-slider');
    if (bgOpacitySlider) {
      bgOpacitySlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        if (this.editor && this.editor.canvas.backgroundImage) {
          this.editor.canvas.backgroundImage.set('opacity', val);
          this.editor.canvas.renderAll();
        }
      });
    }

    // 6. Background dark overlay slider
    const bgOverlaySlider = document.getElementById('bg-overlay-slider');
    if (bgOverlaySlider) {
      bgOverlaySlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        if (this.editor) {
          this.editor.setBackgroundOverlay(`rgba(15, 23, 42, ${val})`);
        }
      });
    }
  },

  /**
   * Populate editable Create Poster form fields from generated recruitment copy
   */
  applyGeneratedCopy(copy) {
    if (!copy) return;

    const headlineEl = document.getElementById('input-headline');
    if (headlineEl && copy.headline) {
      headlineEl.value = copy.headline;
    }

    const descEl = document.getElementById('input-description');
    if (descEl && copy.overview) {
      descEl.value = copy.overview;
    }

    const respEl = document.getElementById('input-responsibilities');
    if (respEl && Array.isArray(copy.responsibilities) && copy.responsibilities.length > 0) {
      respEl.value = '• ' + copy.responsibilities.join('\n• ');
    }

    const skillsEl = document.getElementById('input-skills');
    if (skillsEl && Array.isArray(copy.skills) && copy.skills.length > 0) {
      skillsEl.value = copy.skills.join(', ');
    }

    const qualEl = document.getElementById('input-qualification');
    const quals = Array.isArray(copy.qualifications) && copy.qualifications.length > 0
      ? copy.qualifications
      : copy.requirements;
    if (qualEl && Array.isArray(quals) && quals.length > 0) {
      qualEl.value = quals.join(' • ');
    }

    const benefitsEl = document.getElementById('input-benefits');
    if (benefitsEl && Array.isArray(copy.perks) && copy.perks.length > 0) {
      benefitsEl.value = copy.perks.join(', ');
    }

    const applyEl = document.getElementById('input-apply-instructions');
    if (applyEl && copy.callToAction) {
      applyEl.value = copy.callToAction;
    }

    if (window.FormSync) {
      window.FormSync.syncAllFormToCanvas();
    }
  },

  /**
   * AI Recruitment Text Generator (OpenRouter via backend /api/generate-text)
   */
  async generateRecruitmentCopy() {
    const btn = document.getElementById('btn-ai-generate-text');
    const errorBox = document.getElementById('ai-text-error-box');
    const errorMsg = document.getElementById('ai-text-error-msg');
    const useDemoBtn = document.getElementById('btn-ai-use-demo');
    const originalText = btn ? btn.innerHTML : '✨ Generate with AI';

    if (errorBox) errorBox.classList.add('hidden');
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<span class="btn-spinner"></span> Generating with AI...`;
    }

    const formData = window.FormSync ? window.FormSync.getFormData() : {};

    try {
      const { data: result } = await this.safeFetchJson('/api/generate-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (result.success && result.data) {
        this.lastFallbackData = null;
        this.applyGeneratedCopy(result.data);

        if (result.aiPowered) {
          this.setConnectionUI(true, result.provider || 'OpenRouter');
        }

        if (window.App && window.App.showToast) {
          window.App.showToast(`✨ Generated editable job copy (${result.provider})`, 'success');
        }
      } else {
        this.lastFallbackData = result.fallbackData || null;
        throw new Error(result.message || 'Failed to generate AI copy');
      }
    } catch (err) {
      console.error('Error generating AI text:', err);
      if (errorBox && errorMsg) {
        errorMsg.textContent = err.message || 'Could not reach OpenRouter API.';
        if (useDemoBtn) {
          useDemoBtn.style.display = this.lastFallbackData ? 'inline-flex' : 'none';
        }
        errorBox.classList.remove('hidden');
      }
      if (window.App && window.App.showToast) {
        window.App.showToast(`AI generation failed: ${err.message}`, 'error');
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalText;
      }
    }
  },

  /**
   * AI Background Image Generator
   */
  async generateAIBackground() {
    const btn = document.getElementById('btn-run-ai-bg-generate');
    const statusBox = document.getElementById('ai-bg-status-box');
    const role = document.getElementById('ai-bg-role-input')?.value || document.getElementById('input-job-title')?.value || 'Software Engineer';
    const industry = document.getElementById('ai-bg-industry-select')?.value || 'Technology';
    const style = document.getElementById('ai-bg-style-select')?.value || 'modern';
    const customPrompt = document.getElementById('ai-bg-prompt-input')?.value || '';

    btn.disabled = true;
    btn.innerHTML = `<span class="btn-spinner"></span> Generating Image with AI...`;

    if (statusBox) {
      statusBox.classList.remove('hidden');
      statusBox.innerHTML = `
        <div class="flex-center" style="gap: 10px; margin-bottom: 8px;">
          <div class="btn-spinner"></div>
          <span style="font-weight: 600; color: #a78bfa;">AI Diffusion Engine in Progress...</span>
        </div>
        <div style="font-size: 12px; color: #94a3b8;">
          Synthesizing professional workspace backdrop tailored for <strong>${role}</strong>. This takes a few seconds...
        </div>
      `;
    }

    try {
      const { data: result } = await this.safeFetchJson('/api/generate-background', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: customPrompt,
          jobTitle: role,
          industry: industry,
          style: style
        })
      });

      // Check if missing API key for a paid provider
      if (!result.success) {
        if (result.code === 'MISSING_API_KEY') {
          // Close generator modal and open Setup Helper Modal
          if (window.App && window.App.closeModal) {
            window.App.closeModal('modal-ai-bg');
          }
          this.showSetupModal(result);
          return;
        } else {
          throw new Error(result.message || 'Image generation failed');
        }
      }

      // Success: Apply image to canvas background
      if (result.imageUrl && this.editor) {
        await this.editor.setBackgroundImage(result.imageUrl, { opacity: 0.85 });
        // Set a gentle dark overlay so poster text remains crystal clear
        this.editor.setBackgroundOverlay('rgba(11, 19, 41, 0.7)');

        if (window.App && window.App.closeModal) {
          window.App.closeModal('modal-ai-bg');
        }

        if (window.App && window.App.showToast) {
          window.App.showToast(`✨ AI Background applied! (${result.provider})`, 'success');
        }
      }
    } catch (err) {
      console.error('Error generating AI background:', err);
      if (statusBox) {
        statusBox.innerHTML = `
          <div style="color: #f87171; font-size: 13px; font-weight: 600; margin-bottom: 4px;">Generation Notice</div>
          <div style="color: #94a3b8; font-size: 12px;">${err.message}</div>
          <div style="margin-top: 10px; display: flex; gap: 8px; justify-content: center;">
            <button class="btn btn-sm btn-outline" onclick="App.closeModal('modal-ai-bg'); App.switchDrawerTab('background');">
              📷 Use Curated Backdrops
            </button>
            <button class="btn btn-sm btn-secondary" onclick="App.closeModal('modal-ai-bg'); App.openModal('modal-api-setup');">
              ⚙️ Setup API Key
            </button>
          </div>
        `;
      }
      if (window.App && window.App.showToast) {
        window.App.showToast(err.message, 'error');
      }
    } finally {
      btn.disabled = false;
      btn.innerHTML = `✨ Generate AI Background`;
    }
  },

  /**
   * Show API Key Setup Helper Modal
   */
  showSetupModal(errorData) {
    const modalBody = document.getElementById('setup-modal-content');
    if (modalBody) {
      modalBody.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
          <div style="font-size: 40px; margin-bottom: 8px;">🔑</div>
          <h3 style="font-size: 18px; font-weight: 700; color: #ffffff;">AI Image API Key Required</h3>
          <p style="color: #94a3b8; font-size: 13.5px; margin-top: 4px;">
            ${errorData.message}
          </p>
        </div>

        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 18px; margin-bottom: 16px;">
          <h4 style="font-size: 13px; font-weight: 700; color: #38bdf8; text-transform: uppercase; margin-bottom: 8px;">
            Option 1: Upload Your Own Background (Instant & Free)
          </h4>
          <p style="font-size: 13px; color: #cbd5e1; margin-bottom: 12px;">
            You don't need any API key to create gorgeous recruitment posters! Upload your own company or office photo, or pick from our 8+ curated professional stock workspaces.
          </p>
          <div style="display: flex; gap: 10px;">
            <button class="btn btn-sm btn-cyan" onclick="App.closeModal('modal-api-setup'); App.switchDrawerTab('background');">
              📷 Browse Curated Stock Backdrops
            </button>
          </div>
        </div>

        <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 18px;">
          <h4 style="font-size: 13px; font-weight: 700; color: #c084fc; text-transform: uppercase; margin-bottom: 8px;">
            Option 2: Add an API Key in .env
          </h4>
          <p style="font-size: 13px; color: #cbd5e1; margin-bottom: 8px;">
            1. Open the project root in VS Code.<br>
            2. Open the <code>.env</code> file.<br>
            3. Set your key:<br>
            &nbsp;&nbsp;• <code>OPENAI_API_KEY=sk-...</code> (for OpenAI DALL-E 3)<br>
            &nbsp;&nbsp;• Or <code>HUGGINGFACE_TOKEN=hf_...</code> (for free community FLUX models)<br>
            4. Restart the server: <code>npm start</code>.
          </p>
        </div>
      `;
    }

    if (window.App && window.App.openModal) {
      window.App.openModal('modal-api-setup');
    }
  },

  /**
   * Switch to free provider and retry
   */
  useFreeProviderAndRetry() {
    if (window.App && window.App.closeModal) {
      window.App.closeModal('modal-api-setup');
      window.App.openModal('modal-ai-bg');
    }
    this.generateAIBackground();
  },

  /**
   * Handle Custom Background Image Upload
   */
  handleCustomBgUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target.result;
      if (this.editor) {
        await this.editor.setBackgroundImage(dataUrl, { opacity: 0.85 });
        this.editor.setBackgroundOverlay('rgba(11, 19, 41, 0.7)');
        if (window.App && window.App.showToast) {
          window.App.showToast('Custom background image applied!', 'success');
        }
      }
    };
    reader.readAsDataURL(file);
  },

  /**
   * Load curated professional workspace stock backgrounds
   */
  async loadCuratedBackgrounds() {
    try {
      const { data } = await this.safeFetchJson('/api/curated-backgrounds');
      if (!data.success || !data.backgrounds) return;

      const container = document.getElementById('curated-stock-bg-grid');
      if (!container) return;

      container.innerHTML = '';
      data.backgrounds.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'stock-bg-card';
        card.innerHTML = `
          <img src="${item.dataUrl}" alt="${item.title}" loading="lazy" />
          <div class="stock-bg-label">${item.title}</div>
        `;
        card.addEventListener('click', async () => {
          if (this.editor) {
            // Apply via proxy or direct dataUrl
            try {
              if (window.App && window.App.showToast) {
                window.App.showToast(`Applying ${item.title}...`, 'info');
              }
              const { data: proxyData } = await this.safeFetchJson('/api/proxy-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: item.dataUrl })
              });
              const finalUrl = proxyData.success ? proxyData.dataUrl : item.dataUrl;

              await this.editor.setBackgroundImage(finalUrl, { opacity: 0.85 });
              this.editor.setBackgroundOverlay('rgba(11, 19, 41, 0.7)');

              if (window.App && window.App.showToast) {
                window.App.showToast(`Background set to "${item.title}"`, 'success');
              }
            } catch (err) {
              console.error('Failed to proxy stock image:', err);
            }
          }
        });
        container.appendChild(card);
      });
    } catch (err) {
      console.warn('Could not load curated backgrounds:', err);
    }
  }
};

window.AIServiceClient = AIServiceClient;
