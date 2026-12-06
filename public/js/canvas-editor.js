/**
 * HIREPOSTER AI - CANVAS ENGINE
 * Encapsulates Fabric.js canvas logic, object transforms, layers, undo/redo, and export.
 */

class CanvasEditor {
  constructor(canvasElementId) {
    this.canvasId = canvasElementId;
    this.canvas = null;

    // Standard high-res poster dimensions
    this.baseWidth = 1080;
    this.baseHeight = 1350; // 4:5 Portrait Flyer (Best for recruiting social media & print)
    this.currentRatio = 'portrait'; // portrait (1080x1350), square (1080x1080), story (1080x1920)

    // Viewport scaling
    this.viewportScale = 0.42;

    // Undo / Redo history stack
    this.historyStack = [];
    this.redoStack = [];
    this.isHistoryProcessing = false;
    this.maxHistorySteps = 30;

    // Callbacks
    this.onSelectionChange = null;
    this.onHistoryChange = null;

    this.initCanvas();
  }

  initCanvas() {
    // Initialize Fabric canvas
    this.canvas = new fabric.Canvas(this.canvasId, {
      width: this.baseWidth * this.viewportScale,
      height: this.baseHeight * this.viewportScale,
      backgroundColor: '#0f172a',
      preserveObjectStacking: true,
      selectionColor: 'rgba(124, 58, 237, 0.15)',
      selectionBorderColor: '#8b5cf6',
      selectionLineWidth: 1.5
    });

    // Configure standard object control styling for clean Canva look
    fabric.Object.prototype.set({
      cornerColor: '#ffffff',
      cornerStrokeColor: '#7c3aed',
      borderColor: '#8b5cf6',
      cornerSize: 10,
      cornerStyle: 'circle',
      transparentCorners: false,
      borderScaleFactor: 2,
      padding: 6
    });

    // Attach event listeners
    this.canvas.on('selection:created', (e) => this.handleSelection(e));
    this.canvas.on('selection:updated', (e) => this.handleSelection(e));
    this.canvas.on('selection:cleared', () => this.handleSelection(null));
    
    // Save history on changes
    this.canvas.on('object:modified', () => this.saveHistory());
    this.canvas.on('object:moving', (e) => this.clampObjectWithinCanvas(e.target));
    this.canvas.on('object:added', (e) => {
      if (e.target && !this.isHistoryProcessing && !e.target.isSystemBg && !e.target.isSystemOverlay) {
        this.saveHistory();
      }
    });
    this.canvas.on('object:removed', (e) => {
      if (e.target && !this.isHistoryProcessing && !e.target.isSystemBg && !e.target.isSystemOverlay) {
        this.saveHistory();
      }
    });

    // Keyboard shortcuts & canvas drag-drop
    this.setupKeyboardListeners();
    this.setupDragAndDrop();

    // Auto fit to viewport on load
    this.autoFitToScreen();
    window.addEventListener('resize', () => this.autoFitToScreen());
  }

  clampObjectWithinCanvas(obj) {
    if (!obj) return;
    const minX = 16;
    const maxX = this.baseWidth - 16;
    const minY = 16;
    const maxY = this.baseHeight - 16;
    if (obj.left < minX) obj.set('left', minX);
    if (obj.left > maxX) obj.set('left', maxX);
    if (obj.top < minY) obj.set('top', minY);
    if (obj.top > maxY) obj.set('top', maxY);
  }

