/**
 * HIREPOSTER AI - STORAGE ENGINE
 * Manages saving, updating, duplicating, exporting, and loading unlimited user poster projects via localStorage.
 * Powers Dashboard stats, Dashboard Recent Designs, and Page 5: My Designs gallery.
 */

const PosterStorage = {
  STORAGE_KEY: 'hireposter_saved_designs',
  TOTAL_COUNTER_KEY: 'hireposter_total_created_count',

  getTotalCreatedCount() {
    try {
      const count = localStorage.getItem(this.TOTAL_COUNTER_KEY);
      const savedLen = this.getAllDesigns().length;
      const parsed = count ? parseInt(count, 10) : 0;
      return Math.max(parsed, savedLen);
    } catch (e) {
      return 0;
    }
  },

  incrementTotalCreatedCount() {
    try {
      const count = this.getTotalCreatedCount() + 1;
      localStorage.setItem(this.TOTAL_COUNTER_KEY, count.toString());
      this.updateTotalCountUI();
      return count;
    } catch (e) {
      return 1;
    }
  },

  updateTotalCountUI() {
    const el = document.getElementById('stat-total-posters');
    if (el) {
      const count = this.getTotalCreatedCount();
      el.textContent = count > 0 ? count : '0';
    }
    const tplEl = document.getElementById('stat-total-templates');
    if (tplEl && window.PosterTemplates && window.PosterTemplates.catalog) {
      tplEl.textContent = `${window.PosterTemplates.catalog.length} Templates`;
    }
  },

  getAllDesigns() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to read from localStorage:', e);
      return [];
    }
  },

  getTemplateDisplayName(templateId) {
    if (!window.PosterTemplates || !window.PosterTemplates.catalog) return templateId || 'Custom';
    const found = window.PosterTemplates.catalog.find(t => t.id === templateId);
    return found ? found.name : (templateId || 'Custom');
  },

  /**
   * Save or update current canvas project
   */
  saveProject(editor, projectTitle, templateId = 'corporate-blue', existingProjectId = null) {
    if (!editor || !editor.canvas) return null;

    const designs = this.getAllDesigns();
    const title = projectTitle || document.getElementById('project-title-input')?.value || 'Untitled Recruitment Poster';
    const formData = window.FormSync ? window.FormSync.getFormData() : {};

    // Generate crisp thumbnail
    editor.canvas.discardActiveObject();
    editor.canvas.renderAll();
    const effectiveThumbMult = (1 / (editor.viewportScale || 0.42)) * 0.28;
    const thumbnail = editor.canvas.toDataURL({
      format: 'jpeg',
      quality: 0.72,
      multiplier: effectiveThumbMult
    });

    const canvasJson = editor.canvas.toJSON(['tag', 'id', 'customData', 'isSystemBg', 'isSystemOverlay', 'selectable', 'evented']);
    const nowIso = new Date().toISOString();

    const existingIdx = existingProjectId ? designs.findIndex(d => d.id === existingProjectId) : -1;
    let project;

    if (existingIdx !== -1) {
      const prev = designs[existingIdx];
      project = {
        ...prev,
        title: title,
        role: formData.jobTitle || prev.role || 'Job Role',
        company: formData.companyName || prev.company || 'Company',
        templateId: templateId || prev.templateId,
        templateName: this.getTemplateDisplayName(templateId || prev.templateId),
        ratio: editor.currentRatio || 'portrait',
        baseWidth: editor.baseWidth || 1080,
        baseHeight: editor.baseHeight || 1350,
        createdAt: prev.createdAt || prev.updatedAt || nowIso,
        updatedAt: nowIso,
        thumbnail: thumbnail,
        formData: formData,
        canvasState: canvasJson
      };
      designs.splice(existingIdx, 1);
      designs.unshift(project);
    } else {
      project = {
        id: 'proj_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        title: title,
        role: formData.jobTitle || 'Job Role',
        company: formData.companyName || 'Company',
        templateId: templateId,
        templateName: this.getTemplateDisplayName(templateId),
        ratio: editor.currentRatio || 'portrait',
        baseWidth: editor.baseWidth || 1080,
        baseHeight: editor.baseHeight || 1350,
        createdAt: nowIso,
        updatedAt: nowIso,
        thumbnail: thumbnail,
        formData: formData,
        canvasState: canvasJson
      };
      designs.unshift(project);
      this.incrementTotalCreatedCount();
    }

    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(designs));
      this.renderRecentDesigns();
      this.renderMyDesigns();
      return project;
    } catch (e) {
      console.warn('LocalStorage quota reached, storing compact form snapshot:', e);
      const compacted = designs.map((d, idx) => {
        if (idx > 8 && d.canvasState && d.canvasState.backgroundImage) {
          return { ...d, canvasState: { ...d.canvasState, backgroundImage: null } };
        }
        return d;
      });
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(compacted));
        this.renderRecentDesigns();
        this.renderMyDesigns();
        return project;
      } catch (err2) {
        console.error('LocalStorage write failed:', err2);
        if (window.App) window.App.showToast('Browser storage full. Delete old designs to save more.', 'error');
        return null;
      }
    }
  },

  /**
   * Load project into canvas editor with exact dimensions & ratio restored
   */
  loadProject(projectId, editor) {
    const designs = this.getAllDesigns();
    const project = designs.find(d => d.id === projectId);
    if (!project || !editor) return false;

    if (window.App) {
      window.App.activeProjectId = project.id;
      if (project.templateId) window.App.activeTemplateId = project.templateId;
    }

    const ratio = project.ratio || 'portrait';
    document.querySelectorAll('.size-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.getAttribute('data-ratio') === ratio);
    });
    editor.setDimensions(ratio);

    if (window.FormSync && project.formData) {
      window.FormSync.setFormData(project.formData);
    }

    const titleInput = document.getElementById('project-title-input');
    if (titleInput && project.title) {
      titleInput.value = project.title;
    }

    if (project.canvasState) {
      editor.isHistoryProcessing = true;
      editor.canvas.loadFromJSON(project.canvasState, () => {
        editor.canvas.renderAll();
        editor.autoFitToScreen();
        editor.isHistoryProcessing = false;
        editor.historyStack = [];
        editor.redoStack = [];
        editor.saveHistory();
      });
    }

    return true;
  },

  /**
   * Duplicate an existing project
   */
  duplicateProject(projectId) {
    const designs = this.getAllDesigns();
    const source = designs.find(d => d.id === projectId);
    if (!source) return null;

    const nowIso = new Date().toISOString();
    const clone = {
      ...source,
      id: 'proj_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      title: `${source.title} (Copy)`,
      createdAt: nowIso,
      updatedAt: nowIso
    };

    designs.unshift(clone);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(designs));
    this.incrementTotalCreatedCount();
    this.renderRecentDesigns();
    this.renderMyDesigns();

    if (window.App && window.App.showToast) {
      window.App.showToast('Design duplicated successfully!', 'success');
    }
    return clone;
  },

  /**
   * Delete a saved project
   */
  deleteProject(projectId) {
    let designs = this.getAllDesigns();
    designs = designs.filter(d => d.id !== projectId);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(designs));
    if (window.App && window.App.activeProjectId === projectId) {
      window.App.activeProjectId = null;
    }
    this.renderRecentDesigns();
    this.renderMyDesigns();
  },

  /**
   * Render Recent Designs in the Dashboard Grid (Page 1)
   */
  renderRecentDesigns() {
    const container = document.getElementById('recent-designs-grid');
    if (!container) return;

    this.updateTotalCountUI();
    const designs = this.getAllDesigns().slice(0, 4);

    if (designs.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-icon">🎨</div>
          <div class="empty-title">No Saved Posters Yet</div>
          <div class="empty-desc">
            Get started by creating your first hiring poster or choosing a template. Your saved designs will appear here.
          </div>
          <button class="btn btn-primary" onclick="App.navigateTo('create-wizard')">
            ✨ Create Your First Poster
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = '';
    designs.forEach((proj) => {
      const card = document.createElement('div');
      card.className = 'design-card';
      const dateStr = new Date(proj.createdAt || proj.updatedAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });

      card.innerHTML = `
        <div class="design-thumb" onclick="PosterStorage.handleOpenProject('${proj.id}')" title="Click to open in Studio">
          <img src="${proj.thumbnail}" alt="${proj.title}" />
        </div>
        <div class="design-body">
          <div class="design-title truncate" title="${proj.title}">${proj.role || proj.title}</div>
          <div class="design-meta">
            <span><strong>${proj.company}</strong></span>
            <span>${dateStr}</span>
          </div>
          <div class="design-actions">
            <button class="btn btn-sm btn-primary" onclick="PosterStorage.handleOpenProject('${proj.id}')" style="flex: 1;">
              Edit in Studio
            </button>
            <button class="btn btn-icon btn-sm" onclick="PosterStorage.duplicateProject('${proj.id}')" title="Duplicate Design">
              📋
            </button>
            <button class="btn btn-icon btn-sm btn-danger" onclick="PosterStorage.handleDeleteProject('${proj.id}', event)" title="Delete Design">
              🗑️
            </button>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  },

  /**
   * Render All Designs on Page 5: My Designs
   */
  renderMyDesigns(searchFilter = '') {
    const container = document.getElementById('my-designs-full-grid');
    if (!container) return;

    let designs = this.getAllDesigns();
    if (searchFilter && searchFilter.trim()) {
      const q = searchFilter.toLowerCase().trim();
      designs = designs.filter(d =>
        (d.title && d.title.toLowerCase().includes(q)) ||
        (d.company && d.company.toLowerCase().includes(q)) ||
        (d.role && d.role.toLowerCase().includes(q)) ||
        (d.templateName && d.templateName.toLowerCase().includes(q))
      );
    }

    if (designs.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-icon">📁</div>
          <div class="empty-title">${searchFilter ? 'No Matching Posters Found' : 'No Designs Saved Yet'}</div>
          <div class="empty-desc">
            ${searchFilter ? 'Try searching with different keywords.' : 'Start creating your custom recruitment posters and save them to access and download anytime.'}
          </div>
          <button class="btn btn-primary" onclick="App.navigateTo('create-wizard')">
            ✨ Create New Poster
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = '';
    designs.forEach((proj) => {
      const card = document.createElement('div');
      card.className = 'design-card';
      const tplLabel = proj.templateName || this.getTemplateDisplayName(proj.templateId);
      const dateStr = new Date(proj.createdAt || proj.updatedAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });

      card.innerHTML = `
        <div class="design-thumb" onclick="PosterStorage.handleOpenProject('${proj.id}')" title="Click to open in Studio">
          <img src="${proj.thumbnail}" alt="${proj.title}" />
        </div>
        <div class="design-body">
          <div class="design-title truncate" title="${proj.title}">${proj.role || proj.title}</div>
          <div class="design-meta">
            <span><strong>${proj.company}</strong></span>
            <span>${dateStr}</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 4px;">
            <span class="badge badge-primary" style="font-size:10px;padding:2px 8px;">${tplLabel}</span>
            <span style="font-size:11px;color:var(--text-dim);text-transform:capitalize;">${proj.ratio || 'portrait'}</span>
          </div>
          <div class="design-actions">
            <button class="btn btn-sm btn-primary" onclick="PosterStorage.handleOpenProject('${proj.id}')" style="flex: 1;">
              ✏️ Edit
            </button>
            <button class="btn btn-icon btn-sm" onclick="PosterStorage.duplicateProject('${proj.id}')" title="Duplicate Design">
              📋
            </button>
            <button class="btn btn-icon btn-sm" onclick="PosterStorage.downloadSnapshot('${proj.id}')" title="Download High-Res PNG">
              📥
            </button>
            <button class="btn btn-icon btn-sm btn-danger" onclick="PosterStorage.handleDeleteProject('${proj.id}', event)" title="Delete Design">
              🗑️
            </button>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  },

  /**
   * High-Resolution PNG download directly from saved project JSON (with fallback to thumbnail)
   */
  downloadSnapshot(projectId) {
    const designs = this.getAllDesigns();
    const proj = designs.find(d => d.id === projectId);
    if (!proj) return;

    const cleanName = (proj.title || proj.role || 'recruitment-poster').toLowerCase().replace(/[^a-z0-9]/g, '-') + '.png';

    const triggerDownload = (href) => {
      const link = document.createElement('a');
      link.download = cleanName;
      link.href = href;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

    if (proj.canvasState && typeof fabric !== 'undefined') {
      const w = proj.baseWidth || 1080;
      const h = proj.baseHeight || 1350;
      const offscreen = new fabric.StaticCanvas(null, { width: w, height: h });
      offscreen.loadFromJSON(proj.canvasState, () => {
        offscreen.renderAll();
        try {
          const pngUrl = offscreen.toDataURL({ format: 'png', quality: 1.0, multiplier: 1.5 });
          triggerDownload(pngUrl);
          if (window.App) window.App.showToast('High-Res PNG downloaded!', 'success');
        } catch (err) {
          if (proj.thumbnail) triggerDownload(proj.thumbnail);
        } finally {
          offscreen.dispose();
        }
      });
    } else if (proj.thumbnail) {
      triggerDownload(proj.thumbnail);
      if (window.App) window.App.showToast('Downloaded poster snapshot!', 'success');
    }
  },

  handleOpenProject(projectId) {
    if (window.App) {
      window.App.navigateTo('editor');
      this.loadProject(projectId, window.App.canvasEditor);
      window.App.showToast('Poster project loaded in Studio!', 'info');
    }
  },

  handleDeleteProject(projectId, e) {
    if (e) e.stopPropagation();
    if (confirm('Are you sure you want to delete this saved poster?')) {
      this.deleteProject(projectId);
      if (window.App && window.App.showToast) {
        window.App.showToast('Design deleted.', 'info');
      }
    }
  }
};

window.PosterStorage = PosterStorage;
