/**
 * HIREPOSTER AI - FORM SYNCHRONIZATION & WIZARD CONTROLLER
 * Manages the Step-by-Step wizard (Page 2), live form-to-canvas sync,
 * initials-based logo generator, and logo upload.
 */

const FormSync = {
  editor: null,
  currentWizardStep: 1,

  init(canvasEditor) {
    this.editor = canvasEditor;
    this.bindInputs();
    this.initWizardNavigation();
    this.initLogoGenerator();
  },

  /**
   * Wizard Step Navigation (Step 1 -> Step 2 -> Step 3)
   */
  initWizardNavigation() {
    // Step Nodes click
    document.querySelectorAll('.wizard-step-node').forEach((node) => {
      node.addEventListener('click', () => {
        const step = parseInt(node.getAttribute('data-step'), 10);
        if (step) this.goToStep(step);
      });
    });

    // Step 1 -> Step 2 Next
    document.getElementById('btn-wizard-step1-next')?.addEventListener('click', () => {
      const compName = document.getElementById('input-company-name')?.value.trim();
      if (!compName) {
        if (window.App) window.App.showToast('Please enter your Company Name to continue', 'warning');
        document.getElementById('input-company-name')?.focus();
        return;
      }
      this.goToStep(2);
    });

    // Step 2 -> Step 1 Prev
    document.getElementById('btn-wizard-step2-prev')?.addEventListener('click', () => {
      this.goToStep(1);
    });

    // Step 2 -> Step 3 Next
    document.getElementById('btn-wizard-step2-next')?.addEventListener('click', () => {
      const jobTitle = document.getElementById('input-job-title')?.value.trim();
      const jobLoc = document.getElementById('input-job-location')?.value.trim();
      if (!jobTitle) {
        if (window.App) window.App.showToast('Please enter a Job Title to continue', 'warning');
        document.getElementById('input-job-title')?.focus();
        return;
      }
      if (!jobLoc) {
        if (window.App) window.App.showToast('Please enter a Job Location to continue', 'warning');
        document.getElementById('input-job-location')?.focus();
        return;
      }
      this.goToStep(3);
    });

    // Step 3 -> Step 2 Prev
    document.getElementById('btn-wizard-step3-prev')?.addEventListener('click', () => {
      this.goToStep(2);
    });

    // Step 3 Finish -> Choose Template (Page 3)
    document.getElementById('btn-wizard-finish')?.addEventListener('click', () => {
      const email = document.getElementById('input-email')?.value.trim();
      if (!email || !email.includes('@')) {
        if (window.App) window.App.showToast('Please enter a valid Application Email address', 'warning');
        document.getElementById('input-email')?.focus();
        return;
      }
      this.syncAllFormToCanvas();
      if (window.App) {
        window.App.activeProjectId = null; // New poster flow starts a fresh design entry
        window.App.renderTemplatesCatalog();
        window.App.navigateTo('templates');
        window.App.showToast('Job details saved! Choose your preferred template layout.', 'success');
      }
    });
  },

  goToStep(stepNumber) {
    if (stepNumber < 1 || stepNumber > 3) return;
    this.currentWizardStep = stepNumber;

    // Update Progress Fill
    const fillEl = document.getElementById('wizard-progress-fill');
    if (fillEl) {
      const pct = ((stepNumber - 1) / 2) * 100;
      fillEl.style.width = `${pct}%`;
    }

    // Update Step Nodes
    document.querySelectorAll('.wizard-step-node').forEach((node) => {
      const s = parseInt(node.getAttribute('data-step'), 10);
      node.classList.remove('active', 'completed');
      if (s === stepNumber) {
        node.classList.add('active');
      } else if (s < stepNumber) {
        node.classList.add('completed');
      }
    });

    // Switch Panes
    document.querySelectorAll('.wizard-step-pane').forEach((pane) => {
      pane.classList.remove('active');
    });
    const targetPane = document.getElementById(`wizard-step-${stepNumber}`);
    if (targetPane) targetPane.classList.add('active');

    // Scroll to top of wizard
    document.getElementById('page-create-wizard')?.scrollTo({ top: 0, behavior: 'smooth' });
  },

  /**
   * Bind live input listeners
   */
  bindInputs() {
    const inputs = [
      { id: 'input-company-name', tag: 'company-name', uppercase: true },
      { id: 'input-job-title', tag: 'job-title', uppercase: true },
      { id: 'input-headline', tag: 'hiring-headline', uppercase: true },
      { id: 'input-salary-range', tag: 'salary-range' },
      { id: 'input-vacancies', tag: 'num-vacancies' },
      { id: 'input-email', tag: 'contact-email', prefix: '✉ ' },
      { id: 'input-phone', tag: 'contact-phone', prefix: '📞 ' },
      { id: 'input-description', tag: 'job-desc' }
    ];

    inputs.forEach(({ id, tag, uppercase, prefix }) => {
      const el = document.getElementById(id);
      if (!el) return;

      el.addEventListener('input', (e) => {
        let val = e.target.value;
        if (uppercase) val = val.toUpperCase();
        this.updateCanvasElementByTag(tag, val);
      });
    });

    // Combined meta line listener (Location, Type, Work Mode, Experience, Qualification)
    const metaIds = ['input-job-location', 'input-job-type', 'input-work-mode', 'input-experience', 'input-qualification'];
    metaIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => this.updateMetaLine());
        el.addEventListener('change', () => this.updateMetaLine());
      }
    });

    // Skills input listener
    const skillsEl = document.getElementById('input-skills');
    if (skillsEl) {
      skillsEl.addEventListener('input', (e) => {
        const skillsArray = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
        const formatted = skillsArray.map(s => `✓  ${s}`).join('\n\n');
        this.updateCanvasElementByTag('skills-list', formatted);
      });
    }

    // "Sync to Canvas" button if pressed
    const syncBtn = document.getElementById('btn-sync-to-canvas');
    if (syncBtn) {
      syncBtn.addEventListener('click', () => {
        this.syncAllFormToCanvas();
        if (window.App && window.App.showToast) {
          window.App.showToast('Poster updated with latest details!', 'success');
        }
      });
    }
  },

  /**
   * Update a specific object on the canvas by its tag
   */
  updateCanvasElementByTag(tag, newText) {
    if (!this.editor || !this.editor.canvas) return;

    let found = false;
    this.editor.canvas.getObjects().forEach((obj) => {
      if (obj.tag === tag) {
        if (obj.isType('text', 'i-text', 'textbox')) {
          obj.set('text', newText);
          found = true;
        }
      }
    });

    if (found) {
      this.editor.canvas.renderAll();
    }
  },

  /**
   * Update the combined job meta line (Location, Type, Experience)
   */
  updateMetaLine() {
    const loc = document.getElementById('input-job-location')?.value || 'New York, NY';
    const type = document.getElementById('input-job-type')?.value || 'Full-Time';
    const mode = document.getElementById('input-work-mode')?.value || 'Hybrid';
    const exp = document.getElementById('input-experience')?.value || '3+ Years';

    const combined = `${type.toUpperCase()} (${mode})  |  📍 ${loc}  |  ⏳ ${exp}`;
    this.updateCanvasElementByTag('job-meta', combined);
  },

  /**
   * Sync all form fields into canvas elements
   */
  syncAllFormToCanvas() {
    const data = this.getFormData();
    this.updateCanvasElementByTag('company-name', data.companyName.toUpperCase());
    this.updateCanvasElementByTag('job-title', data.jobTitle.toUpperCase());
    if (data.headline) {
      this.updateCanvasElementByTag('hiring-headline', data.headline.toUpperCase());
    }
    this.updateCanvasElementByTag('job-desc', data.jobDescription);
    this.updateCanvasElementByTag('salary-range', data.salaryRange);
    this.updateCanvasElementByTag('num-vacancies', data.vacancies);
    this.updateCanvasElementByTag('contact-email', `✉  ${data.email}`);
    this.updateCanvasElementByTag('contact-phone', `📞 ${data.phone}`);
    this.updateMetaLine();

    const skillsArray = (data.skills || '').split(',').map(s => s.trim()).filter(Boolean);
    const formattedSkills = skillsArray.map(s => `✓  ${s}`).join('\n\n');
    this.updateCanvasElementByTag('skills-list', formattedSkills);
  },

  /**
   * Extract all current form data as an object
   */
  getFormData() {
    return {
      companyName: document.getElementById('input-company-name')?.value || 'TechNova Corp',
      companyIndustry: document.getElementById('input-company-industry')?.value || 'Technology',
      jobTitle: document.getElementById('input-job-title')?.value || 'Senior Software Engineer',
      headline: document.getElementById('input-headline')?.value || 'WE ARE HIRING!',
      jobCategory: document.getElementById('input-job-category')?.value || 'Engineering & Tech',
      jobDescription: document.getElementById('input-description')?.value || 'We are looking for an ambitious professional to join our fast-paced innovation team. You will drive core initiatives, collaborate with talented leaders, and shape industry-leading digital products.',
      vacancies: document.getElementById('input-vacancies')?.value || '2 Openings',
      skills: document.getElementById('input-skills')?.value || 'React, Node.js, TypeScript, AWS, Docker',
      experience: document.getElementById('input-experience')?.value || '3-5 Years Experience',
      qualification: document.getElementById('input-qualification')?.value || "Bachelor's Degree or Equivalent",
      jobLocation: document.getElementById('input-job-location')?.value || 'New York, NY',
      workMode: document.getElementById('input-work-mode')?.value || 'Hybrid',
      jobType: document.getElementById('input-job-type')?.value || 'Full-Time',
      salaryRange: document.getElementById('input-salary-range')?.value || '$120,000 - $150,000 / year',
      email: document.getElementById('input-email')?.value || 'careers@technovacorp.com',
      phone: document.getElementById('input-phone')?.value || '+1 (555) 234-5678',
      website: document.getElementById('input-website')?.value || 'https://careers.technovacorp.com',
      applyInstructions: document.getElementById('input-apply-instructions')?.value || 'Send your resume & portfolio to our hiring team or apply online.',
      deadline: document.getElementById('input-deadline')?.value || '',
      responsibilities: document.getElementById('input-responsibilities')?.value || '',
      benefits: document.getElementById('input-benefits')?.value || '',
      logoUrl: this.customLogoUrl || null
    };
  },

  /**
   * Populate form with provided data object
   */
  setFormData(data) {
    if (!data) return;
    const map = {
      'input-company-name': data.companyName,
      'input-company-industry': data.companyIndustry,
      'input-job-title': data.jobTitle,
      'input-headline': data.headline,
      'input-job-category': data.jobCategory,
      'input-description': data.jobDescription,
      'input-vacancies': data.vacancies,
      'input-skills': data.skills,
      'input-experience': data.experience,
      'input-qualification': data.qualification,
      'input-job-location': data.jobLocation,
      'input-work-mode': data.workMode,
      'input-job-type': data.jobType,
      'input-salary-range': data.salaryRange,
      'input-email': data.email,
      'input-phone': data.phone,
      'input-website': data.website,
      'input-apply-instructions': data.applyInstructions,
      'input-deadline': data.deadline,
      'input-responsibilities': data.responsibilities,
      'input-benefits': data.benefits
    };

    if (data.logoUrl !== undefined) {
      this.customLogoUrl = data.logoUrl;
      const wrap = document.getElementById('wizard-logo-thumb-wrap');
      const img = document.getElementById('wizard-logo-thumb-img');
      if (wrap && img) {
        if (data.logoUrl) {
          img.src = data.logoUrl;
          wrap.classList.remove('hidden');
        } else {
          img.src = '';
          wrap.classList.add('hidden');
        }
      }
    }

    for (const [id, val] of Object.entries(map)) {
      const el = document.getElementById(id);
      if (el && val !== undefined) {
        el.value = val;
      }
    }

    // Refresh logo generator
    this.updateLogoPreview();
  },

  // ========================================================
  // LOGO STUDIO: INITIALS GENERATOR & UPLOAD
  // ========================================================
  initLogoGenerator() {
    const compInput = document.getElementById('input-company-name');
    const shapeSelect = document.getElementById('logo-shape-select');
    const colorInput = document.getElementById('logo-bg-color');
    const insertBtn = document.getElementById('btn-insert-logo');
    const uploadInput = document.getElementById('logo-file-upload');
    const wizardLogoInput = document.getElementById('wizard-logo-upload');

    if (compInput) {
      compInput.addEventListener('input', () => this.updateLogoPreview());
    }
    if (shapeSelect) {
      shapeSelect.addEventListener('change', () => this.updateLogoPreview());
    }
    if (colorInput) {
      colorInput.addEventListener('input', () => this.updateLogoPreview());
    }
    if (insertBtn) {
      insertBtn.addEventListener('click', () => this.insertLogoToCanvas());
    }
    if (uploadInput) {
      uploadInput.addEventListener('change', (e) => this.handleCustomLogoUpload(e));
    }
    if (wizardLogoInput) {
      wizardLogoInput.addEventListener('change', (e) => this.handleCustomLogoUpload(e));
    }
    const clearLogoBtn = document.getElementById('btn-clear-logo');
    if (clearLogoBtn) {
      clearLogoBtn.addEventListener('click', () => {
        this.customLogoUrl = null;
        if (wizardLogoInput) wizardLogoInput.value = '';
        const wrap = document.getElementById('wizard-logo-thumb-wrap');
        if (wrap) wrap.classList.add('hidden');
        if (window.App) window.App.showToast('Reverted to auto-generated initials logo', 'info');
      });
    }

    setTimeout(() => this.updateLogoPreview(), 300);
  },

  getCompanyInitials(name) {
    if (!name || !name.trim()) return 'HP';
    const clean = name.trim().replace(/[^a-zA-Z0-9\s]/g, '');
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 1) {
      return parts[0].substring(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[1][0]).toUpperCase();
  },

  updateLogoPreview() {
    const compName = document.getElementById('input-company-name')?.value || 'TechNova';
    const initials = this.getCompanyInitials(compName);
    const badgeEl = document.getElementById('logo-preview-badge');
    const wizardBadge = document.getElementById('wizard-logo-preview-badge');
    const shape = document.getElementById('logo-shape-select')?.value || 'circle';
    const bgColor = document.getElementById('logo-bg-color')?.value || '#7c3aed';

    [badgeEl, wizardBadge].forEach((el) => {
      if (!el) return;
      el.textContent = initials;
      el.style.backgroundColor = bgColor;

      if (shape === 'circle') {
        el.style.borderRadius = '50%';
      } else if (shape === 'squircle') {
        el.style.borderRadius = '18px';
      } else if (shape === 'square') {
        el.style.borderRadius = '6px';
      } else if (shape === 'shield') {
        el.style.borderRadius = '12px 12px 50% 50%';
      }
    });
  },

  insertLogoToCanvas() {
    if (!this.editor || !this.editor.canvas) return;

    const compName = document.getElementById('input-company-name')?.value || 'TechNova';
    const initials = this.getCompanyInitials(compName);
    const shape = document.getElementById('logo-shape-select')?.value || 'circle';
    const bgColor = document.getElementById('logo-bg-color')?.value || '#7c3aed';

    const size = 300;
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    const ctx = offscreen.getContext('2d');

    ctx.fillStyle = bgColor;
    if (shape === 'circle') {
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.stroke();
    } else if (shape === 'squircle') {
      const radius = 60;
      ctx.beginPath();
      ctx.roundRect(10, 10, size - 20, size - 20, radius);
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.stroke();
    } else {
      const radius = 24;
      ctx.beginPath();
      ctx.roundRect(10, 10, size - 20, size - 20, radius);
      ctx.fill();
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 120px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials, size / 2, size / 2 + 5);

    const dataUrl = offscreen.toDataURL('image/png');

    fabric.Image.fromURL(dataUrl, (img) => {
      img.set({
        left: this.editor.baseWidth / 2,
        top: 80,
        originX: 'center',
        originY: 'center',
        scaleX: 0.35,
        scaleY: 0.35,
        tag: 'company-logo'
      });
      this.editor.canvas.add(img);
      this.editor.canvas.setActiveObject(img);
      this.editor.canvas.renderAll();
      this.editor.saveHistory();

      if (window.App && window.App.showToast) {
        window.App.showToast('Company logo inserted on canvas!', 'success');
      }
    });
  },

  handleCustomLogoUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      this.customLogoUrl = dataUrl;

      // Update wizard image preview if present
      const wizardThumb = document.getElementById('wizard-logo-thumb-img');
      if (wizardThumb) {
        wizardThumb.src = dataUrl;
        wizardThumb.parentElement.classList.remove('hidden');
      }

      if (this.editor && this.editor.canvas) {
        fabric.Image.fromURL(dataUrl, (img) => {
          const maxW = 160;
          const scale = Math.min(maxW / img.width, maxW / img.height, 1);

          img.set({
            left: this.editor.baseWidth / 2,
            top: 90,
            originX: 'center',
            originY: 'center',
            scaleX: scale,
            scaleY: scale,
            tag: 'company-logo'
          });

          this.editor.canvas.add(img);
          this.editor.canvas.setActiveObject(img);
          this.editor.canvas.renderAll();
          this.editor.saveHistory();

          if (window.App && window.App.showToast) {
            window.App.showToast('Custom logo uploaded & applied!', 'success');
          }
        });
      }
    };
    reader.readAsDataURL(file);
  }
};

window.FormSync = FormSync;