  setupDragAndDrop() {
    const viewport = document.querySelector('.canvas-viewport');
    if (!viewport) return;
    viewport.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    });
    viewport.addEventListener('drop', (e) => {
      e.preventDefault();
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        this.addImageFromUrl(ev.target.result);
        if (window.App) window.App.showToast('Image dropped onto poster!', 'success');
      };
      reader.readAsDataURL(file);
    });
  }

  setupKeyboardListeners() {
    window.addEventListener('keydown', (e) => {
      // Ignore if user is typing inside an input or textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      // Delete / Backspace: Remove active object
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const active = this.canvas.getActiveObject();
        if (active && !active.isEditing) {
          e.preventDefault();
          this.deleteActive();
        }
      }

      // Ctrl+Z / Cmd+Z: Undo
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        this.undo();
      }

      // Ctrl+Y or Ctrl+Shift+Z: Redo
      if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))) {
        e.preventDefault();
        this.redo();
      }

      // Ctrl+D: Duplicate
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        this.duplicateActive();
      }

      // Arrow keys to nudge object
      const activeObj = this.canvas.getActiveObject();
      if (activeObj && !activeObj.isEditing) {
        const step = e.shiftKey ? 10 : 2;
        if (e.key === 'ArrowUp') { activeObj.set('top', activeObj.top - step); e.preventDefault(); }
        if (e.key === 'ArrowDown') { activeObj.set('top', activeObj.top + step); e.preventDefault(); }
        if (e.key === 'ArrowLeft') { activeObj.set('left', activeObj.left - step); e.preventDefault(); }
        if (e.key === 'ArrowRight') { activeObj.set('left', activeObj.left + step); e.preventDefault(); }
        this.canvas.renderAll();
      }
    });
  }

  handleSelection(e) {
    const active = this.canvas.getActiveObject();
    if (this.onSelectionChange) {
      this.onSelectionChange(active);
    }
  }

  setDimensions(ratio) {
    this.currentRatio = ratio;
    if (ratio === 'square') {
      this.baseWidth = 1080;
      this.baseHeight = 1080;
    } else if (ratio === 'story') {
      this.baseWidth = 1080;
      this.baseHeight = 1920;
    } else { // portrait
      this.baseWidth = 1080;
      this.baseHeight = 1350;
    }
    const sizeLabel = document.getElementById('statusbar-canvas-size');
    if (sizeLabel) {
      sizeLabel.textContent = `Canvas: ${this.baseWidth} × ${this.baseHeight} px`;
    }
    this.autoFitToScreen();
  }

  autoFitToScreen() {
    const container = document.querySelector('.canvas-viewport');
    if (!container) return;

    const padX = 80;
    const padY = 80;
    const availW = container.clientWidth - padX;
    const availH = container.clientHeight - padY;

    if (availW <= 0 || availH <= 0) return;

    const scaleW = availW / this.baseWidth;
    const scaleH = availH / this.baseHeight;
    const scale = Math.min(scaleW, scaleH, 0.65); // Cap scale so it looks crisp

    this.setZoom(scale);
  }

  setZoom(scale) {
    this.viewportScale = Math.max(0.15, Math.min(scale, 1.5));
    
    const displayW = this.baseWidth * this.viewportScale;
    const displayH = this.baseHeight * this.viewportScale;

    this.canvas.setWidth(displayW);
    this.canvas.setHeight(displayH);
    this.canvas.setZoom(this.viewportScale);
    this.canvas.renderAll();

    // Update zoom indicator in UI
    const zoomLabel = document.getElementById('zoom-percentage');
    if (zoomLabel) {
      zoomLabel.textContent = `${Math.round(this.viewportScale * 100)}%`;
    }
  }

  zoomIn() {
    this.setZoom(this.viewportScale + 0.05);
  }

  zoomOut() {
    this.setZoom(this.viewportScale - 0.05);
  }

  resetZoom() {
    this.autoFitToScreen();
  }

  // --- History (Undo / Redo) ---
  saveHistory() {
    if (this.isHistoryProcessing) return;
    const json = JSON.stringify(this.canvas.toJSON(['tag', 'id', 'customData', 'isSystemBg', 'isSystemOverlay', 'selectable', 'evented']));
    this.historyStack.push(json);
    if (this.historyStack.length > this.maxHistorySteps) {
      this.historyStack.shift();
    }
    this.redoStack = []; // Clear redo stack on new action
    this.triggerHistoryChange();
  }

  undo() {
    if (this.historyStack.length <= 1) return;
    this.isHistoryProcessing = true;
    const current = this.historyStack.pop();
    this.redoStack.push(current);
    const prevState = this.historyStack[this.historyStack.length - 1];

    this.canvas.loadFromJSON(prevState, () => {
      this.canvas.renderAll();
      this.isHistoryProcessing = false;
      this.triggerHistoryChange();
    });
  }

  redo() {
    if (this.redoStack.length === 0) return;
    this.isHistoryProcessing = true;
    const nextState = this.redoStack.pop();
    this.historyStack.push(nextState);

    this.canvas.loadFromJSON(nextState, () => {
      this.canvas.renderAll();
      this.isHistoryProcessing = false;
      this.triggerHistoryChange();
    });
  }

  triggerHistoryChange() {
    if (this.onHistoryChange) {
      this.onHistoryChange({
        canUndo: this.historyStack.length > 1,
        canRedo: this.redoStack.length > 0
      });
    }
  }

  // --- Active Object Operations ---
  getActive() {
    return this.canvas.getActiveObject();
  }

  deleteActive() {
    const active = this.canvas.getActiveObject();
    if (!active) return;
    if (active.type === 'activeSelection') {
      active.forEachObject((obj) => this.canvas.remove(obj));
      this.canvas.discardActiveObject();
    } else {
      this.canvas.remove(active);
    }
    this.canvas.renderAll();
    this.saveHistory();
  }

  duplicateActive() {
    const active = this.canvas.getActiveObject();
    if (!active) return;

    active.clone((cloned) => {
      this.canvas.discardActiveObject();
      cloned.set({
        left: active.left + 20,
        top: active.top + 20,
        evented: true
      });
      if (cloned.type === 'activeSelection') {
        cloned.canvas = this.canvas;
        cloned.forEachObject((obj) => {
          this.canvas.add(obj);
        });
        cloned.setCoords();
      } else {
        this.canvas.add(cloned);
      }
      this.canvas.setActiveObject(cloned);
      this.canvas.renderAll();
      this.saveHistory();
    });
  }

  bringForward() {
    const active = this.canvas.getActiveObject();
    if (active) {
      this.canvas.bringForward(active);
      this.canvas.renderAll();
      this.saveHistory();
    }
  }

  sendBackward() {
    const active = this.canvas.getActiveObject();
    if (active) {
      this.canvas.sendBackwards(active);
      this.canvas.renderAll();
      this.saveHistory();
    }
  }

  bringToFront() {
    const active = this.canvas.getActiveObject();
    if (active) {
      this.canvas.bringToFront(active);
      this.canvas.renderAll();
      this.saveHistory();
    }
  }

  sendToBack() {
    const active = this.canvas.getActiveObject();
    if (active) {
      this.canvas.sendToBack(active);
      this.canvas.renderAll();
      this.saveHistory();
    }
  }

  // --- Text Formatting Methods ---
  setFontFamily(family) {
    const active = this.canvas.getActiveObject();
    if (!active) return;
    if (active.isType('text', 'i-text', 'textbox')) {
      active.set('fontFamily', family);
      this.canvas.renderAll();
      this.saveHistory();
    }
  }

  setFontSize(size) {
    const active = this.canvas.getActiveObject();
    if (!active) return;
    if (active.isType('text', 'i-text', 'textbox')) {
      active.set('fontSize', parseInt(size, 10));
      this.canvas.renderAll();
      this.saveHistory();
    }
  }

  setFillColor(color) {
    const active = this.canvas.getActiveObject();
    if (!active) return;
    active.set('fill', color);
    this.canvas.renderAll();
    this.saveHistory();
  }

  toggleBold() {
    const active = this.canvas.getActiveObject();
    if (!active || !active.isType('text', 'i-text', 'textbox')) return;
    const isBold = active.fontWeight === 'bold' || active.fontWeight >= 700;
    active.set('fontWeight', isBold ? 'normal' : 'bold');
    this.canvas.renderAll();
    this.saveHistory();
  }

  toggleItalic() {
    const active = this.canvas.getActiveObject();
    if (!active || !active.isType('text', 'i-text', 'textbox')) return;
    const isItalic = active.fontStyle === 'italic';
    active.set('fontStyle', isItalic ? 'normal' : 'italic');
    this.canvas.renderAll();
    this.saveHistory();
  }

  toggleUnderline() {
    const active = this.canvas.getActiveObject();
    if (!active || !active.isType('text', 'i-text', 'textbox')) return;
    active.set('underline', !active.underline);
    this.canvas.renderAll();
    this.saveHistory();
  }

  setTextAlign(alignment) {
    const active = this.canvas.getActiveObject();
    if (!active || !active.isType('text', 'i-text', 'textbox')) return;
    active.set('textAlign', alignment);
    this.canvas.renderAll();
    this.saveHistory();
  }

  setOpacity(val) {
    const active = this.canvas.getActiveObject();
    if (!active) return;
    active.set('opacity', parseFloat(val));
    this.canvas.renderAll();
    this.saveHistory();
  }

  // --- Add Elements ---
  addText(text = 'Heading Text', options = {}) {
    const defaultOptions = {
      left: this.baseWidth / 2,
      top: this.baseHeight / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 48,
      fontWeight: 'bold',
      fill: '#ffffff',
      textAlign: 'center'
    };

    const textbox = new fabric.IText(text, { ...defaultOptions, ...options });
    this.canvas.add(textbox);
    this.canvas.setActiveObject(textbox);
    this.canvas.renderAll();
    this.saveHistory();
    return textbox;
  }

  addShape(type = 'rect', options = {}) {
    let shape;
    const defaultLeft = this.baseWidth / 2;
    const defaultTop = this.baseHeight / 2;

    if (type === 'rect') {
      shape = new fabric.Rect({
        left: defaultLeft,
        top: defaultTop,
        originX: 'center',
        originY: 'center',
        width: 300,
        height: 180,
        fill: 'rgba(30, 41, 59, 0.85)',
        stroke: 'rgba(255, 255, 255, 0.15)',
        strokeWidth: 2,
        rx: 16,
        ry: 16,
        ...options
      });
    } else if (type === 'circle') {
      shape = new fabric.Circle({
        left: defaultLeft,
        top: defaultTop,
        originX: 'center',
        originY: 'center',
        radius: 80,
        fill: '#7c3aed',
        ...options
      });
    } else if (type === 'divider') {
      shape = new fabric.Line([defaultLeft - 150, defaultTop, defaultLeft + 150, defaultTop], {
        stroke: 'rgba(255, 255, 255, 0.3)',
        strokeWidth: 2,
        ...options
      });
    }

    if (shape) {
      this.canvas.add(shape);
      this.canvas.setActiveObject(shape);
      this.canvas.renderAll();
      this.saveHistory();
    }
    return shape;
  }

  addImageFromUrl(url, options = {}) {
    return new Promise((resolve, reject) => {
      fabric.Image.fromURL(url, (img) => {
        if (!img) {
          reject(new Error('Failed to load image from URL'));
          return;
        }

        // Auto scale to reasonable proportion
        const maxDim = 400;
        let scale = 1;
        if (img.width > maxDim || img.height > maxDim) {
          scale = Math.min(maxDim / img.width, maxDim / img.height);
        }

        img.set({
          left: this.baseWidth / 2,
          top: this.baseHeight / 2,
          originX: 'center',
          originY: 'center',
          scaleX: scale,
          scaleY: scale,
          ...options
        });

        this.canvas.add(img);
        this.canvas.setActiveObject(img);
        this.canvas.renderAll();
        this.saveHistory();
        resolve(img);
      }, { crossOrigin: 'anonymous' });
    });
  }

  // --- Background Image Setting ---
  setBackgroundImage(url, options = {}) {
    return new Promise((resolve, reject) => {
      fabric.Image.fromURL(url, (img) => {
        if (!img) {
          reject(new Error('Failed to load background image'));
          return;
        }

        // Scale to fill canvas while preserving aspect ratio
        const scaleX = this.baseWidth / img.width;
        const scaleY = this.baseHeight / img.height;
        const scale = Math.max(scaleX, scaleY);

        img.set({
          scaleX: scale,
          scaleY: scale,
          originX: 'center',
          originY: 'center',
          left: this.baseWidth / 2,
          top: this.baseHeight / 2,
          opacity: options.opacity !== undefined ? options.opacity : 0.85
        });

        this.canvas.setBackgroundImage(img, () => {
          this.canvas.renderAll();
          this.saveHistory();
          resolve(img);
        });
      }, { crossOrigin: 'anonymous' });
    });
  }

  setBackgroundOverlay(color = 'rgba(15, 23, 42, 0.65)') {
    // Place tint behind foreground text so text remains crisp and readable
    this.canvas.overlayColor = null;
    const existing = this.canvas.getObjects().find(o => o.tag === 'system-overlay' || o.isSystemOverlay);
    if (existing) {
      existing.set({
        width: this.baseWidth,
        height: this.baseHeight,
        left: this.baseWidth / 2,
        top: this.baseHeight / 2,
        fill: color
      });
      this.canvas.sendToBack(existing);
    } else {
      const overlay = new fabric.Rect({
        left: this.baseWidth / 2,
        top: this.baseHeight / 2,
        width: this.baseWidth,
        height: this.baseHeight,
        originX: 'center',
        originY: 'center',
        fill: color,
        selectable: false,
        evented: false,
        isSystemOverlay: true,
        tag: 'system-overlay'
      });
      this.canvas.add(overlay);
      this.canvas.sendToBack(overlay);
    }
    this.canvas.renderAll();
    this.saveHistory();
  }

  // --- High Resolution Export ---
  /**
   * Export the poster as a true 4K-width PNG.
   * Default target: 3840 px wide (4× a 960px logical width, or ~3.556× a 1080px canvas).
   * The effective multiplier compensates for the viewport scale so Fabric
   * always writes at exactly `targetWidthPx` pixels regardless of zoom level.
   *
   * @param {number} targetWidthPx  Desired pixel width of the output image (default 3840).
   * @returns {string} PNG data-URL
   */
  exportHighResPNG(targetWidthPx = 3840) {
    // Deselect active object to hide bounding handles in export
    this.canvas.discardActiveObject();
    this.canvas.renderAll();

    // The canvas logical width is this.baseWidth (e.g. 1080).
    // Fabric renders the canvas at viewportScale on screen, so we must
    // compensate: effectiveMultiplier = (targetWidthPx / baseWidth) / viewportScale
    const baseWidth = this.baseWidth || 1080;
    const scale = this.viewportScale || 1;
    const effectiveMultiplier = (targetWidthPx / baseWidth) / scale;

    const dataUrl = this.canvas.toDataURL({
      format: 'png',
      quality: 1.0,
      multiplier: effectiveMultiplier,
      enableRetinaScaling: true
    });

    return dataUrl;
  }

  exportJPEG(quality = 0.95, targetWidthPx = 3840) {
    this.canvas.discardActiveObject();
    this.canvas.renderAll();

    const baseWidth = this.baseWidth || 1080;
    const scale = this.viewportScale || 1;
    const effectiveMultiplier = (targetWidthPx / baseWidth) / scale;

    return this.canvas.toDataURL({
      format: 'jpeg',
      quality: quality,
      multiplier: effectiveMultiplier
    });
  }

  downloadPoster(format = 'png', filename = 'recruitment-poster.png') {
    let dataUrl;
    if (format === 'jpeg' || format === 'jpg') {
      dataUrl = this.exportJPEG(0.95, 3840);
    } else {
      dataUrl = this.exportHighResPNG(3840);
    }

    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  clearCanvas() {
    this.canvas.clear();
    this.canvas.backgroundColor = '#0f172a';
    this.canvas.renderAll();
    this.saveHistory();
  }
}

window.CanvasEditor = CanvasEditor;
