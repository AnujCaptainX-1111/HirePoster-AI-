/**
 * HIREPOSTER AI - APPLICATION CONTROLLER
 * Main app orchestrator handling Page Routing, Dual-Theme Switching,
 * Right Properties Panel Syncing, Templates Catalog, Modals and Toasts.
 */

const App = {
  canvasEditor: null,
  activeTemplateId: 'corporate-blue',
  activeProjectId: null,
  previewTemplateId: null,
  currentPage: 'dashboard',
  currentTheme: 'dark',

  init() {
    console.log('Initializing HirePoster AI SaaS Studio...');

    // 1. Initialize Theme (Dark Navy/Purple default, Corporate White/Blue alternative)
    this.initTheme();

    // 2. Initialize Canvas Editor
    this.canvasEditor = new CanvasEditor('poster-canvas');

    // 3. Initialize Subsystems
    window.FormSync.init(this.canvasEditor);
    window.AIServiceClient.init(this.canvasEditor);

    // 4. Setup Global Navigation & Page Routing
    this.setupNavigation();

    // 5. Setup Editor 3-Pane Features (Left Drawer & Right Properties Panel)
    this.setupEditorLeftDrawer();
    this.setupRightPropertiesPanel();
    this.setupEditorTopToolbar();

    // 6. Setup Templates Catalog & Filtering
    this.renderTemplatesCatalog();
    this.setupCategoryFilters();

    // 7. Setup My Designs & Search
    this.setupMyDesignsView();

    // 8. Setup Modals & Demo Launchers
    this.setupModals();
    this.setupDemoButtons();

    // 9. Attach Canvas Event Callbacks
    this.canvasEditor.onSelectionChange = (active) => this.handleObjectSelection(active);
    this.canvasEditor.onHistoryChange = (state) => this.updateHistoryButtons(state);

    // 10. Initial Renders & Default Template
    const defaultData = window.FormSync.getFormData();
    window.PosterTemplates.apply('corporate-blue', this.canvasEditor, defaultData);
    this.activeTemplateId = 'corporate-blue';

    window.PosterStorage.renderRecentDesigns();
    window.PosterStorage.updateTotalCountUI();
    this._updateExportResCard(); // Set 4K resolution label on dashboard card

    // Start on the page indicated by URL hash (supports refresh & direct links)
    const initHash = window.location.hash.replace('#', '').trim();
    const initPage = this._hashToPage[initHash] || 'dashboard';
    this.navigateTo(initPage);

    console.log('HirePoster AI Ready!');
  },

  // ========================================================
  // THEME SWITCHER (Dark Navy/Purple <-> Corporate White/Blue)
  // ========================================================
  initTheme() {
    const saved = localStorage.getItem('hireposter_theme') || 'dark';
    this.setTheme(saved);

    const toggleBtn = document.getElementById('btn-toggle-theme');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => this.toggleTheme());
    }
  },

  setTheme(theme) {
    this.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('hireposter_theme', theme);

    // Update toggle button text/icon (sidebar + settings page)
    const isLight = theme === 'light';
    const icon = isLight ? '☀️' : '🌙';
    const label = isLight ? 'Corporate Light' : 'Dark Navy & Purple';

    ['theme-toggle-icon', 'settings-theme-icon'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = icon;
    });
    ['theme-toggle-label', 'settings-theme-label'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = label;
    });
  },

  toggleTheme() {
    const next = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
    this.showToast(`Switched to ${next === 'light' ? 'Corporate White & Blue' : 'Dark Navy & Purple'} theme`, 'info');
  },

  // ========================================================
  // PAGE NAVIGATION (Dashboard, Wizard, Templates, Editor, My Designs)
  // ========================================================
  setupNavigation() {
    // Click handlers for sidebar nav buttons
    document.querySelectorAll('[data-nav-page]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const targetPage = el.getAttribute('data-nav-page');
        this.navigateTo(targetPage);
        this.closeMobileSidebar();
      });
    });

    // Mobile Sidebar Drawer toggles
    document.getElementById('btn-mobile-sidebar-toggle')?.addEventListener('click', () => {
      document.getElementById('main-sidebar')?.classList.add('open');
      document.getElementById('sidebar-backdrop')?.classList.add('active');
    });
    document.getElementById('btn-mobile-sidebar-close')?.addEventListener('click', () => this.closeMobileSidebar());
    document.getElementById('sidebar-backdrop')?.addEventListener('click', () => this.closeMobileSidebar());

    // Hash-based routing: browser back/forward & direct URL
    window.addEventListener('hashchange', () => this._handleHashChange());
  },

  closeMobileSidebar() {
    document.getElementById('main-sidebar')?.classList.remove('open');
    document.getElementById('sidebar-backdrop')?.classList.remove('active');
  },

  // Hash → page name map
  _hashToPage: {
    'dashboard':     'dashboard',
    'create':        'create-wizard',
    'create-wizard': 'create-wizard',
    'templates':     'templates',
    'editor':        'editor',
    'my-designs':    'my-designs',
    'settings':      'settings',
  },

  // Page name → hash map (reverse)
  _pageToHash: {
    'dashboard':     'dashboard',
    'create-wizard': 'create',
    'templates':     'templates',
    'editor':        'editor',
    'my-designs':    'my-designs',
    'settings':      'settings',
  },

  navigateTo(pageName) {
    this.currentPage = pageName;

    // Update the URL hash (without triggering double-navigation)
    const hash = this._pageToHash[pageName] || pageName;
    if (window.location.hash !== '#' + hash) {
      this._skipHashEvent = true;
      window.location.hash = '#' + hash;
    }

    // Update Sidebar Navigation active class
    document.querySelectorAll('.nav-item-btn').forEach((btn) => {
      btn.classList.remove('active');
      if (btn.getAttribute('data-nav-page') === pageName) {
        btn.classList.add('active');
      }
    });

    // Hide all pages, show target page
    document.querySelectorAll('.app-page').forEach((p) => p.classList.remove('active'));
    const targetEl = document.getElementById(`page-${pageName}`);
    if (targetEl) {
      targetEl.classList.add('active');
      // only scroll non-editor pages
      if (pageName !== 'editor') {
        targetEl.scrollTop = 0;
      }
    } else {
      // Fallback: show dashboard if unknown page
      const dash = document.getElementById('page-dashboard');
      if (dash) dash.classList.add('active');
    }

    // Page-specific setup callbacks
    if (pageName === 'editor') {
      setTimeout(() => this.canvasEditor.autoFitToScreen(), 150);
    } else if (pageName === 'dashboard') {
      window.PosterStorage.renderRecentDesigns();
      window.PosterStorage.updateTotalCountUI();
      this.renderPopularTemplates();
    } else if (pageName === 'my-designs') {
      window.PosterStorage.renderMyDesigns();
    } else if (pageName === 'templates') {
      this.renderTemplatesCatalog();
    }
  },

  // Handle browser hash changes (back/forward/direct URL)
  _handleHashChange() {
    if (this._skipHashEvent) {
      this._skipHashEvent = false;
      return;
    }
    const raw = window.location.hash.replace('#', '').trim();
    const pageName = this._hashToPage[raw] || 'dashboard';
    this.navigateTo(pageName);
  },

  // ========================================================
  // TEMPLATES CATALOG (PAGE 3 & DASHBOARD POPULAR)
    // ========================================================
  // TEMPLATES CATALOG (PAGE 3 & DASHBOARD POPULAR)
  // ========================================================
  renderTemplatesCatalog(categoryFilter = 'all', searchQuery = '') {
    const grid = document.getElementById('catalog-templates-grid');
    const countLabel = document.getElementById('template-count-label');
    const emptyState = document.getElementById('template-empty-state');
    if (!grid) return;

    const favorites = this.getFavorites();
    let items = window.PosterTemplates.catalog;

    // Apply category filter (including favorites)
    if (categoryFilter === 'favorites') {
      items = items.filter(t => favorites.includes(t.id));
    } else if (categoryFilter !== 'all') {
      items = items.filter(t => t.category === categoryFilter);
    }

    // Apply search filter
    if (searchQuery && searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      items = items.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.theme.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q)) ||
        (t.badge && t.badge.toLowerCase().includes(q))
      );
    }

    grid.innerHTML = '';

    // Show/hide empty state
    if (items.length === 0) {
      if (emptyState) emptyState.classList.remove('hidden');
      grid.style.display = 'none';
    } else {
      if (emptyState) emptyState.classList.add('hidden');
      grid.style.display = '';
    }

    // Update count label
    if (countLabel) {
      const total = window.PosterTemplates.catalog.length;
      if (items.length === total) {
        countLabel.textContent = `Showing all ${total} templates`;
      } else {
        countLabel.textContent = `${items.length} of ${total} templates`;
      }
    }

    // Fetch current form data for realistic preview
    const formData = window.FormSync ? window.FormSync.getFormData() : {};
    const compName = formData.companyName || 'TECHNOVA CORP';
    const compInitials = window.FormSync ? window.FormSync.getCompanyInitials(compName) : 'TN';
    const jobTitle = formData.jobTitle || 'SENIOR SOFTWARE ENGINEER';
    const jobLocation = formData.jobLocation || 'Remote • New York, NY';
    const salaryRange = formData.salaryRange || '$120,000 - $150,000 / year';
    const experience = formData.experience || '3-5 Years Exp';
    const vacancies = formData.vacancies || '2 Openings';
    const email = formData.email || 'careers@company.com';
    const skillsRaw = (formData.skills || 'React, Node.js, Cloud, TypeScript')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
      .slice(0, 3);

    items.forEach((tpl) => {
      const isFav = favorites.includes(tpl.id);
      const card = document.createElement('div');
      card.className = 'template-card';
      card.innerHTML = `
        <div class="template-preview-box" style="background: ${tpl.previewBg};">
          ${tpl.bgUrl ? `<div class="pmini-bg-layer" style="background-image: url('${tpl.bgUrl}'); opacity: ${tpl.bgOpacity || 0.25};"></div>` : ''}

          <div class="poster-mini-card">
            <!-- Top Header: Logo + Company + Badge -->
            <div class="pmini-top">
              <div class="pmini-logo-box" style="background: ${tpl.color};">${compInitials}</div>
              <div class="pmini-company-name">${compName}</div>
              <span class="pmini-badge" style="background: rgba(255,255,255,0.15); border-color: ${tpl.color}66;">${tpl.badge}</span>
            </div>

            <!-- Hiring Row -->
            <div class="pmini-hiring-row">
              <div class="pmini-hiring-pill" style="border-left-color: ${tpl.color};">
                <span class="pmini-hiring-pulse" style="background: ${tpl.color};"></span>
                WE ARE HIRING
              </div>
              <div class="pmini-vacancies">🔥 ${vacancies}</div>
            </div>

            <!-- Job Title -->
            <div class="pmini-job-title" title="${jobTitle}">${jobTitle}</div>

            <!-- Chips Row -->
            <div class="pmini-chips-row">
              <span class="pmini-chip">📍 ${jobLocation}</span>
              <span class="pmini-chip pmini-salary" style="color: ${tpl.color}; border-color: ${tpl.color}55;">💰 ${salaryRange}</span>
            </div>

            <!-- Skills & Experience Row -->
            <div class="pmini-skills-row">
              ${skillsRaw.map(s => `<span class="pmini-skill-pill">✓ ${s}</span>`).join('')}
              <span class="pmini-exp-pill">⏳ ${experience}</span>
            </div>

            <!-- Footer Apply -->
            <div class="pmini-footer">
              <div class="pmini-apply-btn" style="background: ${tpl.color};">APPLY NOW →</div>
              <div class="pmini-contact">✉ ${email}</div>
            </div>
          </div>

          <!-- Hover Overlay with Preview & Select -->
          <div class="template-overlay">
            <div class="overlay-buttons-row">
              <button class="btn btn-secondary btn-sm" onclick="App.previewTemplateModal('${tpl.id}')" title="Preview high-res poster">
                👁️ Preview
              </button>
              <button class="btn btn-primary btn-sm" onclick="App.selectTemplate('${tpl.id}')" title="Customize in Poster Studio">
                Select Template ✨
              </button>
            </div>
          </div>

          <!-- Favorite Heart Button -->
          <button class="template-fav-btn ${isFav ? 'active' : ''}" data-tpl-id="${tpl.id}" title="${isFav ? 'Remove from favorites' : 'Add to favorites'}">
            ${isFav ? '❤️' : '🤍'}
          </button>
        </div>

        <div class="template-info">
          <div class="template-name">
            <span>${tpl.name}</span>
            <span class="badge" style="background: rgba(124,58,237,0.12); color: ${tpl.color}; font-size: 10px;">${tpl.category.toUpperCase()}</span>
          </div>
          <div class="template-desc">${tpl.description}</div>
          <div class="template-actions-row">
            <button class="btn btn-outline btn-sm" style="flex: 1;" onclick="App.previewTemplateModal('${tpl.id}')">
              👁️ Preview
            </button>
            <button class="btn btn-primary btn-sm" style="flex: 1;" onclick="App.selectTemplate('${tpl.id}')">
              Select Template →
            </button>
          </div>
        </div>
      `;

      // Favorites button event
      const favBtn = card.querySelector('.template-fav-btn');
      if (favBtn) {
        favBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.toggleFavorite(tpl.id);
        });
      }

      grid.appendChild(card);
    });

    // Also render drawer template list
    this.renderDrawerTemplates();

    // Setup search bar events (once after render)
    this._setupTemplateSearch(categoryFilter);
  },

  _setupTemplateSearch(currentCategory) {
    const searchInput = document.getElementById('template-search-input');
    const clearBtn = document.getElementById('template-search-clear');
    const resetBtn = document.getElementById('template-search-reset-btn');

    if (searchInput && !searchInput._searchBound) {
      searchInput._searchBound = true;
      searchInput.addEventListener('input', (e) => {
        const q = e.target.value.trim();
        if (clearBtn) clearBtn.classList.toggle('hidden', q.length === 0);
        this.renderTemplatesCatalog(currentCategory, q);
      });
    }

    if (clearBtn && !clearBtn._clearBound) {
      clearBtn._clearBound = true;
      clearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        clearBtn.classList.add('hidden');
        this.renderTemplatesCatalog(currentCategory, '');
      });
    }

    if (resetBtn && !resetBtn._resetBound) {
      resetBtn._resetBound = true;
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        const allPill = document.querySelector('.filter-pill[data-category="all"]');
        if (allPill) allPill.classList.add('active');
        this.renderTemplatesCatalog('all', '');
      });
    }
  },

  // ========================================================
  // FAVORITES SYSTEM
  // ========================================================
  getFavorites() {
    try {
      return JSON.parse(localStorage.getItem('hireposter_favorite_templates') || '[]');
    } catch { return []; }
  },

  toggleFavorite(templateId) {
    let favs = this.getFavorites();
    const idx = favs.indexOf(templateId);
    if (idx === -1) {
      favs.push(templateId);
      this.showToast('Added to Favorites ❤️', 'success');
    } else {
      favs.splice(idx, 1);
      this.showToast('Removed from Favorites', 'info');
    }
    localStorage.setItem('hireposter_favorite_templates', JSON.stringify(favs));
    // Re-render to update heart icons
    const activePill = document.querySelector('.filter-pill.active');
    const cat = activePill ? activePill.getAttribute('data-category') : 'all';
    const searchInput = document.getElementById('template-search-input');
    const q = searchInput ? searchInput.value : '';
    this.renderTemplatesCatalog(cat, q);
  },

  // ========================================================
  // RECENT TEMPLATE TRACKING
  // ========================================================
  trackRecentTemplate(templateId) {
    try {
      let recent = JSON.parse(localStorage.getItem('hireposter_recent_templates') || '[]');
      recent = recent.filter(id => id !== templateId);
      recent.unshift(templateId);
      recent = recent.slice(0, 5); // keep last 5
      localStorage.setItem('hireposter_recent_templates', JSON.stringify(recent));
    } catch (e) { /* ignore */ }
  },

  renderPopularTemplates() {
    const grid = document.getElementById('dashboard-popular-templates-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const top4 = window.PosterTemplates.catalog.slice(0, 4);

    const formData = window.FormSync ? window.FormSync.getFormData() : {};
    const compName = formData.companyName || 'TECHNOVA CORP';
    const compInitials = window.FormSync ? window.FormSync.getCompanyInitials(compName) : 'TN';
    const jobTitle = formData.jobTitle || 'SENIOR SOFTWARE ENGINEER';
    const jobLocation = formData.jobLocation || 'Remote • New York, NY';
    const salaryRange = formData.salaryRange || '$120,000 - $150,000 / year';
    const experience = formData.experience || '3-5 Years Exp';
    const vacancies = formData.vacancies || '2 Openings';
    const email = formData.email || 'careers@company.com';
    const skillsRaw = (formData.skills || 'React, Node.js, Cloud, TypeScript')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
      .slice(0, 3);

    top4.forEach((tpl) => {
      const card = document.createElement('div');
      card.className = 'template-card';
      card.innerHTML = `
        <div class="template-preview-box" style="background: ${tpl.previewBg}; height: 260px;">
          ${tpl.bgUrl ? `<div class="pmini-bg-layer" style="background-image: url('${tpl.bgUrl}'); opacity: ${tpl.bgOpacity || 0.25};"></div>` : ''}

          <div class="poster-mini-card">
            <div class="pmini-top">
              <div class="pmini-logo-box" style="background: ${tpl.color};">${compInitials}</div>
              <div class="pmini-company-name">${compName}</div>
              <span class="pmini-badge" style="background: rgba(255,255,255,0.15); border-color: ${tpl.color}66;">${tpl.badge}</span>
            </div>

            <div class="pmini-hiring-row">
              <div class="pmini-hiring-pill" style="border-left-color: ${tpl.color};">
                <span class="pmini-hiring-pulse" style="background: ${tpl.color};"></span>
                WE ARE HIRING
              </div>
              <div class="pmini-vacancies">🔥 ${vacancies}</div>
            </div>

            <div class="pmini-job-title" style="font-size: 17px;" title="${jobTitle}">${jobTitle}</div>

            <div class="pmini-chips-row">
              <span class="pmini-chip">📍 ${jobLocation}</span>
              <span class="pmini-chip pmini-salary" style="color: ${tpl.color}; border-color: ${tpl.color}55;">💰 ${salaryRange}</span>
            </div>

            <div class="pmini-footer" style="padding-top: 6px;">
              <div class="pmini-apply-btn" style="background: ${tpl.color}; font-size: 9px; padding: 4px 10px;">APPLY NOW →</div>
              <div class="pmini-contact" style="font-size: 10px;">✉ ${email}</div>
            </div>
          </div>

          <div class="template-overlay">
            <div class="overlay-buttons-row">
              <button class="btn btn-secondary btn-sm" onclick="App.previewTemplateModal('${tpl.id}')" title="Preview high-res poster">
                👁️ Preview
              </button>
              <button class="btn btn-primary btn-sm" onclick="App.selectTemplate('${tpl.id}')">
                Use Template ✨
              </button>
            </div>
          </div>
        </div>
        <div class="template-info">
          <div class="template-name">
            <span>${tpl.name}</span>
            <span class="badge" style="background: rgba(124,58,237,0.12); color: ${tpl.color}; font-size: 10px;">${tpl.category.toUpperCase()}</span>
          </div>
          <div class="template-desc">${tpl.description}</div>
          <div class="template-actions-row">
            <button class="btn btn-outline btn-sm" style="flex: 1;" onclick="App.previewTemplateModal('${tpl.id}')">
              👁️ Preview
            </button>
            <button class="btn btn-primary btn-sm" style="flex: 1;" onclick="App.selectTemplate('${tpl.id}')">
              Select Template →
            </button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  },

  renderDrawerTemplates() {
    const drawerGrid = document.getElementById('drawer-templates-list');
    if (!drawerGrid) return;

    drawerGrid.innerHTML = '';
    window.PosterTemplates.catalog.forEach((tpl) => {
      const pill = document.createElement('div');
      pill.style.cssText = `
        padding: 14px 16px;
        background: ${tpl.previewBg};
        border-radius: 12px;
        margin-bottom: 12px;
        cursor: pointer;
        border: 1px solid rgba(255,255,255,0.15);
        display: flex;
        align-items: center;
        justify-content: space-between;
      `;
      pill.innerHTML = `
        <div>
          <div style="font-weight: 800; font-size: 13.5px; color: #ffffff;">${tpl.name}</div>
          <div style="font-size: 11px; color: rgba(255,255,255,0.75);">${tpl.theme}</div>
        </div>
        <button class="btn btn-sm btn-outline" style="background: rgba(0,0,0,0.35); border-color: rgba(255,255,255,0.3); color: #fff;">
          Apply
        </button>
      `;
      pill.addEventListener('click', () => {
        this.applyTemplate(tpl.id);
      });
      drawerGrid.appendChild(pill);
    });
  },

  setupCategoryFilters() {
    document.querySelectorAll('.filter-pill[data-category]').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const cat = pill.getAttribute('data-category');
        const searchInput = document.getElementById('template-search-input');
        const q = searchInput ? searchInput.value : '';
        this.renderTemplatesCatalog(cat, q);
      });
    });
  },

  // ========================================================
  // PREVIEW TEMPLATE MODAL (Non-Destructive High-Res Render)
  // ========================================================
  previewTemplateModal(templateId) {
    const data = window.FormSync ? window.FormSync.getFormData() : {};
    const tpl = window.PosterTemplates.catalog.find(t => t.id === templateId) || { name: 'Poster' };
    this.previewTemplateId = templateId;

    // Render onto a temporary offscreen StaticCanvas so active Studio work is NOT overwritten
    const w = (this.canvasEditor && this.canvasEditor.baseWidth) || 1080;
    const h = (this.canvasEditor && this.canvasEditor.baseHeight) || 1350;
    const offscreen = new fabric.StaticCanvas(null, { width: w, height: h });
    const mockEditor = {
      baseWidth: w,
      baseHeight: h,
      canvas: offscreen,
      saveHistory() {}
    };

    window.PosterTemplates.apply(templateId, mockEditor, data);

    setTimeout(() => {
      offscreen.renderAll();
      let dataUrl = '';
      try {
        dataUrl = offscreen.toDataURL({ format: 'png', quality: 1.0, multiplier: 0.75 });
      } catch (e) {
        dataUrl = this.canvasEditor.exportHighResPNG(1);
      }
      const previewImg = document.getElementById('modal-preview-image');
      if (previewImg) {
        previewImg.src = dataUrl;
      }
      const modalTitle = document.querySelector('#modal-live-preview .modal-title');
      if (modalTitle) {
        modalTitle.innerHTML = `<span>👁️</span> Preview: ${tpl.name} Recruitment Poster`;
      }
      const useBtn = document.getElementById('btn-modal-preview-use');
      if (useBtn) useBtn.style.display = '';
      this.openModal('modal-live-preview');
      offscreen.dispose();
    }, 120);
  },

  applyPreviewedTemplate() {
    const targetId = this.previewTemplateId || this.activeTemplateId;
    this.closeModal('modal-live-preview');
    this.selectTemplate(targetId);
  },

  downloadPreviewModalImage() {
    const img = document.getElementById('modal-preview-image');
    if (img && img.src) {
      const tplId = this.previewTemplateId || this.activeTemplateId || 'recruitment-poster';
      const link = document.createElement('a');
      link.download = `${tplId}-poster.png`;
      link.href = img.src;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      this.showToast('High-Res PNG downloaded!', 'success');
    }
  },

  selectTemplate(templateId) {
    this.activeTemplateId = templateId;
    const data = window.FormSync.getFormData();
    const titleInput = document.getElementById('project-title-input');
    if (titleInput && data.jobTitle) {
      titleInput.value = `${data.jobTitle} - ${data.companyName || 'Hiring Poster'}`;
    }
    window.PosterTemplates.apply(templateId, this.canvasEditor, data);
    this.trackRecentTemplate(templateId);
    this.navigateTo('editor');
    const tplName = window.PosterStorage ? window.PosterStorage.getTemplateDisplayName(templateId) : templateId;
    this.showToast(`Applied ${tplName} layout!`, 'success');
  },

  applyTemplate(templateId) {
    this.activeTemplateId = templateId;
    const data = window.FormSync.getFormData();
    window.PosterTemplates.apply(templateId, this.canvasEditor, data);
    this.trackRecentTemplate(templateId);
    const tplName = window.PosterStorage ? window.PosterStorage.getTemplateDisplayName(templateId) : templateId;
    this.showToast(`Switched to ${tplName} while preserving your details!`, 'success');
  },

  // ========================================================
  // EDITOR 3-PANE LAYOUT: LEFT DRAWER
  // ========================================================
  setupEditorLeftDrawer() {
    const stripButtons = document.querySelectorAll('.tool-strip-btn[data-tool-tab]');
    stripButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tool-tab');
        this.switchEditorToolTab(tab);
      });
    });

    // Add Text Presets
    document.getElementById('btn-add-heading')?.addEventListener('click', () => {
      this.canvasEditor.addText('ADD A HEADING', { fontSize: 48, fontWeight: '800', fontFamily: 'Montserrat' });
    });
    document.getElementById('btn-add-subheading')?.addEventListener('click', () => {
      this.canvasEditor.addText('Add a subheading with role specs', { fontSize: 24, fontWeight: '600', fontFamily: 'Outfit' });
    });
    document.getElementById('btn-add-body')?.addEventListener('click', () => {
      this.canvasEditor.addText('Add body paragraph with requirements and mission...', { fontSize: 16, fontFamily: 'Inter' });
    });

    // Badges & Shapes click listeners
    document.querySelectorAll('[data-add-badge]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-add-badge');
        window.ElementsLibrary.addBadge(this.canvasEditor, type);
      });
    });
    document.querySelectorAll('[data-add-shape]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-add-shape');
        window.ElementsLibrary.addShape(this.canvasEditor, type);
      });
    });

    // Upload general image to canvas
    const uploadInput = document.getElementById('general-image-upload-input');
    if (uploadInput) {
      uploadInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
          this.canvasEditor.addImageFromUrl(event.target.result);
          this.showToast('Image uploaded and placed on canvas!', 'success');
        };
        reader.readAsDataURL(file);
      });
    }
  },

  switchDrawerTab(tabName) {
    this.switchEditorToolTab(tabName);
  },

  switchEditorToolTab(tabName) {
    document.querySelectorAll('.tool-strip-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`.tool-strip-btn[data-tool-tab="${tabName}"]`)?.classList.add('active');

    document.querySelectorAll('.drawer-pane').forEach(p => p.classList.remove('active'));
    document.getElementById(`drawer-pane-${tabName}`)?.classList.add('active');

    const titleEl = document.getElementById('drawer-title-text');
    if (titleEl) {
      const titles = {
        templates: 'Switch Templates',
        text: 'Text & Typography',
        elements: 'Shapes & Badges',
        background: 'Backdrop & AI Studio',
        uploads: 'Custom Uploads'
      };
      titleEl.textContent = titles[tabName] || 'Tools Drawer';
    }
  },

  // ========================================================
  // EDITOR 3-PANE LAYOUT: RIGHT PROPERTIES PANEL
  // ========================================================
  setupRightPropertiesPanel() {
    // 1. Text Properties Controls
    const fontSelect = document.getElementById('prop-font-family');
    if (fontSelect) {
      fontSelect.addEventListener('change', (e) => this.canvasEditor.setFontFamily(e.target.value));
    }

    const fontSizeInput = document.getElementById('prop-font-size');
    if (fontSizeInput) {
      fontSizeInput.addEventListener('change', (e) => this.canvasEditor.setFontSize(e.target.value));
    }

    const colorPicker = document.getElementById('prop-text-color');
    const colorSwatch = document.getElementById('prop-color-swatch');
    if (colorPicker) {
      colorPicker.addEventListener('input', (e) => {
        this.canvasEditor.setFillColor(e.target.value);
        if (colorSwatch) colorSwatch.style.backgroundColor = e.target.value;
      });
    }

    // Bold, Italic, Underline & Align active state feedback
    const refreshFormatButtons = (obj) => {
      if (!obj || !obj.isType('text', 'i-text', 'textbox')) return;
      document.getElementById('prop-btn-bold')?.classList.toggle('active', obj.fontWeight === 'bold' || obj.fontWeight >= 700);
      document.getElementById('prop-btn-italic')?.classList.toggle('active', obj.fontStyle === 'italic');
      document.getElementById('prop-btn-underline')?.classList.toggle('active', Boolean(obj.underline));
      document.getElementById('prop-align-left')?.classList.toggle('active', obj.textAlign === 'left');
      document.getElementById('prop-align-center')?.classList.toggle('active', obj.textAlign === 'center');
      document.getElementById('prop-align-right')?.classList.toggle('active', obj.textAlign === 'right');
    };

    document.getElementById('prop-btn-bold')?.addEventListener('click', () => {
      this.canvasEditor.toggleBold();
      refreshFormatButtons(this.canvasEditor.getActive());
    });
    document.getElementById('prop-btn-italic')?.addEventListener('click', () => {
      this.canvasEditor.toggleItalic();
      refreshFormatButtons(this.canvasEditor.getActive());
    });
    document.getElementById('prop-btn-underline')?.addEventListener('click', () => {
      this.canvasEditor.toggleUnderline();
      refreshFormatButtons(this.canvasEditor.getActive());
    });

    // Alignments
    document.getElementById('prop-align-left')?.addEventListener('click', () => {
      this.canvasEditor.setTextAlign('left');
      refreshFormatButtons(this.canvasEditor.getActive());
    });
    document.getElementById('prop-align-center')?.addEventListener('click', () => {
      this.canvasEditor.setTextAlign('center');
      refreshFormatButtons(this.canvasEditor.getActive());
    });
    document.getElementById('prop-align-right')?.addEventListener('click', () => {
      this.canvasEditor.setTextAlign('right');
      refreshFormatButtons(this.canvasEditor.getActive());
    });

    // Opacity
    document.getElementById('prop-opacity-slider')?.addEventListener('input', (e) => {
      this.canvasEditor.setOpacity(e.target.value);
    });

    // Layer Arrange Buttons
    document.getElementById('prop-bring-forward')?.addEventListener('click', () => this.canvasEditor.bringForward());
    document.getElementById('prop-send-backward')?.addEventListener('click', () => this.canvasEditor.sendBackward());
    document.getElementById('prop-bring-front')?.addEventListener('click', () => this.canvasEditor.bringToFront());
    document.getElementById('prop-send-back')?.addEventListener('click', () => this.canvasEditor.sendToBack());

    // Duplicate & Delete
    document.getElementById('prop-duplicate')?.addEventListener('click', () => this.canvasEditor.duplicateActive());
    document.getElementById('prop-delete')?.addEventListener('click', () => this.canvasEditor.deleteActive());

    // Canvas Background Color Picker
    document.getElementById('prop-canvas-bg-color')?.addEventListener('input', (e) => {
      this.canvasEditor.canvas.backgroundColor = e.target.value;
      this.canvasEditor.canvas.renderAll();
      this.canvasEditor.saveHistory();
    });
  },

  handleObjectSelection(activeObj) {
    const paneSelected = document.getElementById('prop-panel-selected');
    const paneCanvas = document.getElementById('prop-panel-canvas');
    const textGroup = document.getElementById('prop-text-group');
    const statusInfo = document.getElementById('statusbar-selection-info');

    if (!activeObj) {
      if (paneSelected) paneSelected.classList.add('hidden');
      if (paneCanvas) paneCanvas.classList.remove('hidden');
      if (statusInfo) statusInfo.textContent = 'Click any element to edit its properties';
      return;
    }

    if (paneSelected) paneSelected.classList.remove('hidden');
    if (paneCanvas) paneCanvas.classList.add('hidden');

    const isText = activeObj.isType('text', 'i-text', 'textbox');
    if (textGroup) {
      textGroup.style.display = isText ? 'block' : 'none';
    }

    if (statusInfo) {
      statusInfo.textContent = isText
        ? 'Text selected • Double-click to edit inline or use properties panel'
        : `${activeObj.type.toUpperCase()} selected • Drag handles to transform`;
    }

    // Sync input controls with selected object
    if (isText) {
      const fontSelect = document.getElementById('prop-font-family');
      const fontSizeInput = document.getElementById('prop-font-size');
      const colorPicker = document.getElementById('prop-text-color');
      const colorSwatch = document.getElementById('prop-color-swatch');

      if (fontSelect && activeObj.fontFamily) fontSelect.value = activeObj.fontFamily;
      if (fontSizeInput && activeObj.fontSize) fontSizeInput.value = Math.round(activeObj.fontSize);
      if (colorPicker && activeObj.fill && typeof activeObj.fill === 'string' && activeObj.fill.startsWith('#')) {
        colorPicker.value = activeObj.fill;
      }
      if (colorSwatch && activeObj.fill) colorSwatch.style.backgroundColor = activeObj.fill;

      document.getElementById('prop-btn-bold')?.classList.toggle('active', activeObj.fontWeight === 'bold' || activeObj.fontWeight >= 700);
      document.getElementById('prop-btn-italic')?.classList.toggle('active', activeObj.fontStyle === 'italic');
      document.getElementById('prop-btn-underline')?.classList.toggle('active', Boolean(activeObj.underline));
      document.getElementById('prop-align-left')?.classList.toggle('active', activeObj.textAlign === 'left');
      document.getElementById('prop-align-center')?.classList.toggle('active', activeObj.textAlign === 'center');
      document.getElementById('prop-align-right')?.classList.toggle('active', activeObj.textAlign === 'right');
    }

    const opacitySlider = document.getElementById('prop-opacity-slider');
    if (opacitySlider && activeObj.opacity !== undefined) {
      opacitySlider.value = activeObj.opacity;
    }
  },

  // ========================================================
  // TOP TOOLBAR CONTROLS (Undo, Redo, Zoom, Aspect, Save, Download)
  // ========================================================
  setupEditorTopToolbar() {
    // Zoom controls
    document.getElementById('btn-zoom-in')?.addEventListener('click', () => this.canvasEditor.zoomIn());
    document.getElementById('btn-zoom-out')?.addEventListener('click', () => this.canvasEditor.zoomOut());
    document.getElementById('btn-zoom-reset')?.addEventListener('click', () => this.canvasEditor.resetZoom());

    // Undo / Redo
    document.getElementById('btn-undo')?.addEventListener('click', () => this.canvasEditor.undo());
    document.getElementById('btn-redo')?.addEventListener('click', () => this.canvasEditor.redo());

    // Aspect Ratio Pills (Portrait, Square, Story)
    document.querySelectorAll('.size-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.size-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const ratio = pill.getAttribute('data-ratio');
        this.canvasEditor.setDimensions(ratio);
        const data = window.FormSync ? window.FormSync.getFormData() : {};
        window.PosterTemplates.apply(this.activeTemplateId, this.canvasEditor, data);
        this.showToast(`Canvas resized to ${ratio} format`, 'info');
        this._updateExportResCard();
      });
    });

    // Save Design to My Designs
    document.getElementById('btn-save-design')?.addEventListener('click', () => {
      const title = document.getElementById('project-title-input')?.value || 'Recruitment Poster';
      const saved = window.PosterStorage.saveProject(this.canvasEditor, title, this.activeTemplateId, this.activeProjectId);
      if (saved) {
        this.activeProjectId = saved.id;
        this.showToast('Saved to My Designs! You can access it anytime.', 'success');
      }
    });

    // Download High-Res PNG
    document.getElementById('btn-download-png')?.addEventListener('click', () => {
      const title = document.getElementById('project-title-input')?.value || 'recruitment-poster';
      const cleanName = title.toLowerCase().replace(/[^a-z0-9]/g, '-') + '.png';
      this.showToast('Generating high-resolution PNG export...', 'info');
      setTimeout(() => {
        this.canvasEditor.downloadPoster('png', cleanName);
        this.showToast('High-Res PNG downloaded successfully!', 'success');
      }, 100);
    });

    // Fullscreen Live Preview
    document.getElementById('btn-live-preview')?.addEventListener('click', () => {
      this.previewTemplateId = this.activeTemplateId;
      const previewImg = document.getElementById('modal-preview-image');
      if (previewImg) {
        const dataUrl = this.canvasEditor.exportHighResPNG(1.5);
        previewImg.src = dataUrl;
      }
      const modalTitle = document.querySelector('#modal-live-preview .modal-title');
      if (modalTitle) {
        modalTitle.innerHTML = '<span>👁️</span> Recruitment Poster Live Preview';
      }
      const useBtn = document.getElementById('btn-modal-preview-use');
      if (useBtn) useBtn.style.display = 'none';
      this.openModal('modal-live-preview');
    });

    // Back to Dashboard / Back to Templates buttons
    document.getElementById('btn-editor-back-dash')?.addEventListener('click', () => {
      this.navigateTo('dashboard');
    });
    document.getElementById('btn-editor-back-templates')?.addEventListener('click', () => {
      this.navigateTo('templates');
    });
  },

  updateHistoryButtons(state) {
    const undoBtn = document.getElementById('btn-undo');
    const redoBtn = document.getElementById('btn-redo');
    if (undoBtn) undoBtn.disabled = !state.canUndo;
    if (redoBtn) redoBtn.disabled = !state.canRedo;
  },

  // ========================================================
  // MY DESIGNS VIEW (PAGE 5)
  // ========================================================
  setupMyDesignsView() {
    const searchInput = document.getElementById('my-designs-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        window.PosterStorage.renderMyDesigns(e.target.value);
      });
    }
  },

  // ========================================================
  // DEMO DATA LOADERS
  // ========================================================
  setupDemoButtons() {
    document.getElementById('btn-load-tech-demo')?.addEventListener('click', () => {
      window.FormSync.setFormData({
        companyName: 'TECHNOVA AI',
        companyIndustry: 'Technology',
        jobTitle: 'Senior Full Stack Engineer',
        jobLocation: 'San Francisco, CA (Hybrid / Remote)',
        salaryRange: '$140,000 - $185,000 / year',
        experience: '4+ Years Experience',
        qualification: "Bachelor's Degree in Computer Science or Equivalent",
        jobType: 'Full-Time',
        skills: 'React, Node.js, TypeScript, Next.js, PostgreSQL, AWS, Docker',
        vacancies: '3 Open Positions',
        email: 'careers@technova.ai',
        phone: '+1 (415) 890-1200',
        jobDescription: 'Join TechNova AI as our Lead Full Stack Engineer to architect next-generation agentic workflows, develop high-performance web systems, and drive technical excellence alongside world-class innovators.'
      });
      this.selectTemplate('modern-dark');
      this.showToast('Loaded Tech Demo Job & Modern Dark template!', 'success');
    });

    document.getElementById('btn-load-creative-demo')?.addEventListener('click', () => {
      window.FormSync.setFormData({
        companyName: 'STUDIO AURA',
        companyIndustry: 'Design & Creative',
        jobTitle: 'Lead Product & Brand Designer',
        jobLocation: 'New York, NY (Remote Friendly)',
        salaryRange: '$115,000 - $145,000 / year',
        experience: '3+ Years Experience',
        qualification: 'Degree in Visual Design or Proven Portfolio',
        jobType: 'Full-Time',
        skills: 'Figma, Design Systems, Typography, Motion, UI/UX, Creative Direction',
        vacancies: '1 Opening',
        email: 'hello@studioaura.design',
        phone: '+1 (212) 555-0199',
        jobDescription: 'We are looking for a visionary Lead Product Designer with a relentless passion for pixel perfection, elegant interaction design, and compelling brand storytelling.'
      });
      this.selectTemplate('creative-purple');
      this.showToast('Loaded Creative Agency Demo & Creative Purple template!', 'success');
    });
  },

  // ========================================================
  // MODALS MANAGEMENT
  // ========================================================
  setupModals() {
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('active');
      });
    });

    document.querySelectorAll('.modal-close, [data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
      });
    });

    document.getElementById('btn-shortcuts-help')?.addEventListener('click', () => {
      this.openModal('modal-shortcuts');
    });
  },

  openModal(modalId) {
    document.getElementById(modalId)?.classList.add('active');
  },

  closeModal(modalId) {
    document.getElementById(modalId)?.classList.remove('active');
  },

  // ========================================================
  // TOAST NOTIFICATIONS
  // ========================================================
  /**
   * Update the dashboard "4K Retina" stat card to reflect the actual
   * export resolution for the current canvas format.
   * Portrait  → 3840 × 4800
   * Square    → 3840 × 3840
   * Story     → 3840 × 6827
   */
  _updateExportResCard() {
    const el = document.getElementById('stat-export-res');
    if (!el) return;
    const w = (this.canvasEditor && this.canvasEditor.baseWidth)  || 1080;
    const h = (this.canvasEditor && this.canvasEditor.baseHeight) || 1350;
    const targetW = 3840;
    const targetH = Math.round((h / w) * targetW);
    el.textContent = `${targetW} × ${targetH}`;
  },

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };
    const titles = { success: 'Success', error: 'Notice', info: 'Information', warning: 'Warning' };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-icon">${icons[type] || 'ℹ'}</div>
      <div class="toast-content">
        <div class="toast-title">${titles[type] || 'Notice'}</div>
        <div class="toast-msg">${message}</div>
      </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-hiding');
      setTimeout(() => toast.remove(), 250);
    }, 3500);
  }
};

window.App = App;

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
