/**
 * HIREPOSTER AI - ELEMENTS & BADGES LIBRARY
 * Helpers for inserting pre-styled hiring badges, shapes, and decorative elements onto the canvas.
 */

const ElementsLibrary = {
  /**
   * Add a styled recruitment badge
   */
  addBadge(editor, badgeType) {
    const canvas = editor.canvas;
    const centerX = editor.baseWidth / 2;
    const centerY = editor.baseHeight / 2;

    let bg, text, group;

    switch (badgeType) {
      case 'hiring-pill':
        bg = new fabric.Rect({
          width: 220,
          height: 40,
          rx: 20,
          ry: 20,
          fill: '#7c3aed',
          stroke: '#a855f7',
          strokeWidth: 2,
          originX: 'center',
          originY: 'center'
        });
        text = new fabric.IText('WE ARE HIRING', {
          fontFamily: 'Montserrat',
          fontSize: 15,
          fontWeight: '800',
          fill: '#ffffff',
          letterSpacing: 2,
          originX: 'center',
          originY: 'center'
        });
        break;

      case 'hot-job':
        bg = new fabric.Rect({
          width: 170,
          height: 38,
          rx: 19,
          ry: 19,
          fill: '#ef4444',
          stroke: '#f87171',
          strokeWidth: 2,
          originX: 'center',
          originY: 'center'
        });
        text = new fabric.IText('🔥 HOT JOB', {
          fontFamily: 'Montserrat',
          fontSize: 14,
          fontWeight: '800',
          fill: '#ffffff',
          letterSpacing: 1,
          originX: 'center',
          originY: 'center'
        });
        break;

      case 'urgent':
        bg = new fabric.Rect({
          width: 220,
          height: 38,
          rx: 19,
          ry: 19,
          fill: '#f59e0b',
          stroke: '#fbbf24',
          strokeWidth: 2,
          originX: 'center',
          originY: 'center'
        });
        text = new fabric.IText('⚡ URGENT HIRING', {
          fontFamily: 'Montserrat',
          fontSize: 14,
          fontWeight: '800',
          fill: '#0f172a',
          letterSpacing: 1.5,
          originX: 'center',
          originY: 'center'
        });
        break;

      case 'remote':
        bg = new fabric.Rect({
          width: 190,
          height: 38,
          rx: 19,
          ry: 19,
          fill: '#06b6d4',
          stroke: '#67e8f9',
          strokeWidth: 2,
          originX: 'center',
          originY: 'center'
        });
        text = new fabric.IText('🌐 100% REMOTE', {
          fontFamily: 'Montserrat',
          fontSize: 14,
          fontWeight: '800',
          fill: '#080c16',
          letterSpacing: 1,
          originX: 'center',
          originY: 'center'
        });
        break;

      case 'apply-now':
        bg = new fabric.Rect({
          width: 200,
          height: 48,
          rx: 24,
          ry: 24,
          fill: '#10b981',
          stroke: '#34d399',
          strokeWidth: 2,
          originX: 'center',
          originY: 'center'
        });
        text = new fabric.IText('APPLY NOW 👉', {
          fontFamily: 'Montserrat',
          fontSize: 16,
          fontWeight: '800',
          fill: '#ffffff',
          letterSpacing: 1.5,
          originX: 'center',
          originY: 'center'
        });
        break;

      case 'salary-tag':
        bg = new fabric.Rect({
          width: 240,
          height: 42,
          rx: 21,
          ry: 21,
          fill: 'rgba(16, 185, 129, 0.2)',
          stroke: '#10b981',
          strokeWidth: 2,
          originX: 'center',
          originY: 'center'
        });
        text = new fabric.IText('💰 COMPETITIVE SALARY', {
          fontFamily: 'Outfit',
          fontSize: 14,
          fontWeight: '700',
          fill: '#6ee7b7',
          originX: 'center',
          originY: 'center'
        });
        break;

      default:
        return;
    }

    group = new fabric.Group([bg, text], {
      left: centerX,
      top: centerY,
      originX: 'center',
      originY: 'center',
      subTargetCheck: true
    });

    canvas.add(group);
    canvas.setActiveObject(group);
    canvas.renderAll();
    editor.saveHistory();
  },

  /**
   * Add a decorative geometric shape
   */
  addShape(editor, shapeType) {
    const canvas = editor.canvas;
    const centerX = editor.baseWidth / 2;
    const centerY = editor.baseHeight / 2;

    let shape;

    switch (shapeType) {
      case 'card-box':
        shape = new fabric.Rect({
          left: centerX,
          top: centerY,
          width: 440,
          height: 240,
          rx: 20,
          ry: 20,
          fill: 'rgba(15, 23, 42, 0.85)',
          stroke: 'rgba(255, 255, 255, 0.15)',
          strokeWidth: 1.5,
          originX: 'center',
          originY: 'center'
        });
        break;

      case 'accent-pill':
        shape = new fabric.Rect({
          left: centerX,
          top: centerY,
          width: 200,
          height: 44,
          rx: 22,
          ry: 22,
          fill: '#7c3aed',
          stroke: '#a855f7',
          strokeWidth: 1.5,
          originX: 'center',
          originY: 'center'
        });
        break;

      case 'circle':
        shape = new fabric.Circle({
          left: centerX,
          top: centerY,
          radius: 60,
          fill: 'rgba(124, 58, 237, 0.5)',
          stroke: '#a855f7',
          strokeWidth: 2,
          originX: 'center',
          originY: 'center'
        });
        break;

      case 'divider-line':
        shape = new fabric.Line([centerX - 200, centerY, centerX + 200, centerY], {
          stroke: 'rgba(255, 255, 255, 0.25)',
          strokeWidth: 2,
          originX: 'center',
          originY: 'center'
        });
        break;

      case 'star':
        // 5-point star polygon
        const points = [
          { x: 0, y: -50 },
          { x: 14, y: -20 },
          { x: 47, y: -15 },
          { x: 23, y: 9 },
          { x: 29, y: 40 },
          { x: 0, y: 25 },
          { x: -29, y: 40 },
          { x: -23, y: 9 },
          { x: -47, y: -15 },
          { x: -14, y: -20 }
        ];
        shape = new fabric.Polygon(points, {
          left: centerX,
          top: centerY,
          fill: '#f59e0b',
          stroke: '#fbbf24',
          strokeWidth: 2,
          originX: 'center',
          originY: 'center'
        });
        break;

      default:
        return;
    }

    if (shape) {
      canvas.add(shape);
      canvas.setActiveObject(shape);
      canvas.renderAll();
      editor.saveHistory();
    }
  }
};

window.ElementsLibrary = ElementsLibrary;
