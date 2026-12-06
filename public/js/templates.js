/**
 * HIREPOSTER AI - EXPANDED 20-TEMPLATE RECRUITMENT POSTER ENGINE
 * 20 distinct, professional recruitment poster layouts built with native Fabric.js objects.
 * Every single element is fully movable, editable, rotatable, and styleable in Poster Studio.
 */

const PosterTemplates = {
  // Available templates catalog (20 Unique Designs across 6 Categories)
    // Available templates catalog (10 Core Templates + Specialized Styles across 6 Categories)
    catalog: [
    {
      id: 'corporate-executive',
      name: 'Corporate Executive',
      category: 'corporate',
      theme: 'Corporate & Executive',
      badge: 'C-Level Hiring',
      color: '#38bdf8',
      description: 'Asymmetric royal navy left-pillar executive layout with gold rules and boardroom stature.',
      previewBg: 'linear-gradient(135deg, #091124 0%, #1e3a8a 55%, #0284c7 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.2
    },
    {
      id: 'modern-dark',
      name: 'Modern Tech Dark',
      category: 'technology',
      theme: 'Technology & IT',
      badge: 'Tech Favorite',
      color: '#06b6d4',
      description: 'Obsidian dark canvas with cyber cyan accents, workspace backdrop and high-contrast cards.',
      previewBg: 'linear-gradient(135deg, #06070a 0%, #0d1e33 50%, #0891b2 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.22
    },
    {
      id: 'creative-purple',
      name: 'Creative Purple',
      category: 'marketing',
      theme: 'Marketing & Growth',
      badge: 'Vibrant Studio',
      color: '#a855f7',
      description: 'Layered diagonal ultraviolet & fuchsia creative cards built for design, brand, and media roles.',
      previewBg: 'linear-gradient(135deg, #2e1065 0%, #7c3aed 50%, #db2777 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.2
    },
    {
      id: 'minimal-white',
      name: 'Minimal White',
      category: 'corporate',
      theme: 'Swiss Editorial',
      badge: 'Clean Editorial',
      color: '#0f172a',
      description: 'High-contrast Swiss typographic poster with crisp white space, charcoal bars, and sharp grid rules.',
      previewBg: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 60%, #94a3b8 100%)'
    },
    {
      id: 'finance-gold',
      name: 'Premium Gold',
      category: 'finance',
      theme: 'Finance & Banking',
      badge: 'Wall Street',
      color: '#eab308',
      description: 'Prestigious deep navy & metallic gold pinstripe layout for banking, capital & advisory hiring.',
      previewBg: 'linear-gradient(135deg, #050c1e 0%, #1e293b 50%, #ca8a04 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.2
    },
    {
      id: 'startup-vibrant',
      name: 'Startup Vibrant',
      category: 'marketing',
      theme: 'High-Growth Startup',
      badge: 'Rocketship',
      color: '#f97316',
      description: 'Bold sunset orange hero splash card, equity highlight block and high-energy startup tone.',
      previewBg: 'linear-gradient(135deg, #7c2d12 0%, #ea580c 50%, #fb7185 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.2
    },
    {
      id: 'healthcare-emerald',
      name: 'Healthcare Emerald',
      category: 'healthcare',
      theme: 'Healthcare & Medical',
      badge: 'Clinical Trust',
      color: '#10b981',
      description: 'Clean clinical mint-white canvas with emerald medical header and medical cross emblem.',
      previewBg: 'linear-gradient(135deg, #042f2e 0%, #059669 50%, #10b981 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.18
    },
    {
      id: 'retail-sales',
      name: 'Retail & Sales',
      category: 'marketing',
      theme: 'Retail & Showroom',
      badge: 'High Demand',
      color: '#f59e0b',
      description: 'Warm amber & terracotta showroom layout tailored for store managers, retail & sales teams.',
      previewBg: 'linear-gradient(135deg, #1c1107 0%, #78350f 50%, #d97706 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.22
    },
    {
      id: 'data-analyst',
      name: 'Data Analyst',
      category: 'technology',
      theme: 'Data & Metrics',
      badge: 'KPI Dashboard',
      color: '#38bdf8',
      description: 'Analytics dashboard layout with 3-metric KPI strip and simulated growth bar chart widget.',
      previewBg: 'linear-gradient(135deg, #081021 0%, #1e1b4b 50%, #0284c7 100%)'
    },
    {
      id: 'cyber-security',
      name: 'Cyber Security',
      category: 'technology',
      theme: 'SecOps & InfoSec',
      badge: 'Top Clearance',
      color: '#ef4444',
      description: 'Black & crimson tactical security ops layout with radar reticle rings and clearance telemetry.',
      previewBg: 'linear-gradient(135deg, #020617 0%, #450a0a 50%, #dc2626 100%)'
    },
    {
      id: 'software-developer',
      name: 'Software Developer',
      category: 'technology',
      theme: 'Developer IDE',
      badge: 'Code Window',
      color: '#58a6ff',
      description: 'Dark IDE code editor interface with window dots, line-number gutter, and terminal prompt footer.',
      previewBg: 'linear-gradient(135deg, #0d1117 0%, #161b22 50%, #1f6feb 100%)'
    },
    {
      id: 'business-professional',
      name: 'Business Professional',
      category: 'corporate',
      theme: 'Corporate Editorial',
      badge: 'Enterprise',
      color: '#2563eb',
      description: 'Magazine-style split layout combining a deep navy left sidebar with a bright white editorial body.',
      previewBg: 'linear-gradient(135deg, #0b1528 0%, #1e293b 50%, #2563eb 100%)'
    },
    {
      id: 'luxury-minimal',
      name: 'Luxury Minimal',
      category: 'corporate',
      theme: 'Haute Editorial',
      badge: 'Black & Gold',
      color: '#d4af37',
      description: 'Ivory white outer gallery with double gold borders, obsidian hero band, and serif typography.',
      previewBg: 'linear-gradient(135deg, #08080a 0%, #18181b 60%, #b45309 100%)'
    },
    {
      id: 'glassmorphism',
      name: 'Glassmorphism',
      category: 'technology',
      theme: 'Frosted Glass UI',
      badge: 'Translucent',
      color: '#c084fc',
      description: 'Floating frosted glass panels layered over luminous violet, cyan, and magenta ambient orbs.',
      previewBg: 'linear-gradient(135deg, #1e1b4b 0%, #6b21a8 50%, #0f766e 100%)'
    },
    {
      id: 'creative-3d',
      name: '3D Creative',
      category: 'marketing',
      theme: '3D Depth Pop',
      badge: '3D Offset',
      color: '#d946ef',
      description: 'Playful 3D extruded cards with hard offset backing shadows and tilted yellow sticker badges.',
      previewBg: 'linear-gradient(135deg, #0c0728 0%, #701a75 50%, #0891b2 100%)'
    },
    {
      id: 'marketing-specialist',
      name: 'Marketing Specialist',
      category: 'marketing',
      theme: 'Growth & Brand',
      badge: 'Campaign Deck',
      color: '#ec4899',
      description: 'Split-diagonal magenta & coral campaign deck layout with reach KPIs and brand story panels.',
      previewBg: 'linear-gradient(135deg, #500724 0%, #be185d 55%, #f43f5e 100%)'
    },
    {
      id: 'finance-executive',
      name: 'Finance Executive',
      category: 'finance',
      theme: 'Wealth & Audit',
      badge: 'Executive Suite',
      color: '#10b981',
      description: 'Deep emerald-slate & bullion gold balance-sheet inspired layout for CFO, VP & audit hires.',
      previewBg: 'linear-gradient(135deg, #022c22 0%, #064e3b 55%, #b45309 100%)'
    },
    {
      id: 'hr-professional',
      name: 'HR Professional',
      category: 'services',
      theme: 'People & Culture',
      badge: 'Talent First',
      color: '#a78bfa',
      description: 'People-centered violet & warm slate layout featuring culture pillars and team impact metrics.',
      previewBg: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 55%, #7c3aed 100%)'
    },
    {
      id: 'education-training',
      name: 'Education & Training',
      category: 'services',
      theme: 'Academic & EdTech',
      badge: 'Faculty & EdTech',
      color: '#f59e0b',
      description: 'Distinguished academic navy & warm amber crest ribbon with syllabus-inspired requirement grid.',
      previewBg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #d97706 100%)'
    },
    {
      id: 'hospitality-hotel',
      name: 'Hospitality & Hotel',
      category: 'services',
      theme: 'Hotels & Concierge',
      badge: '5-Star Service',
      color: '#fb7185',
      description: 'Warm burgundy & cream luxury concierge arch layout crafted for hospitality and culinary teams.',
      previewBg: 'linear-gradient(135deg, #450a0a 0%, #881337 55%, #e11d48 100%)'
    },
    {
      id: 'customer-support',
      name: 'Customer Support',
      category: 'services',
      theme: 'CX & Success',
      badge: 'Friendly CX',
      color: '#38bdf8',
      description: 'Conversational sky-blue & indigo chat-bubble card layout tailored for customer success teams.',
      previewBg: 'linear-gradient(135deg, #0c4a6e 0%, #0284c7 55%, #6366f1 100%)'
    },
    {
      id: 'engineering-tech',
      name: 'Engineering',
      category: 'technology',
      theme: 'Systems & Hardware',
      badge: 'Blueprint CAD',
      color: '#22d3ee',
      description: 'Technical blueprint grid with precision crosshair ticks, spec table & CAD-inspired borders.',
      previewBg: 'linear-gradient(135deg, #082f49 0%, #0369a1 55%, #06b6d4 100%)'
    },
    {
      id: 'remote-work',
      name: 'Remote Jobs',
      category: 'corporate',
      theme: 'Work From Anywhere',
      badge: '100% Remote',
      color: '#14b8a6',
      description: 'Coastal teal & sky turquoise layout celebrating async remote culture and home-office perks.',
      previewBg: 'linear-gradient(135deg, #042f2e 0%, #0d9488 55%, #06b6d4 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.2
    },
    {
      id: 'freshers-hiring',
      name: 'Freshers Hiring',
      category: 'services',
      theme: 'Campus & Graduates',
      badge: 'Grad Drive',
      color: '#34d399',
      description: 'Fresh mint & electric indigo campus-drive stamp design tailored for interns & entry-level hires.',
      previewBg: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 55%, #10b981 100%)'
    },
    {
      id: 'urgent-hiring',
      name: 'Urgent Hiring',
      category: 'corporate',
      theme: 'Immediate Joiners',
      badge: 'Urgent Alert',
      color: '#ef4444',
      description: 'High-urgency crimson & amber alert banner with immediate-start priority strip & fast-track CTA.',
      previewBg: 'linear-gradient(135deg, #1c0505 0%, #991b1b 55%, #ea580c 100%)'
    },
    {
      id: 'corporate-blue',
      name: 'Corporate Blue',
      category: 'corporate',
      theme: 'Corporate & Legal',
      badge: 'Popular',
      color: '#2563eb',
      description: 'Polished navy & royal blue glass layout with architectural workplace backdrop.',
      previewBg: 'linear-gradient(135deg, #0b1329 0%, #1e3a8a 50%, #2563eb 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.24
    },
    {
      id: 'premium-gradient',
      name: 'Premium Gradient',
      category: 'finance',
      theme: 'Executive Gradient',
      badge: 'Luxury',
      color: '#f59e0b',
      description: 'Midnight violet-to-indigo gradient backdrop highlighted with warm gold accents.',
      previewBg: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #78350f 100%)'
    },
    {
      id: 'tech-neon',
      name: 'Tech Neon',
      category: 'technology',
      theme: 'Matrix Terminal',
      badge: 'Cyberpunk',
      color: '#22c55e',
      description: 'Cyberpunk terminal aesthetic with matrix neon green highlights and monospace markers.',
      previewBg: 'linear-gradient(135deg, #030712 0%, #064e3b 50%, #16a34a 100%)'
    },
    {
      id: 'ai-robotics',
      name: 'AI Future Vision',
      category: 'technology',
      theme: 'AI & Neural Labs',
      badge: 'Next-Gen AI',
      color: '#8b5cf6',
      description: 'Cosmic violet & cyan AI neural layout with glowing circuit rings and holographic cards.',
      previewBg: 'linear-gradient(135deg, #090919 0%, #4c1d95 50%, #06b6d4 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.22
    },
    {
      id: 'marketing-creative',
      name: 'Marketing & Social Media',
      category: 'marketing',
      theme: 'Creative Pop',
      badge: 'Social Agency',
      color: '#ec4899',
      description: 'Vibrant pop-art social media agency design with colorful pills and energetic typography.',
      previewBg: 'linear-gradient(135deg, #831843 0%, #db2777 50%, #f59e0b 100%)',
      bgUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80',
      bgOpacity: 0.2
    }
  ],

  /**
   * Apply template by ID to the canvas editor
   */
  apply(templateId, editor, data) {
    editor.canvas.clear();
    editor.canvas.backgroundImage = null;
    editor.canvas.overlayColor = null;

    const job = {
      companyName: data.companyName || 'TECHNOVA CORP',
      jobTitle: data.jobTitle || 'SENIOR SOFTWARE ENGINEER',
      jobCategory: data.jobCategory || 'Engineering & Tech',
      jobLocation: data.jobLocation || 'New York, NY',
      workMode: data.workMode || 'Hybrid',
      salaryRange: data.salaryRange || '$120,000 - $150,000 / year',
      experience: data.experience || '3-5 Years Experience',
      jobType: data.jobType || 'Full-Time',
      skills: data.skills || 'React, Node.js, TypeScript, AWS, Docker',
      vacancies: data.vacancies || '2 Openings',
      email: data.email || 'careers@technovacorp.com',
      phone: data.phone || '+1 (555) 234-5678',
      website: data.website || 'https://careers.technovacorp.com',
      applyInstructions: data.applyInstructions || 'Send your resume & portfolio or apply online.',
      jobDescription: data.jobDescription || 'We are looking for an ambitious professional to join our fast-paced innovation team. You will drive core initiatives, collaborate with talented leaders, and shape industry-leading digital products.',
      headline: data.headline || 'WE ARE HIRING!',
      logoUrl: data.logoUrl || null,
      responsibilities: data.responsibilities || 'Lead feature development, collaborate on system architecture, and mentor junior colleagues.',
      benefits: data.benefits || 'Comprehensive Health, 401(k) Match, Unlimited PTO, Remote Stipend',
      deadline: data.deadline || ''
    };

    const activeItem = this.catalog.find(t => t.id === templateId);
    if (activeItem && activeItem.bgUrl) {
      fabric.Image.fromURL(activeItem.bgUrl, (img) => {
        if (!img || !editor.canvas) return;
        const scale = Math.max(editor.baseWidth / img.width, editor.baseHeight / img.height);
        img.set({
          scaleX: scale,
          scaleY: scale,
          originX: 'center',
          originY: 'center',
          left: editor.baseWidth / 2,
          top: editor.baseHeight / 2,
          opacity: activeItem.bgOpacity || 0.22
        });
        editor.canvas.setBackgroundImage(img, () => {
          editor.canvas.renderAll();
        });
      }, { crossOrigin: 'anonymous' });
    }

    switch (templateId) {
      case 'corporate-blue': this.buildCorporateBlue(editor, job); break;
      case 'modern-dark':
      case 'modern-tech-dark': this.buildModernDark(editor, job); break;
      case 'creative-purple': this.buildCreativePurple(editor, job); break;
      case 'minimal-white': this.buildMinimalWhite(editor, job); break;
      case 'finance-gold':
      case 'premium-gold': this.buildFinanceGold(editor, job); break;
      case 'startup-vibrant':
      case 'startup-orange': this.buildStartupVibrant(editor, job); break;
      case 'healthcare-clean':
      case 'healthcare-emerald':
      case 'healthcare-green': this.buildHealthcareEmerald(editor, job); break;
      case 'retail-sales':
      case 'retail-and-sales': this.buildRetailSales(editor, job); break;
      case 'remote-work':
      case 'remote-jobs': this.buildRemoteWork(editor, job); break;
      case 'ai-robotics':
      case 'ai-future-vision':
      case 'ai-technology': this.buildAIRobotics(editor, job); break;
      case 'marketing-creative':
      case 'marketing-social-media': this.buildMarketingCreative(editor, job); break;
      case 'premium-gradient': this.buildPremiumGradient(editor, job); break;
      case 'tech-neon': this.buildTechNeon(editor, job); break;
      case 'corporate-executive': this.buildCorporateExecutive(editor, job); break;
      case 'software-developer': this.buildSoftwareDeveloper(editor, job); break;
      case 'cyber-security': this.buildCyberSecurity(editor, job); break;
      case 'data-analyst': this.buildDataAnalyst(editor, job); break;
      case 'business-professional': this.buildBusinessProfessional(editor, job); break;
      case 'luxury-minimal': this.buildLuxuryMinimal(editor, job); break;
      case 'glassmorphism': this.buildGlassmorphism(editor, job); break;
      case 'creative-3d':
      case '3d-creative': this.build3DCreative(editor, job); break;
      case 'marketing-specialist': this.buildMarketingSpecialist(editor, job); break;
      case 'finance-executive': this.buildFinanceExecutive(editor, job); break;
      case 'hr-professional': this.buildHRProfessional(editor, job); break;
      case 'education-training': this.buildEducationTraining(editor, job); break;
      case 'hospitality-hotel': this.buildHospitalityHotel(editor, job); break;
      case 'customer-support': this.buildCustomerSupport(editor, job); break;
      case 'engineering-tech':
      case 'engineering': this.buildEngineeringTech(editor, job); break;
      case 'freshers-hiring': this.buildFreshersHiring(editor, job); break;
      case 'urgent-hiring': this.buildUrgentHiring(editor, job); break;
      default: this.buildCorporateExecutive(editor, job);
    }

    editor.saveHistory();
  },

  // Helper for formatted skills string
  formatSkills(skillsStr) {
    if (!skillsStr) return '✓  Key Skill 1\n\n✓  Key Skill 2\n\n✓  Key Skill 3';
    const arr = skillsStr.split(',').map(s => s.trim()).filter(Boolean);
    return arr.map(s => `✓  ${s}`).join('\n\n');
  },

  // Helper to place user logo or stylish initial badge
  addLogoBadge(canvas, job, left, top, size = 64, bgColor = '#2563eb', textColor = '#ffffff') {
    const initials = (job.companyName || 'HP')
      .split(' ')
      .map(w => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'HP';

    const box = new fabric.Rect({
      left: left,
      top: top,
      width: size,
      height: size,
      rx: Math.round(size * 0.24),
      ry: Math.round(size * 0.24),
      fill: bgColor,
      originX: 'center',
      originY: 'center',
      shadow: '0 6px 16px rgba(0,0,0,0.35)',
      tag: 'company-logo-bg'
    });
    const text = new fabric.IText(initials, {
      left: left,
      top: top,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: Math.round(size * 0.42),
      fontWeight: '800',
      fill: textColor,
      tag: 'company-logo-initials'
    });
    canvas.add(box, text);

    if (job.logoUrl) {
      fabric.Image.fromURL(job.logoUrl, (img) => {
        if (!img || !canvas) return;
        const scale = Math.min(size / img.width, size / img.height);
        img.set({
          left: left,
          top: top,
          originX: 'center',
          originY: 'center',
          scaleX: scale,
          scaleY: scale,
          tag: 'company-logo'
        });
        canvas.remove(box, text);
        canvas.add(img);
        canvas.renderAll();
      });
    }
  },

  // ========================================================
  // 1. CORPORATE BLUE TEMPLATE
  // ========================================================
  // ========================================================
  // CORPORATE BLUE TEMPLATE (Canva-Grade Executive Suite)
  // ========================================================
  buildCorporateBlue(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#070c1d';

    const officeBgUrl = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80';
    fabric.Image.fromURL(officeBgUrl, (img) => {
      if (!img || !canvas) return;
      const scale = Math.max(W / img.width, H / img.height);
      img.set({ scaleX: scale, scaleY: scale, originX: 'center', originY: 'center', left: W / 2, top: H / 2, opacity: 0.24, selectable: false, evented: false });
      canvas.setBackgroundImage(img, () => canvas.renderAll());
    }, { crossOrigin: 'anonymous' });

    const darkOverlay = new fabric.Rect({
      left: W / 2, top: H / 2, width: W, height: H, originX: 'center', originY: 'center',
      fill: 'rgba(7, 12, 29, 0.72)', selectable: false, evented: false, isSystemOverlay: true, tag: 'system-overlay'
    });
    const frame = new fabric.Rect({
      left: W / 2, top: H / 2, width: W - 56, height: H - 56, rx: 28, ry: 28,
      fill: 'transparent', stroke: 'rgba(59, 130, 246, 0.22)', strokeWidth: 1.5, originX: 'center', originY: 'center', selectable: false, evented: false
    });
    canvas.add(darkOverlay, frame);

    const headerCard = new fabric.Rect({
      left: W / 2, top: 105, width: W - 120, height: 106, rx: 22, ry: 22,
      fill: 'rgba(15, 23, 42, 0.78)', stroke: 'rgba(59, 130, 246, 0.35)', strokeWidth: 1.5, originX: 'center', originY: 'center', tag: 'header-bg'
    });
    canvas.add(headerCard);
    this.addLogoBadge(canvas, job, 128, 105, 68, '#2563eb', '#ffffff');

    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 186, top: 82, width: 470, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '800', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('EXCELLENCE IN INNOVATION • GLOBAL HIRING', { left: 186, top: 118, fontFamily: 'Outfit', fontSize: 13, fontWeight: '700', fill: '#93c5fd', letterSpacing: 1 }),
      new fabric.Rect({ left: W - 82, top: 105, width: 215, height: 42, rx: 21, ry: 21, fill: '#2563eb', originX: 'right', originY: 'center' }),
      new fabric.IText(job.headline || 'WE ARE HIRING!', { left: W - 189, top: 105, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#ffffff', tag: 'hiring-headline' })
    );

    const heroTop = isSq ? 182 : 202;
    canvas.add(
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 70, top: heroTop, width: W - 140, textAlign: 'center', fontFamily: 'Montserrat', fontSize: isSq ? 42 : 52, fontWeight: '900', fill: '#ffffff', lineHeight: 1.1, shadow: '0 8px 30px rgba(0,0,0,0.7)', tag: 'job-title' }),
      new fabric.Rect({ left: W / 2, top: heroTop + (isSq ? 116 : 136), width: W - 120, height: 50, rx: 16, ry: 16, fill: 'rgba(30, 58, 138, 0.35)', stroke: 'rgba(59, 130, 246, 0.4)', strokeWidth: 1.5, originX: 'center', originY: 'center' }),
      new fabric.Textbox(`💼 ${job.jobType} (${job.workMode})   |   📍 ${job.jobLocation}   |   ⏳ ${job.experience}`, { left: 84, top: heroTop + (isSq ? 105 : 124), width: W - 168, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#93c5fd', tag: 'job-meta' })
    );

    const bodyTop = heroTop + (isSq ? 160 : 185);
    const fH = isSq ? 145 : (isSt ? 230 : 195);
    const bodyBot = H - fH - 35;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 60, top: bodyTop, width: 465, height: bodyH, rx: 22, ry: 22, fill: 'rgba(15, 23, 42, 0.85)', stroke: 'rgba(59, 130, 246, 0.3)', strokeWidth: 1.5 }),
      new fabric.IText('📌 ABOUT THE ROLE & MISSION', { left: 88, top: bodyTop + 26, fontFamily: 'Montserrat', fontSize: 16, fontWeight: '800', fill: '#38bdf8' }),
      new fabric.Textbox(job.jobDescription, { left: 88, top: bodyTop + 62, width: 410, fontFamily: 'Inter', fontSize: isSq ? 15 : 16.5, fill: '#e2e8f0', lineHeight: 1.48, tag: 'job-desc' }),
      new fabric.IText('🎯 KEY DELIVERABLES', { left: 88, top: bodyTop + Math.round(bodyH * 0.56), fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#93c5fd' }),
      new fabric.Textbox(job.responsibilities, { left: 88, top: bodyTop + Math.round(bodyH * 0.56) + 32, width: 410, fontFamily: 'Inter', fontSize: 14.5, fill: '#cbd5e1', lineHeight: 1.4 }),
      new fabric.Rect({ left: 555, top: bodyTop, width: 465, height: bodyH, rx: 22, ry: 22, fill: 'rgba(15, 23, 42, 0.85)', stroke: 'rgba(59, 130, 246, 0.3)', strokeWidth: 1.5 }),
      new fabric.IText('⚡ REQUIRED SKILLS & TECH', { left: 585, top: bodyTop + 26, fontFamily: 'Montserrat', fontSize: 16, fontWeight: '800', fill: '#38bdf8' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 585, top: bodyTop + 62, width: 405, fontFamily: 'Outfit', fontSize: 16, fontWeight: '600', fill: '#ffffff', lineHeight: 1.42, tag: 'skills-list' }),
      new fabric.Rect({ left: 585, top: bodyBot - 185, width: 405, height: 160, rx: 18, ry: 18, fill: 'rgba(16, 185, 129, 0.12)', stroke: 'rgba(52, 211, 153, 0.38)', strokeWidth: 1.5 }),
      new fabric.IText('ESTIMATED COMPENSATION', { left: 605, top: bodyBot - 168, fontFamily: 'Montserrat', fontSize: 12, fontWeight: '800', fill: '#6ee7b7', letterSpacing: 1.5 }),
      new fabric.Textbox(job.salaryRange, { left: 605, top: bodyBot - 144, width: 365, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#34d399', tag: 'salary-range' }),
      new fabric.IText(`🔥 ${job.vacancies}`, { left: 605, top: bodyBot - 76, fontFamily: 'Outfit', fontSize: 14.5, fontWeight: '800', fill: '#fde047', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 60, top: fTop, width: W - 120, height: fH - 42, rx: 24, ry: 24, fill: 'rgba(15, 23, 42, 0.92)', stroke: 'rgba(37, 99, 235, 0.55)', strokeWidth: 2 }),
      new fabric.Rect({ left: W - 88, top: fTop + (fH - 42) / 2, width: 205, height: 48, rx: 12, ry: 12, fill: '#2563eb', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 190, top: fTop + (fH - 42) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#ffffff' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 92, top: fTop + (fH - 42) / 2 - 22, width: W - 360, fontFamily: 'Outfit', fontSize: 20, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 92, top: fTop + (fH - 42) / 2 + 12, fontFamily: 'Outfit', fontSize: 17, fontWeight: '700', fill: '#38bdf8', tag: 'contact-phone' })
    );
  },
  // ========================================================
  // 2. MODERN DARK TEMPLATE
  // ========================================================
  // ========================================================
  // MODERN DARK TEMPLATE (Canva-Grade Tech Terminal)
  // ========================================================
  buildModernDark(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#06070a';
    const techBgUrl = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80';
    fabric.Image.fromURL(techBgUrl, (img) => {
      if (!img || !canvas) return;
      const scale = Math.max(W / img.width, H / img.height);
      img.set({ scaleX: scale, scaleY: scale, originX: 'center', originY: 'center', left: W / 2, top: H / 2, opacity: 0.22, selectable: false, evented: false });
      canvas.setBackgroundImage(img, () => canvas.renderAll());
    }, { crossOrigin: 'anonymous' });

    const darkOverlay = new fabric.Rect({
      left: W / 2, top: H / 2, width: W, height: H, originX: 'center', originY: 'center',
      fill: 'rgba(6, 7, 10, 0.75)', selectable: false, evented: false, isSystemOverlay: true, tag: 'system-overlay'
    });
    canvas.add(darkOverlay, new fabric.Rect({ left: W / 2, top: 32, width: W - 120, height: 4, fill: '#06b6d4', originX: 'center', originY: 'center' }));

    canvas.add(new fabric.Rect({ left: 60, top: 52, width: W - 120, height: 106, rx: 18, ry: 18, fill: 'rgba(13, 20, 36, 0.85)', stroke: 'rgba(6, 182, 212, 0.4)', strokeWidth: 1.5, tag: 'header-bg' }));
    this.addLogoBadge(canvas, job, 128, 105, 66, '#0891b2', '#ffffff');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 184, top: 82, width: 470, fontFamily: 'Space Grotesk', fontSize: 25, fontWeight: '800', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('SYS://CAREER_PROTOCOL.V2', { left: 184, top: 118, fontFamily: 'Courier New', fontSize: 13, fontWeight: '700', fill: '#38bdf8' }),
      new fabric.Rect({ left: W - 82, top: 105, width: 210, height: 42, rx: 10, ry: 10, fill: 'rgba(6,182,212,0.15)', stroke: '#06b6d4', strokeWidth: 1.5, originX: 'right', originY: 'center' }),
      new fabric.IText(job.headline || '⚡ ACTIVE OPENING', { left: W - 187, top: 105, originX: 'center', originY: 'center', fontFamily: 'Space Grotesk', fontSize: 13.5, fontWeight: '800', fill: '#22d3ee', tag: 'hiring-headline' })
    );

    const heroTop = isSq ? 182 : 202;
    canvas.add(
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 70, top: heroTop, width: W - 140, textAlign: 'center', fontFamily: 'Montserrat', fontSize: isSq ? 42 : 52, fontWeight: '900', fill: '#ffffff', lineHeight: 1.1, tag: 'job-title' }),
      new fabric.Rect({ left: W / 2, top: heroTop + (isSq ? 116 : 136), width: W - 120, height: 50, rx: 14, ry: 14, fill: 'rgba(6,182,212,0.1)', stroke: 'rgba(6,182,212,0.35)', strokeWidth: 1.5, originX: 'center', originY: 'center' }),
      new fabric.Textbox(`📍 ${job.jobLocation}   |   💼 ${job.jobType} (${job.workMode})   |   ⏳ ${job.experience}`, { left: 84, top: heroTop + (isSq ? 105 : 124), width: W - 168, textAlign: 'center', fontFamily: 'Space Grotesk', fontSize: 16, fontWeight: '700', fill: '#67e8f9', tag: 'job-meta' })
    );

    const bodyTop = heroTop + (isSq ? 160 : 185);
    const fH = isSq ? 140 : (isSt ? 220 : 190);
    const bodyBot = H - fH - 35;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 60, top: bodyTop, width: 465, height: bodyH, rx: 18, ry: 18, fill: 'rgba(10,15,29,0.88)', stroke: 'rgba(6,182,212,0.25)', strokeWidth: 1.5 }),
      new fabric.IText('// 01. MISSION & ROLE', { left: 88, top: bodyTop + 26, fontFamily: 'Courier New', fontSize: 15, fontWeight: '800', fill: '#06b6d4' }),
      new fabric.Textbox(job.jobDescription, { left: 88, top: bodyTop + 62, width: 410, fontFamily: 'Inter', fontSize: isSq ? 15 : 16.5, fill: '#cbd5e1', lineHeight: 1.48, tag: 'job-desc' }),
      new fabric.Rect({ left: 555, top: bodyTop, width: 465, height: bodyH, rx: 18, ry: 18, fill: 'rgba(10,15,29,0.88)', stroke: 'rgba(6,182,212,0.25)', strokeWidth: 1.5 }),
      new fabric.IText('// 02. TECH STACK & PACKAGE', { left: 585, top: bodyTop + 26, fontFamily: 'Courier New', fontSize: 15, fontWeight: '800', fill: '#06b6d4' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 585, top: bodyTop + 62, width: 405, fontFamily: 'Space Grotesk', fontSize: 16, fontWeight: '600', fill: '#ffffff', lineHeight: 1.42, tag: 'skills-list' }),
      new fabric.Rect({ left: 585, top: bodyBot - 185, width: 405, height: 160, rx: 14, ry: 14, fill: 'rgba(16,185,129,0.1)', stroke: 'rgba(52,211,153,0.4)', strokeWidth: 1.5 }),
      new fabric.IText('COMPENSATION BAND', { left: 605, top: bodyBot - 168, fontFamily: 'Space Grotesk', fontSize: 12, fontWeight: '800', fill: '#34d399', letterSpacing: 1.5 }),
      new fabric.Textbox(job.salaryRange, { left: 605, top: bodyBot - 144, width: 365, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#34d399', tag: 'salary-range' }),
      new fabric.IText(`⚡ ${job.vacancies}`, { left: 605, top: bodyBot - 76, fontFamily: 'Space Grotesk', fontSize: 14.5, fontWeight: '800', fill: '#fde047', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 60, top: fTop, width: W - 120, height: fH - 40, rx: 20, ry: 20, fill: 'rgba(10,15,29,0.95)', stroke: 'rgba(6,182,212,0.6)', strokeWidth: 2 }),
      new fabric.Rect({ left: W - 88, top: fTop + (fH - 40) / 2, width: 200, height: 48, rx: 10, ry: 10, fill: '#0891b2', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 188, top: fTop + (fH - 40) / 2, originX: 'center', originY: 'center', fontFamily: 'Space Grotesk', fontSize: 15, fontWeight: '800', fill: '#ffffff' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 92, top: fTop + (fH - 40) / 2 - 22, width: W - 360, fontFamily: 'Space Grotesk', fontSize: 19, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 92, top: fTop + (fH - 40) / 2 + 12, fontFamily: 'Space Grotesk', fontSize: 16, fontWeight: '700', fill: '#22d3ee', tag: 'contact-phone' })
    );
  },
  // ========================================================
  // CREATIVE PURPLE TEMPLATE (Diagonal Studio Cards)
  // ========================================================
  buildCreativePurple(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#1b0b38';
    canvas.add(
      new fabric.Circle({ left: 100, top: 140, radius: 220, fill: 'rgba(168, 85, 247, 0.25)', originX: 'center', originY: 'center', selectable: false }),
      new fabric.Circle({ left: W - 90, top: H - 200, radius: 240, fill: 'rgba(236, 72, 153, 0.22)', originX: 'center', originY: 'center', selectable: false })
    );

    const hdrH = isSq ? 115 : 135;
    canvas.add(new fabric.Rect({ left: 52, top: 42, width: W - 104, height: hdrH, rx: 28, ry: 28, fill: '#2d1261', stroke: '#a855f7', strokeWidth: 2 }));
    this.addLogoBadge(canvas, job, 114, 42 + hdrH / 2, 66, '#ec4899', '#ffffff');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 170, top: 42 + hdrH / 2 - 22, width: 470, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('CREATIVE STUDIO & DIGITAL GROWTH', { left: 170, top: 42 + hdrH / 2 + 12, fontFamily: 'Outfit', fontSize: 13, fontWeight: '700', fill: '#f0abfc' }),
      new fabric.Rect({ left: W - 76, top: 42 + hdrH / 2, width: 210, height: 42, rx: 21, ry: 21, fill: '#ec4899', originX: 'right', originY: 'center' }),
      new fabric.IText(job.headline || 'WE ARE HIRING!', { left: W - 181, top: 42 + hdrH / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '900', fill: '#ffffff', tag: 'hiring-headline' })
    );

    const heroTop = 42 + hdrH + (isSq ? 22 : 34);
    canvas.add(new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: 60, top: heroTop, width: W - 120, textAlign: 'center', fontFamily: 'Montserrat', fontSize: isSq ? 42 : 50, fontWeight: '900', fill: '#ffffff', lineHeight: 1.12, shadow: '0 6px 24px rgba(236,72,153,0.45)', tag: 'job-title'
    }));

    const metaTop = heroTop + (isSq ? 105 : 128);
    canvas.add(
      new fabric.Rect({ left: 60, top: metaTop, width: W - 120, height: 50, rx: 25, ry: 25, fill: 'rgba(168,85,247,0.18)', stroke: 'rgba(240,171,252,0.4)', strokeWidth: 1.5 }),
      new fabric.Textbox(`💼 ${job.jobType} (${job.workMode})  •  📍 ${job.jobLocation}  •  ⏳ ${job.experience}`, { left: 84, top: metaTop + 14, width: W - 168, textAlign: 'center', fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '700', fill: '#f5d0fe', tag: 'job-meta' })
    );

    const bodyTop = metaTop + 72;
    const fH = isSq ? 130 : (isSt ? 185 : 155);
    const bodyBot = H - fH - 30;
    const descH = Math.round((bodyBot - bodyTop) * 0.44);

    canvas.add(
      new fabric.Rect({ left: 55, top: bodyTop, width: W - 110, height: descH, rx: 24, ry: 24, fill: 'rgba(45,18,97,0.75)', stroke: 'rgba(168,85,247,0.35)', strokeWidth: 1.5 }),
      new fabric.IText('✨ THE CREATIVE BRIEF', { left: 84, top: bodyTop + 22, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#f472b6' }),
      new fabric.Textbox(job.jobDescription, { left: 84, top: bodyTop + 56, width: W - 168, fontFamily: 'Inter', fontSize: isSq ? 15 : 16.5, fill: '#f3e8ff', lineHeight: 1.48, tag: 'job-desc' })
    );

    const lowTop = bodyTop + descH + 22;
    const halfW = (W - 134) / 2;
    const lowH = bodyBot - lowTop;
    canvas.add(
      new fabric.Rect({ left: 55, top: lowTop, width: halfW, height: lowH, rx: 22, ry: 22, fill: 'rgba(45,18,97,0.75)', stroke: 'rgba(168,85,247,0.35)', strokeWidth: 1.5 }),
      new fabric.IText('⚡ YOUR CRAFT', { left: 82, top: lowTop + 22, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#c084fc' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 82, top: lowTop + 56, width: halfW - 54, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.35, tag: 'skills-list' }),
      new fabric.Rect({ left: 55 + halfW + 24, top: lowTop, width: halfW, height: lowH, rx: 22, ry: 22, fill: 'rgba(236,72,153,0.16)', stroke: '#ec4899', strokeWidth: 2 }),
      new fabric.IText('💰 REWARDS & SLOTS', { left: 82 + halfW + 24, top: lowTop + 22, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#f9a8d4' }),
      new fabric.Textbox(job.salaryRange, { left: 82 + halfW + 24, top: lowTop + 62, width: halfW - 54, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#ffffff', tag: 'salary-range' }),
      new fabric.IText(`🔥 ${job.vacancies}`, { left: 82 + halfW + 24, top: lowTop + 142, fontFamily: 'Outfit', fontSize: 16, fontWeight: '800', fill: '#fde047', tag: 'num-vacancies' }),
      new fabric.Textbox(job.benefits, { left: 82 + halfW + 24, top: lowTop + 178, width: halfW - 54, fontFamily: 'Inter', fontSize: 14, fill: '#f5d0fe', lineHeight: 1.35 })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 30, rx: 24, ry: 24, fill: '#7c3aed' }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 30) / 2, width: 205, height: 48, rx: 24, ry: 24, fill: '#ec4899', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 184, top: fTop + (fH - 30) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#ffffff' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 84, top: fTop + (fH - 30) / 2 - 22, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 84, top: fTop + (fH - 30) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#f5d0fe', tag: 'contact-phone' })
    );
  },
  // ========================================================
  // MINIMAL WHITE TEMPLATE (Swiss Grid Editorial)
  // ========================================================
  buildMinimalWhite(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#ffffff';
    canvas.add(new fabric.Rect({ left: 48, top: 44, width: W - 96, height: 6, fill: '#0f172a', selectable: false }));

    this.addLogoBadge(canvas, job, 86, 102, 56, '#0f172a', '#ffffff');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 132, top: 82, width: 520, fontFamily: 'Montserrat', fontSize: 22, fontWeight: '800', fill: '#0f172a', letterSpacing: 2, tag: 'company-name' }),
      new fabric.IText('— NOW HIRING —', { left: W - 48, top: 102, originX: 'right', originY: 'center', fontFamily: 'Courier New', fontSize: 15, fontWeight: '700', fill: '#475569', tag: 'hiring-headline' })
    );

    const titleTop = isSq ? 162 : 184;
    canvas.add(
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 48, top: titleTop, width: W - 96, fontFamily: 'Montserrat', fontSize: isSq ? 46 : 54, fontWeight: '900', fill: '#0f172a', lineHeight: 1.08, tag: 'job-title' }),
      new fabric.Line([48, titleTop + (isSq ? 115 : 132), W - 48, titleTop + (isSq ? 115 : 132)], { stroke: '#e2e8f0', strokeWidth: 2 }),
      new fabric.Textbox(`LOCATION: ${job.jobLocation}   |   TYPE: ${job.jobType} (${job.workMode})   |   EXP: ${job.experience}`, { left: 48, top: titleTop + (isSq ? 132 : 152), width: W - 96, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '700', fill: '#334155', tag: 'job-meta' }),
      new fabric.Line([48, titleTop + (isSq ? 172 : 196), W - 48, titleTop + (isSq ? 172 : 196)], { stroke: '#0f172a', strokeWidth: 2 })
    );

    const bodyTop = titleTop + (isSq ? 196 : 226);
    const fH = isSq ? 130 : (isSt ? 180 : 150);
    const bodyBot = H - fH - 35;
    const colW = (W - 140) / 2;

    canvas.add(
      new fabric.IText('01 / DESCRIPTION', { left: 48, top: bodyTop, fontFamily: 'Courier New', fontSize: 14, fontWeight: '700', fill: '#64748b' }),
      new fabric.Textbox(job.jobDescription, { left: 48, top: bodyTop + 34, width: colW, fontFamily: 'Inter', fontSize: isSq ? 15 : 16.5, fill: '#1e293b', lineHeight: 1.55, tag: 'job-desc' }),
      new fabric.Line([W / 2, bodyTop, W / 2, bodyBot], { stroke: '#e2e8f0', strokeWidth: 1.5 }),
      new fabric.IText('02 / REQUIREMENTS & SALARY', { left: W / 2 + 24, top: bodyTop, fontFamily: 'Courier New', fontSize: 14, fontWeight: '700', fill: '#64748b' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: W / 2 + 24, top: bodyTop + 34, width: colW, fontFamily: 'Inter', fontSize: 15.5, fontWeight: '600', fill: '#0f172a', lineHeight: 1.4, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: W / 2 + 24, top: bodyBot - 95, width: colW, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#0f172a', tag: 'salary-range' }),
      new fabric.IText(`● ${job.vacancies}`, { left: W / 2 + 24, top: bodyBot - 35, fontFamily: 'Outfit', fontSize: 15, fontWeight: '700', fill: '#2563eb', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 48, top: fTop, width: W - 96, height: fH - 30, fill: '#0f172a' }),
      new fabric.Rect({ left: W - 76, top: fTop + (fH - 30) / 2, width: 190, height: 48, fill: '#ffffff', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 171, top: fTop + (fH - 30) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '900', fill: '#0f172a' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 78, top: fTop + (fH - 30) / 2 - 20, width: W - 320, fontFamily: 'Outfit', fontSize: 18, fontWeight: '700', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 78, top: fTop + (fH - 30) / 2 + 12, fontFamily: 'Outfit', fontSize: 15, fill: '#94a3b8', tag: 'contact-phone' })
    );
  },
  // ========================================================
  // PREMIUM GRADIENT TEMPLATE
  // ========================================================
  buildPremiumGradient(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#16133b';
    canvas.add(new fabric.Rect({ left: 32, top: 32, width: W - 64, height: H - 64, rx: 28, ry: 28, fill: 'transparent', stroke: 'rgba(245,158,11,0.35)', strokeWidth: 2, selectable: false }));

    this.addLogoBadge(canvas, job, W / 2, 100, 68, '#d97706', '#ffffff');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 80, top: 152, width: W - 160, textAlign: 'center', fontFamily: 'Montserrat', fontSize: 24, fontWeight: '800', fill: '#fde68a', letterSpacing: 4, tag: 'company-name' }),
      new fabric.IText(job.headline || 'EXECUTIVE TALENT SEARCH', { left: W / 2, top: 194, originX: 'center', fontFamily: 'Outfit', fontSize: 14, fontWeight: '700', fill: '#fbbf24', letterSpacing: 3, tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 80, top: 230, width: W - 160, textAlign: 'center', fontFamily: 'Montserrat', fontSize: isSq ? 42 : 50, fontWeight: '900', fill: '#ffffff', lineHeight: 1.12, tag: 'job-title' }),
      new fabric.Textbox(`💼 ${job.jobType} (${job.workMode})  •  📍 ${job.jobLocation}  •  ⏳ ${job.experience}`, { left: 80, top: isSq ? 335 : 360, width: W - 160, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#93c5fd', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 385 : 420;
    const fH = isSq ? 130 : (isSt ? 185 : 155);
    const bodyBot = H - fH - 35;
    const halfW = (W - 140) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 58, top: bodyTop, width: halfW, height: bodyH, rx: 22, ry: 22, fill: 'rgba(49, 46, 129, 0.55)', stroke: 'rgba(245,158,11,0.3)', strokeWidth: 1.5 }),
      new fabric.IText('ROLE OVERVIEW', { left: 84, top: bodyTop + 26, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#fbbf24' }),
      new fabric.Textbox(job.jobDescription, { left: 84, top: bodyTop + 62, width: halfW - 52, fontFamily: 'Inter', fontSize: isSq ? 15 : 16.5, fill: '#e0e7ff', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 58 + halfW + 24, top: bodyTop, width: halfW, height: bodyH, rx: 22, ry: 22, fill: 'rgba(49, 46, 129, 0.55)', stroke: 'rgba(245,158,11,0.3)', strokeWidth: 1.5 }),
      new fabric.IText('QUALIFICATIONS & PACKAGE', { left: 84 + halfW + 24, top: bodyTop + 26, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#fbbf24' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 84 + halfW + 24, top: bodyTop + 62, width: halfW - 52, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 84 + halfW + 24, top: bodyBot - 110, width: halfW - 52, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#34d399', tag: 'salary-range' }),
      new fabric.IText(`✨ ${job.vacancies}`, { left: 84 + halfW + 24, top: bodyBot - 45, fontFamily: 'Outfit', fontSize: 15, fontWeight: '800', fill: '#fde68a', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 58, top: fTop, width: W - 116, height: fH - 35, rx: 20, ry: 20, fill: '#d97706' }),
      new fabric.Rect({ left: W - 84, top: fTop + (fH - 35) / 2, width: 200, height: 46, rx: 12, ry: 12, fill: '#16133b', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 184, top: fTop + (fH - 35) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#fde68a' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 86, top: fTop + (fH - 35) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 86, top: fTop + (fH - 35) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#fef3c7', tag: 'contact-phone' })
    );
  },
  // ========================================================
  // STARTUP VIBRANT TEMPLATE (Orange Bold Rocketship Layout)
  // ========================================================
  buildStartupVibrant(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#160b07';

    // Top-Right Sunset Coral Accent Circle
    canvas.add(new fabric.Circle({
      left: W - 60,
      top: 60,
      radius: 210,
      fill: 'rgba(234, 88, 12, 0.22)',
      originX: 'center',
      originY: 'center',
      selectable: false
    }));

    // Top Floating Startup Pill
    const topPill = new fabric.Rect({
      left: 55,
      top: 44,
      width: W - 110,
      height: 86,
      rx: 43,
      ry: 43,
      fill: '#24120b',
      stroke: 'rgba(249, 115, 22, 0.5)',
      strokeWidth: 2
    });
    canvas.add(topPill);
    this.addLogoBadge(canvas, job, 102, 87, 56, '#f97316', '#ffffff');

    const compTxt = new fabric.IText(job.companyName.toUpperCase(), {
      left: 148,
      top: 72,
      fontFamily: 'Montserrat',
      fontSize: 23,
      fontWeight: '900',
      fill: '#ffffff',
      tag: 'company-name'
    });
    const tagTxt = new fabric.IText('🚀 FAST-GROWTH STARTUP • HIGH IMPACT', {
      left: 148,
      top: 100,
      fontFamily: 'Outfit',
      fontSize: 12.5,
      fontWeight: '700',
      fill: '#fdba74'
    });
    const rocketBadge = new fabric.Rect({
      left: W - 75,
      top: 87,
      width: 210,
      height: 44,
      rx: 22,
      ry: 22,
      fill: '#f97316',
      originX: 'right',
      originY: 'center'
    });
    const rocketTxt = new fabric.IText(job.headline || 'JOIN OUR ROCKETSHIP!', {
      left: W - 180,
      top: 87,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 13,
      fontWeight: '900',
      fill: '#ffffff',
      tag: 'hiring-headline'
    });
    canvas.add(compTxt, tagTxt, rocketBadge, rocketTxt);

    // Bold Solid Orange Hero Splash Card for Job Title
    const splashTop = isSq ? 150 : 168;
    const splashH = isSq ? 175 : 205;
    const splash = new fabric.Rect({
      left: 55,
      top: splashTop,
      width: W - 110,
      height: splashH,
      rx: 28,
      ry: 28,
      fill: '#ea580c',
      shadow: '0 16px 40px rgba(234, 88, 12, 0.45)'
    });
    const roleTxt = new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: 88,
      top: splashTop + 26,
      width: W - 176,
      fontFamily: 'Montserrat',
      fontSize: isSq ? 42 : 50,
      fontWeight: '900',
      fill: '#ffffff',
      lineHeight: 1.1,
      tag: 'job-title'
    });
    const metaTxt = new fabric.IText(`📍 ${job.jobLocation}   •   💼 ${job.jobType}   •   ⏳ ${job.experience}`, {
      left: 88,
      top: splashTop + splashH - 38,
      fontFamily: 'Outfit',
      fontSize: 16,
      fontWeight: '700',
      fill: '#ffedd5',
      tag: 'job-meta'
    });
    canvas.add(splash, roleTxt, metaTxt);

    // Body Staggered Startup Grid
    const bodyTop = splashTop + splashH + 24;
    const footerH = isSq ? 130 : (isSt ? 180 : 150);
    const bodyBot = H - footerH - 30;
    const bodyH = bodyBot - bodyTop;
    const descH = Math.round(bodyH * 0.43);

    const missionCard = new fabric.Rect({
      left: 55,
      top: bodyTop,
      width: W - 110,
      height: descH,
      rx: 22,
      ry: 22,
      fill: '#23130c',
      stroke: 'rgba(249, 115, 22, 0.35)',
      strokeWidth: 1.5
    });
    const mHdr = new fabric.IText('🔥 WHY THIS ROLE MATTERS', { left: 84, top: bodyTop + 22, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#fb923c' });
    const descTxt = new fabric.Textbox(job.jobDescription, {
      left: 84,
      top: bodyTop + 56,
      width: W - 168,
      fontFamily: 'Inter',
      fontSize: isSq ? 15 : 16.5,
      fill: '#ffedd5',
      lineHeight: 1.48,
      tag: 'job-desc'
    });
    canvas.add(missionCard, mHdr, descTxt);

    const lowTop = bodyTop + descH + 22;
    const lowH = bodyBot - lowTop;
    const halfW = (W - 134) / 2;

    const skCard = new fabric.Rect({
      left: 55,
      top: lowTop,
      width: halfW,
      height: lowH,
      rx: 22,
      ry: 22,
      fill: '#23130c',
      stroke: 'rgba(251, 113, 133, 0.35)',
      strokeWidth: 1.5
    });
    const skHdr = new fabric.IText('⚡ YOUR SUPERPOWERS', { left: 82, top: lowTop + 22, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#fb7185' });
    const skillsTxt = new fabric.Textbox(this.formatSkills(job.skills), {
      left: 82,
      top: lowTop + 56,
      width: halfW - 54,
      fontFamily: 'Outfit',
      fontSize: 15.5,
      fontWeight: '700',
      fill: '#ffffff',
      lineHeight: 1.35,
      tag: 'skills-list'
    });

    const eqCard = new fabric.Rect({
      left: 55 + halfW + 24,
      top: lowTop,
      width: halfW,
      height: lowH,
      rx: 22,
      ry: 22,
      fill: 'rgba(249, 115, 22, 0.14)',
      stroke: '#f97316',
      strokeWidth: 2
    });
    const eqHdr = new fabric.IText('💎 SALARY & EQUITY', { left: 82 + halfW + 24, top: lowTop + 22, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#fdba74' });
    const salTxt = new fabric.Textbox(job.salaryRange, {
      left: 82 + halfW + 24,
      top: lowTop + 62,
      width: halfW - 54,
      fontFamily: 'Montserrat',
      fontSize: 26,
      fontWeight: '900',
      fill: '#fde047',
      tag: 'salary-range'
    });
    const vacTxt = new fabric.IText(`🚀 ${job.vacancies}`, { left: 82 + halfW + 24, top: lowTop + 140, fontFamily: 'Outfit', fontSize: 17, fontWeight: '800', fill: '#fb7185', tag: 'num-vacancies' });
    const perksTxt = new fabric.Textbox(job.benefits || 'Meaningful equity, fast career trajectory, flexible hours & offsite retreats.', {
      left: 82 + halfW + 24,
      top: lowTop + 178,
      width: halfW - 54,
      fontFamily: 'Inter',
      fontSize: 14,
      fill: '#fed7aa',
      lineHeight: 1.35
    });
    canvas.add(skCard, skHdr, skillsTxt, eqCard, eqHdr, salTxt, vacTxt, perksTxt);

    // Bottom High-Energy Apply Banner
    const fTop = H - footerH;
    const footer = new fabric.Rect({
      left: 55,
      top: fTop,
      width: W - 110,
      height: footerH - 30,
      rx: 24,
      ry: 24,
      fill: '#e11d48'
    });
    const applyBtn = new fabric.Rect({
      left: W - 82,
      top: fTop + (footerH - 30) / 2,
      width: 210,
      height: 50,
      rx: 25,
      ry: 25,
      fill: '#fde047',
      originX: 'right',
      originY: 'center'
    });
    const applyTxt = new fabric.IText('APPLY NOW →', {
      left: W - 187,
      top: fTop + (footerH - 30) / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '900',
      fill: '#160b07'
    });
    const emailTxt = new fabric.IText(`✉  ${job.email}`, { left: 86, top: fTop + (footerH - 30) / 2 - 18, fontFamily: 'Outfit', fontSize: 19, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' });
    const phoneTxt = new fabric.IText(`📞 ${job.phone}`, { left: 86, top: fTop + (footerH - 30) / 2 + 12, fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#ffe4e6', tag: 'contact-phone' });
    canvas.add(footer, applyBtn, applyTxt, emailTxt, phoneTxt);
  },
  // ========================================================
  // HEALTHCARE EMERALD TEMPLATE (Clean Medical & Clinical Trust)
  // ========================================================
  buildHealthcareEmerald(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#ecfdf5';

    // Top Medical Emerald Hero Banner
    const hdrH = isSq ? 155 : 185;
    const headerBg = new fabric.Rect({
      left: 0,
      top: 0,
      width: W,
      height: hdrH,
      fill: '#064e3b',
      selectable: false
    });
    canvas.add(headerBg);

    // Crisp White Medical Cross Symbol
    const crossX = 95;
    const crossY = hdrH / 2;
    canvas.add(
      new fabric.Rect({ left: crossX, top: crossY, width: 16, height: 48, rx: 4, ry: 4, fill: '#10b981', originX: 'center', originY: 'center' }),
      new fabric.Rect({ left: crossX, top: crossY, width: 48, height: 16, rx: 4, ry: 4, fill: '#10b981', originX: 'center', originY: 'center' })
    );

    const compTxt = new fabric.IText(job.companyName.toUpperCase(), {
      left: 145,
      top: crossY - 22,
      fontFamily: 'Montserrat',
      fontSize: 26,
      fontWeight: '800',
      fill: '#ffffff',
      tag: 'company-name'
    });
    const medSub = new fabric.IText('MEDICAL EXCELLENCE & COMPASSIONATE CARE', {
      left: 145,
      top: crossY + 12,
      fontFamily: 'Outfit',
      fontSize: 13.5,
      fontWeight: '700',
      fill: '#6ee7b7',
      letterSpacing: 1.5
    });
    const hirePill = new fabric.Rect({
      left: W - 55,
      top: crossY,
      width: 215,
      height: 44,
      rx: 22,
      ry: 22,
      fill: '#10b981',
      originX: 'right',
      originY: 'center'
    });
    const hireTxt = new fabric.IText(job.headline || 'WE ARE HIRING', {
      left: W - 162,
      top: crossY,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 14,
      fontWeight: '800',
      fill: '#ffffff',
      tag: 'hiring-headline'
    });
    canvas.add(compTxt, medSub, hirePill, hireTxt);

    // Prominent Role Card (Elevated White Card overlapping slightly)
    const roleTop = hdrH + (isSq ? 20 : 28);
    const roleTxt = new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: 55,
      top: roleTop,
      width: W - 110,
      textAlign: 'center',
      fontFamily: 'Montserrat',
      fontSize: isSq ? 42 : 48,
      fontWeight: '900',
      fill: '#064e3b',
      lineHeight: 1.12,
      tag: 'job-title'
    });
    const metaPill = new fabric.Rect({
      left: 55,
      top: roleTop + (isSq ? 105 : 122),
      width: W - 110,
      height: 50,
      rx: 14,
      ry: 14,
      fill: '#d1fae5',
      stroke: '#34d399',
      strokeWidth: 1.5
    });
    const metaTxt = new fabric.IText(`📍 ${job.jobLocation}   |   🩺 ${job.jobType}   |   ⏳ ${job.experience}`, {
      left: W / 2,
      top: roleTop + (isSq ? 130 : 147),
      originX: 'center',
      originY: 'center',
      fontFamily: 'Outfit',
      fontSize: 16.5,
      fontWeight: '700',
      fill: '#065f46',
      tag: 'job-meta'
    });
    canvas.add(roleTxt, metaPill, metaTxt);

    // Body Clinical Cards
    const bodyTop = roleTop + (isSq ? 172 : 196);
    const footerH = isSq ? 135 : (isSt ? 185 : 155);
    const bodyBot = H - footerH - 30;
    const bodyH = bodyBot - bodyTop;
    const colW = (W - 135) / 2;

    // Left White Card: Patient Mission & Role
    const lCard = new fabric.Rect({
      left: 55,
      top: bodyTop,
      width: colW,
      height: bodyH,
      rx: 20,
      ry: 20,
      fill: '#ffffff',
      stroke: '#a7f3d0',
      strokeWidth: 2,
      shadow: '0 10px 30px rgba(6, 78, 59, 0.08)'
    });
    const lTitle = new fabric.IText('CLINICAL ROLE & IMPACT', { left: 82, top: bodyTop + 26, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#059669' });
    const descTxt = new fabric.Textbox(job.jobDescription, {
      left: 82,
      top: bodyTop + 62,
      width: colW - 54,
      fontFamily: 'Inter',
      fontSize: isSq ? 15 : 16.5,
      fill: '#1e293b',
      lineHeight: 1.5,
      tag: 'job-desc'
    });
    const perksCard = new fabric.Rect({
      left: 82,
      top: bodyBot - 150,
      width: colW - 54,
      height: 120,
      rx: 14,
      ry: 14,
      fill: '#ecfdf5',
      stroke: '#6ee7b7',
      strokeWidth: 1
    });
    const perksHdr = new fabric.IText('HEALTHCARE BENEFITS', { left: 100, top: bodyBot - 134, fontFamily: 'Montserrat', fontSize: 12, fontWeight: '800', fill: '#059669' });
    const perksTxt = new fabric.Textbox(job.benefits || 'Medical & Dental, CE Stipend, Relocation Bonus, Wellness Days', {
      left: 100,
      top: bodyBot - 108,
      width: colW - 90,
      fontFamily: 'Inter',
      fontSize: 14,
      fill: '#065f46',
      lineHeight: 1.35
    });
    canvas.add(lCard, lTitle, descTxt, perksCard, perksHdr, perksTxt);

    // Right White Card: Credentials + Salary Highlight
    const rx = 55 + colW + 25;
    const rCard = new fabric.Rect({
      left: rx,
      top: bodyTop,
      width: colW,
      height: bodyH,
      rx: 20,
      ry: 20,
      fill: '#ffffff',
      stroke: '#a7f3d0',
      strokeWidth: 2,
      shadow: '0 10px 30px rgba(6, 78, 59, 0.08)'
    });
    const rTitle = new fabric.IText('CREDENTIALS & SKILLS', { left: rx + 26, top: bodyTop + 26, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#059669' });
    const skillsTxt = new fabric.Textbox(this.formatSkills(job.skills), {
      left: rx + 26,
      top: bodyTop + 62,
      width: colW - 52,
      fontFamily: 'Outfit',
      fontSize: 15.5,
      fontWeight: '600',
      fill: '#064e3b',
      lineHeight: 1.38,
      tag: 'skills-list'
    });
    const salCard = new fabric.Rect({
      left: rx + 26,
      top: bodyBot - 150,
      width: colW - 52,
      height: 120,
      rx: 14,
      ry: 14,
      fill: '#064e3b'
    });
    const salLbl = new fabric.IText('COMPENSATION & OPENINGS', { left: rx + 44, top: bodyBot - 134, fontFamily: 'Montserrat', fontSize: 11.5, fontWeight: '700', fill: '#6ee7b7' });
    const salTxt = new fabric.Textbox(job.salaryRange, {
      left: rx + 44,
      top: bodyBot - 108,
      width: colW - 88,
      fontFamily: 'Montserrat',
      fontSize: 22,
      fontWeight: '900',
      fill: '#ffffff',
      tag: 'salary-range'
    });
    const vacTxt = new fabric.IText(`🏥 ${job.vacancies}`, { left: rx + 44, top: bodyBot - 56, fontFamily: 'Outfit', fontSize: 14.5, fontWeight: '700', fill: '#34d399', tag: 'num-vacancies' });
    canvas.add(rCard, rTitle, skillsTxt, salCard, salLbl, salTxt, vacTxt);

    // Bottom Medical Emerald Apply Banner
    const fTop = H - footerH;
    const footer = new fabric.Rect({
      left: 55,
      top: fTop,
      width: W - 110,
      height: footerH - 30,
      rx: 20,
      ry: 20,
      fill: '#064e3b'
    });
    const applyBtn = new fabric.Rect({
      left: W - 82,
      top: fTop + (footerH - 30) / 2,
      width: 210,
      height: 50,
      rx: 25,
      ry: 25,
      fill: '#10b981',
      originX: 'right',
      originY: 'center'
    });
    const applyTxt = new fabric.IText('APPLY NOW →', {
      left: W - 187,
      top: fTop + (footerH - 30) / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '900',
      fill: '#ffffff'
    });
    const emailTxt = new fabric.IText(`✉  ${job.email}`, { left: 86, top: fTop + (footerH - 30) / 2 - 18, fontFamily: 'Outfit', fontSize: 19, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' });
    const phoneTxt = new fabric.IText(`📞 ${job.phone}`, { left: 86, top: fTop + (footerH - 30) / 2 + 12, fontFamily: 'Outfit', fontSize: 16, fontWeight: '600', fill: '#a7f3d0', tag: 'contact-phone' });
    canvas.add(footer, applyBtn, applyTxt, emailTxt, phoneTxt);
  },
  // ========================================================
  // FINANCE GOLD / PREMIUM GOLD TEMPLATE
  // ========================================================
  buildFinanceGold(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#050c1e';
    canvas.add(
      new fabric.Line([52, 42, W - 52, 42], { stroke: '#d97706', strokeWidth: 2, selectable: false }),
      new fabric.Line([52, 49, W - 52, 49], { stroke: '#fbbf24', strokeWidth: 1, selectable: false })
    );

    this.addLogoBadge(canvas, job, W / 2, 102, 66, '#b45309', '#fef3c7');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 80, top: 155, width: W - 160, textAlign: 'center', fontFamily: 'Montserrat', fontSize: 24, fontWeight: '800', fill: '#fef3c7', letterSpacing: 4, tag: 'company-name' }),
      new fabric.IText(job.headline || 'GLOBAL WEALTH & CAPITAL MARKETS', { left: W / 2, top: 196, originX: 'center', fontFamily: 'Outfit', fontSize: 13.5, fontWeight: '700', fill: '#eab308', letterSpacing: 2.5, tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 80, top: 232, width: W - 160, textAlign: 'center', fontFamily: 'Playfair Display', fontSize: isSq ? 42 : 50, fontWeight: '700', fill: '#ffffff', lineHeight: 1.15, tag: 'job-title' }),
      new fabric.Textbox(`📍 ${job.jobLocation}   |   💼 ${job.jobType} (${job.workMode})   |   ⏳ ${job.experience}`, { left: 80, top: isSq ? 342 : 368, width: W - 160, textAlign: 'center', fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#fde68a', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 392 : 422;
    const fH = isSq ? 130 : (isSt ? 185 : 155);
    const bodyBot = H - fH - 34;
    const halfW = (W - 134) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 55, top: bodyTop, width: halfW, height: bodyH, rx: 16, ry: 16, fill: 'rgba(30,41,59,0.55)', stroke: 'rgba(234,179,8,0.4)', strokeWidth: 1.5 }),
      new fabric.IText('MANDATE & BRIEF', { left: 82, top: bodyTop + 26, fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#eab308' }),
      new fabric.Textbox(job.jobDescription, { left: 82, top: bodyTop + 60, width: halfW - 54, fontFamily: 'Inter', fontSize: isSq ? 15 : 16.5, fill: '#e2e8f0', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 55 + halfW + 24, top: bodyTop, width: halfW, height: bodyH, rx: 16, ry: 16, fill: 'rgba(30,41,59,0.55)', stroke: 'rgba(234,179,8,0.4)', strokeWidth: 1.5 }),
      new fabric.IText('CREDENTIALS & COMPENSATION', { left: 82 + halfW + 24, top: bodyTop + 26, fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#eab308' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 82 + halfW + 24, top: bodyTop + 60, width: halfW - 54, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 82 + halfW + 24, top: bodyBot - 110, width: halfW - 54, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '900', fill: '#fbbf24', tag: 'salary-range' }),
      new fabric.IText(`🏛 ${job.vacancies}`, { left: 82 + halfW + 24, top: bodyBot - 45, fontFamily: 'Outfit', fontSize: 15, fontWeight: '700', fill: '#fef3c7', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 34, rx: 16, ry: 16, fill: '#0f172a', stroke: '#eab308', strokeWidth: 2 }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 34) / 2, width: 200, height: 46, rx: 8, ry: 8, fill: '#eab308', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 182, top: fTop + (fH - 34) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '900', fill: '#050c1e' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 82, top: fTop + (fH - 34) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 82, top: fTop + (fH - 34) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#fde68a', tag: 'contact-phone' })
    );
  },
  // ========================================================
  // TECH NEON TEMPLATE
  // ========================================================
  buildTechNeon(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#030712';
    canvas.add(new fabric.Rect({ left: 40, top: 40, width: W - 80, height: H - 80, fill: 'transparent', stroke: '#22c55e', strokeWidth: 2, selectable: false }));

    this.addLogoBadge(canvas, job, 108, 102, 58, '#16a34a', '#ffffff');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 160, top: 82, width: 500, fontFamily: 'Courier New', fontSize: 24, fontWeight: '800', fill: '#22c55e', tag: 'company-name' }),
      new fabric.IText(job.headline || 'SYSTEM_HIRE://OPEN', { left: W - 64, top: 102, originX: 'right', originY: 'center', fontFamily: 'Courier New', fontSize: 15, fontWeight: '800', fill: '#4ade80', tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 68, top: 165, width: W - 136, fontFamily: 'Montserrat', fontSize: isSq ? 42 : 50, fontWeight: '900', fill: '#ffffff', lineHeight: 1.1, tag: 'job-title' }),
      new fabric.Textbox(`> LOC: ${job.jobLocation} | MODE: ${job.workMode} | EXP: ${job.experience}`, { left: 68, top: isSq ? 275 : 300, width: W - 136, fontFamily: 'Courier New', fontSize: 15, fontWeight: '700', fill: '#86efac', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 328 : 360;
    const fH = isSq ? 128 : (isSt ? 180 : 150);
    const bodyBot = H - fH - 40;
    const halfW = (W - 156) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 68, top: bodyTop, width: halfW, height: bodyH, fill: '#052e16', stroke: '#22c55e', strokeWidth: 1.5 }),
      new fabric.IText('// MISSION.MD', { left: 92, top: bodyTop + 22, fontFamily: 'Courier New', fontSize: 14, fontWeight: '800', fill: '#4ade80' }),
      new fabric.Textbox(job.jobDescription, { left: 92, top: bodyTop + 56, width: halfW - 48, fontFamily: 'Inter', fontSize: 15.5, fill: '#dcfce7', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 68 + halfW + 20, top: bodyTop, width: halfW, height: bodyH, fill: '#052e16', stroke: '#22c55e', strokeWidth: 1.5 }),
      new fabric.IText('// STACK & COMP', { left: 92 + halfW + 20, top: bodyTop + 22, fontFamily: 'Courier New', fontSize: 14, fontWeight: '800', fill: '#4ade80' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 92 + halfW + 20, top: bodyTop + 56, width: halfW - 48, fontFamily: 'Courier New', fontSize: 15, fontWeight: '700', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 92 + halfW + 20, top: bodyBot - 105, width: halfW - 48, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '900', fill: '#4ade80', tag: 'salary-range' }),
      new fabric.IText(`[${job.vacancies}]`, { left: 92 + halfW + 20, top: bodyBot - 45, fontFamily: 'Courier New', fontSize: 15, fontWeight: '800', fill: '#fde047', tag: 'num-vacancies' })
    );

    const fTop = H - fH - 12;
    canvas.add(
      new fabric.Rect({ left: 68, top: fTop, width: W - 136, height: fH - 42, fill: '#16a34a' }),
      new fabric.IText('APPLY NOW >_', { left: W - 92, top: fTop + (fH - 42) / 2, originX: 'right', originY: 'center', fontFamily: 'Courier New', fontSize: 18, fontWeight: '900', fill: '#030712' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 92, top: fTop + (fH - 42) / 2 - 18, width: W - 360, fontFamily: 'Courier New', fontSize: 17, fontWeight: '800', fill: '#030712', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 92, top: fTop + (fH - 42) / 2 + 12, fontFamily: 'Courier New', fontSize: 15, fontWeight: '700', fill: '#052e16', tag: 'contact-phone' })
    );
  },
  // ========================================================
  // AI ROBOTICS / AI FUTURE VISION TEMPLATE
  // ========================================================
  buildAIRobotics(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#070617';
    canvas.add(new fabric.Circle({ left: W / 2, top: 260, radius: 220, fill: 'transparent', stroke: 'rgba(6,182,212,0.18)', strokeWidth: 2, originX: 'center', originY: 'center', selectable: false }));

    const hdrBg = new fabric.Rect({ left: 55, top: 45, width: W - 110, height: 110, rx: 22, ry: 22, fill: 'rgba(76, 29, 149, 0.45)', stroke: '#06b6d4', strokeWidth: 1.5 });
    canvas.add(hdrBg);
    this.addLogoBadge(canvas, job, 120, 100, 66, '#8b5cf6', '#ffffff');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 176, top: 76, width: 460, fontFamily: 'Space Grotesk', fontSize: 24, fontWeight: '800', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('🧠 NEXT-GEN ARTIFICIAL INTELLIGENCE LABS', { left: 176, top: 110, fontFamily: 'Courier New', fontSize: 13, fontWeight: '700', fill: '#22d3ee' }),
      new fabric.IText(job.headline || 'WE ARE HIRING', { left: W - 82, top: 100, originX: 'right', originY: 'center', fontFamily: 'Space Grotesk', fontSize: 15, fontWeight: '800', fill: '#c084fc', tag: 'hiring-headline' })
    );

    const roleTop = 190;
    canvas.add(
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 65, top: roleTop, width: W - 130, textAlign: 'center', fontFamily: 'Montserrat', fontSize: isSq ? 42 : 50, fontWeight: '900', fill: '#ffffff', lineHeight: 1.12, tag: 'job-title' }),
      new fabric.Textbox(`📍 ${job.jobLocation}   •   💼 ${job.jobType} (${job.workMode})   •   ⏳ ${job.experience}`, { left: 75, top: roleTop + (isSq ? 105 : 128), width: W - 150, textAlign: 'center', fontFamily: 'Space Grotesk', fontSize: 16, fontWeight: '700', fill: '#67e8f9', tag: 'job-meta' })
    );

    const bodyTop = roleTop + (isSq ? 152 : 185);
    const fH = isSq ? 130 : (isSt ? 185 : 155);
    const bodyBot = H - fH - 34;
    const halfW = (W - 134) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 55, top: bodyTop, width: halfW, height: bodyH, rx: 20, ry: 20, fill: 'rgba(15,12,41,0.8)', stroke: 'rgba(139,92,246,0.45)', strokeWidth: 1.5 }),
      new fabric.IText('NEURAL MISSION', { left: 82, top: bodyTop + 24, fontFamily: 'Space Grotesk', fontSize: 15, fontWeight: '800', fill: '#a78bfa' }),
      new fabric.Textbox(job.jobDescription, { left: 82, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Inter', fontSize: isSq ? 15 : 16.5, fill: '#e2e8f0', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 55 + halfW + 24, top: bodyTop, width: halfW, height: bodyH, rx: 20, ry: 20, fill: 'rgba(15,12,41,0.8)', stroke: 'rgba(6,182,212,0.45)', strokeWidth: 1.5 }),
      new fabric.IText('AI STACK & PACKAGE', { left: 82 + halfW + 24, top: bodyTop + 24, fontFamily: 'Space Grotesk', fontSize: 15, fontWeight: '800', fill: '#22d3ee' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 82 + halfW + 24, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 82 + halfW + 24, top: bodyBot - 108, width: halfW - 54, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#34d399', tag: 'salary-range' }),
      new fabric.IText(`🤖 ${job.vacancies}`, { left: 82 + halfW + 24, top: bodyBot - 45, fontFamily: 'Space Grotesk', fontSize: 15, fontWeight: '800', fill: '#c084fc', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 34, rx: 20, ry: 20, fill: '#4c1d95', stroke: '#06b6d4', strokeWidth: 1.5 }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 34) / 2, width: 200, height: 48, rx: 14, ry: 14, fill: '#06b6d4', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 182, top: fTop + (fH - 34) / 2, originX: 'center', originY: 'center', fontFamily: 'Space Grotesk', fontSize: 15, fontWeight: '900', fill: '#070617' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 84, top: fTop + (fH - 34) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 84, top: fTop + (fH - 34) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#a5f3fc', tag: 'contact-phone' })
    );
  },
  // ========================================================
  // MARKETING CREATIVE TEMPLATE
  // ========================================================
  buildMarketingCreative(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#4a0d2b';
    canvas.add(new fabric.Rect({ left: 52, top: 44, width: W - 104, height: 105, rx: 24, ry: 24, fill: '#831843', stroke: '#f472b6', strokeWidth: 2 }));
    this.addLogoBadge(canvas, job, 112, 96, 60, '#f59e0b', '#4a0d2b');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 162, top: 76, width: 470, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '900', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText(job.headline || 'CREATIVE & SOCIAL', { left: W - 78, top: 96, originX: 'right', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#fde047', tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 60, top: 180, width: W - 120, textAlign: 'center', fontFamily: 'Montserrat', fontSize: isSq ? 42 : 50, fontWeight: '900', fill: '#ffffff', lineHeight: 1.12, tag: 'job-title' }),
      new fabric.Textbox(`📍 ${job.jobLocation}   •   💼 ${job.jobType} (${job.workMode})   •   ⏳ ${job.experience}`, { left: 75, top: isSq ? 290 : 315, width: W - 150, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#fbcfe8', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 345 : 378;
    const fH = isSq ? 130 : (isSt ? 185 : 155);
    const bodyBot = H - fH - 34;
    const halfW = (W - 134) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 55, top: bodyTop, width: halfW, height: bodyH, rx: 22, ry: 22, fill: '#6b123e', stroke: '#fb7185', strokeWidth: 1.5 }),
      new fabric.IText('CAMPAIGN SCOPE', { left: 82, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#fde047' }),
      new fabric.Textbox(job.jobDescription, { left: 82, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Inter', fontSize: isSq ? 15 : 16.5, fill: '#fce7f3', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 55 + halfW + 24, top: bodyTop, width: halfW, height: bodyH, rx: 22, ry: 22, fill: '#6b123e', stroke: '#f59e0b', strokeWidth: 1.5 }),
      new fabric.IText('SKILLS & REWARDS', { left: 82 + halfW + 24, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#f472b6' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 82 + halfW + 24, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 82 + halfW + 24, top: bodyBot - 108, width: halfW - 54, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#fde047', tag: 'salary-range' }),
      new fabric.IText(`📣 ${job.vacancies}`, { left: 82 + halfW + 24, top: bodyBot - 45, fontFamily: 'Outfit', fontSize: 15, fontWeight: '800', fill: '#ffffff', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 34, rx: 22, ry: 22, fill: '#db2777' }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 34) / 2, width: 200, height: 48, rx: 24, ry: 24, fill: '#fde047', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 182, top: fTop + (fH - 34) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#4a0d2b' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 84, top: fTop + (fH - 34) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 84, top: fTop + (fH - 34) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#fce7f3', tag: 'contact-phone' })
    );
  },
  // ========================================================
  // CORPORATE EXECUTIVE TEMPLATE (Left Pillar + Gold Executive)
  // ========================================================
  buildCorporateExecutive(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#091124';

    // Top-right decorative geometric gold-outlined diamond
    const deco = new fabric.Rect({
      left: W - 40,
      top: 40,
      width: 240,
      height: 240,
      angle: 45,
      fill: 'rgba(30, 58, 138, 0.25)',
      stroke: 'rgba(251, 191, 36, 0.25)',
      strokeWidth: 2,
      originX: 'center',
      originY: 'center',
      selectable: false
    });
    canvas.add(deco);

    // Executive Top Header Arch Banner
    const topH = isSq ? 150 : (isSt ? 210 : 175);
    const headerBg = new fabric.Rect({
      left: 0,
      top: 0,
      width: W,
      height: topH,
      fill: '#0f2354',
      selectable: false
    });
    const goldRule = new fabric.Line([0, topH, W, topH], {
      stroke: '#f59e0b',
      strokeWidth: 3,
      selectable: false
    });
    canvas.add(headerBg, goldRule);

    this.addLogoBadge(canvas, job, 105, topH / 2, 72, '#1d4ed8', '#fef3c7');

    const compTxt = new fabric.IText(job.companyName.toUpperCase(), {
      left: 165,
      top: topH / 2 - 22,
      fontFamily: 'Montserrat',
      fontSize: 26,
      fontWeight: '800',
      fill: '#ffffff',
      letterSpacing: 3,
      tag: 'company-name'
    });
    const execSub = new fabric.IText('EXECUTIVE LEADERSHIP & STRATEGIC HIRING', {
      left: 165,
      top: topH / 2 + 14,
      fontFamily: 'Outfit',
      fontSize: 13,
      fontWeight: '700',
      fill: '#fbbf24',
      letterSpacing: 2
    });
    const badgeBox = new fabric.Rect({
      left: W - 60,
      top: topH / 2,
      width: 220,
      height: 44,
      rx: 8,
      ry: 8,
      fill: 'rgba(245, 158, 11, 0.14)',
      stroke: '#f59e0b',
      strokeWidth: 1.5,
      originX: 'right',
      originY: 'center'
    });
    const badgeTxt = new fabric.IText(job.headline || 'WE ARE HIRING', {
      left: W - 170,
      top: topH / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 14,
      fontWeight: '800',
      fill: '#fde68a',
      letterSpacing: 1.5,
      tag: 'hiring-headline'
    });
    canvas.add(compTxt, execSub, badgeBox, badgeTxt);

    // Body geometry
    const bodyTop = topH + (isSq ? 24 : 36);
    const footerH = isSq ? 145 : (isSt ? 210 : 170);
    const bodyBottom = H - footerH - 28;
    const bodyH = bodyBottom - bodyTop;

    // LEFT VERTICAL PILLAR (Key Metrics & Compensation)
    const pillarW = 340;
    const pillar = new fabric.Rect({
      left: 55,
      top: bodyTop,
      width: pillarW,
      height: bodyH,
      rx: 20,
      ry: 20,
      fill: '#102048',
      stroke: 'rgba(56, 189, 248, 0.3)',
      strokeWidth: 1.5,
      shadow: '0 12px 30px rgba(0,0,0,0.4)'
    });
    canvas.add(pillar);

    // Compensation Card inside Pillar
    const salLabel = new fabric.IText('COMPENSATION', {
      left: 82,
      top: bodyTop + 32,
      fontFamily: 'Montserrat',
      fontSize: 13,
      fontWeight: '800',
      fill: '#fbbf24',
      letterSpacing: 2
    });
    const salTxt = new fabric.Textbox(job.salaryRange, {
      left: 82,
      top: bodyTop + 60,
      width: pillarW - 54,
      fontFamily: 'Montserrat',
      fontSize: 25,
      fontWeight: '900',
      fill: '#34d399',
      lineHeight: 1.2,
      tag: 'salary-range'
    });
    const pDiv1 = new fabric.Line([82, bodyTop + 145, 55 + pillarW - 27, bodyTop + 145], {
      stroke: 'rgba(255,255,255,0.12)',
      strokeWidth: 1
    });
    const metaLabel = new fabric.IText('POSITION DETAILS', {
      left: 82,
      top: bodyTop + 168,
      fontFamily: 'Montserrat',
      fontSize: 13,
      fontWeight: '800',
      fill: '#38bdf8',
      letterSpacing: 2
    });
    const metaTxt = new fabric.Textbox(`💼 ${job.jobType}\n\n📍 ${job.jobLocation}\n\n⏳ ${job.experience}`, {
      left: 82,
      top: bodyTop + 200,
      width: pillarW - 54,
      fontFamily: 'Outfit',
      fontSize: 16,
      fontWeight: '600',
      fill: '#e2e8f0',
      lineHeight: 1.35,
      tag: 'job-meta'
    });
    const vacBadge = new fabric.Rect({
      left: 82,
      top: bodyBottom - 95,
      width: pillarW - 54,
      height: 54,
      rx: 12,
      ry: 12,
      fill: 'rgba(245, 158, 11, 0.16)',
      stroke: '#f59e0b',
      strokeWidth: 1
    });
    const vacTxt = new fabric.IText(`🔥 ${job.vacancies}`, {
      left: 82 + (pillarW - 54) / 2,
      top: bodyBottom - 68,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 16,
      fontWeight: '800',
      fill: '#fde68a',
      tag: 'num-vacancies'
    });
    canvas.add(salLabel, salTxt, pDiv1, metaLabel, metaTxt, vacBadge, vacTxt);

    // RIGHT WIDE COLUMN (Prominent Job Title, Mission & Skills)
    const rightX = 55 + pillarW + 30;
    const rightW = W - rightX - 55;

    const roleTxt = new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: rightX,
      top: bodyTop + 4,
      width: rightW,
      fontFamily: 'Montserrat',
      fontSize: isSq ? 42 : 48,
      fontWeight: '900',
      fill: '#ffffff',
      lineHeight: 1.1,
      tag: 'job-title'
    });
    const titleAccent = new fabric.Rect({
      left: rightX,
      top: bodyTop + (isSq ? 105 : 122),
      width: 110,
      height: 5,
      rx: 2,
      ry: 2,
      fill: '#38bdf8'
    });
    const descCard = new fabric.Rect({
      left: rightX,
      top: bodyTop + (isSq ? 125 : 148),
      width: rightW,
      height: isSq ? 185 : (isSt ? 340 : 250),
      rx: 18,
      ry: 18,
      fill: 'rgba(255, 255, 255, 0.04)',
      stroke: 'rgba(255, 255, 255, 0.1)',
      strokeWidth: 1
    });
    const descTitle = new fabric.IText('EXECUTIVE MANDATE', {
      left: rightX + 24,
      top: bodyTop + (isSq ? 142 : 168),
      fontFamily: 'Montserrat',
      fontSize: 14,
      fontWeight: '800',
      fill: '#38bdf8',
      letterSpacing: 1.5
    });
    const descTxt = new fabric.Textbox(job.jobDescription, {
      left: rightX + 24,
      top: bodyTop + (isSq ? 172 : 202),
      width: rightW - 48,
      fontFamily: 'Inter',
      fontSize: isSq ? 15 : 16.5,
      fill: '#cbd5e1',
      lineHeight: 1.45,
      tag: 'job-desc'
    });

    const skillsTop = bodyTop + (isSq ? 328 : (isSt ? 520 : 422));
    const skillsCard = new fabric.Rect({
      left: rightX,
      top: skillsTop,
      width: rightW,
      height: bodyBottom - skillsTop,
      rx: 18,
      ry: 18,
      fill: 'rgba(30, 58, 138, 0.28)',
      stroke: 'rgba(59, 130, 246, 0.35)',
      strokeWidth: 1.5
    });
    const skillsTitle = new fabric.IText('KEY COMPETENCIES & SKILLS', {
      left: rightX + 24,
      top: skillsTop + 22,
      fontFamily: 'Montserrat',
      fontSize: 14,
      fontWeight: '800',
      fill: '#93c5fd',
      letterSpacing: 1.5
    });
    const skillsTxt = new fabric.Textbox(this.formatSkills(job.skills), {
      left: rightX + 24,
      top: skillsTop + 55,
      width: rightW - 48,
      fontFamily: 'Outfit',
      fontSize: 15.5,
      fontWeight: '600',
      fill: '#ffffff',
      lineHeight: 1.35,
      tag: 'skills-list'
    });
    canvas.add(roleTxt, titleAccent, descCard, descTitle, descTxt, skillsCard, skillsTitle, skillsTxt);

    // Bottom Anchored Executive Apply Ribbon
    const footerTop = H - footerH;
    const footerBg = new fabric.Rect({
      left: 55,
      top: footerTop,
      width: W - 110,
      height: footerH - 35,
      rx: 20,
      ry: 20,
      fill: '#1e3a8a',
      stroke: '#f59e0b',
      strokeWidth: 1.5
    });
    const applyPill = new fabric.Rect({
      left: W - 85,
      top: footerTop + (footerH - 35) / 2,
      width: 210,
      height: 50,
      rx: 12,
      ry: 12,
      fill: '#f59e0b',
      originX: 'right',
      originY: 'center'
    });
    const applyTxt = new fabric.IText('APPLY NOW →', {
      left: W - 190,
      top: footerTop + (footerH - 35) / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 16,
      fontWeight: '900',
      fill: '#091124'
    });
    const emailTxt = new fabric.IText(`✉  ${job.email}`, {
      left: 88,
      top: footerTop + (footerH - 35) / 2 - 18,
      fontFamily: 'Outfit',
      fontSize: 19,
      fontWeight: '800',
      fill: '#ffffff',
      tag: 'contact-email'
    });
    const phoneTxt = new fabric.IText(`📞 ${job.phone}`, {
      left: 88,
      top: footerTop + (footerH - 35) / 2 + 12,
      fontFamily: 'Outfit',
      fontSize: 17,
      fontWeight: '600',
      fill: '#93c5fd',
      tag: 'contact-phone'
    });
    canvas.add(footerBg, applyPill, applyTxt, emailTxt, phoneTxt);
  },
  // ========================================================
  // SOFTWARE DEVELOPER TEMPLATE (Dark IDE Code Editor Layout)
  // ========================================================
  buildSoftwareDeveloper(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#080b10';

    // IDE Outer Window Frame
    const winPad = 48;
    const winW = W - winPad * 2;
    const winH = H - winPad * 2;
    const ideWin = new fabric.Rect({
      left: winPad,
      top: winPad,
      width: winW,
      height: winH,
      rx: 20,
      ry: 20,
      fill: '#0d1117',
      stroke: '#30363d',
      strokeWidth: 2,
      shadow: '0 24px 60px rgba(0,0,0,0.7)'
    });
    // IDE Title Bar
    const titleBar = new fabric.Rect({
      left: winPad,
      top: winPad,
      width: winW,
      height: 56,
      rx: 20,
      ry: 20,
      fill: '#161b22'
    });
    const titleMask = new fabric.Rect({
      left: winPad,
      top: winPad + 36,
      width: winW,
      height: 20,
      fill: '#161b22'
    });
    const dotR = new fabric.Circle({ left: winPad + 28, top: winPad + 28, radius: 7, fill: '#ff5f56', originX: 'center', originY: 'center' });
    const dotY = new fabric.Circle({ left: winPad + 52, top: winPad + 28, radius: 7, fill: '#ffbd2e', originX: 'center', originY: 'center' });
    const dotG = new fabric.Circle({ left: winPad + 76, top: winPad + 28, radius: 7, fill: '#27c93f', originX: 'center', originY: 'center' });
    const tabPill = new fabric.Rect({
      left: winPad + 115,
      top: winPad + 12,
      width: 270,
      height: 44,
      rx: 10,
      ry: 10,
      fill: '#0d1117',
      stroke: '#30363d',
      strokeWidth: 1
    });
    const tabTxt = new fabric.IText('📄  hiring-opportunity.tsx', {
      left: winPad + 135,
      top: winPad + 26,
      fontFamily: 'Courier New',
      fontSize: 14,
      fontWeight: '700',
      fill: '#e6edf3'
    });
    const statusPill = new fabric.IText('● LIVE RECRUITMENT', {
      left: winPad + winW - 24,
      top: winPad + 28,
      originX: 'right',
      originY: 'center',
      fontFamily: 'Courier New',
      fontSize: 13,
      fontWeight: '700',
      fill: '#3fb950',
      tag: 'hiring-headline'
    });
    canvas.add(ideWin, titleBar, titleMask, dotR, dotY, dotG, tabPill, tabTxt, statusPill);

    // Line Numbers Gutter
    const gutter = new fabric.Rect({
      left: winPad + 2,
      top: winPad + 58,
      width: 58,
      height: winH - 170,
      fill: '#090d13'
    });
    const lineNums = new fabric.Textbox('01\n02\n03\n04\n05\n06\n07\n08\n09\n10\n11\n12\n13\n14\n15\n16', {
      left: winPad + 14,
      top: winPad + 82,
      width: 36,
      fontFamily: 'Courier New',
      fontSize: 14,
      fill: '#484f58',
      lineHeight: 2.35,
      textAlign: 'right'
    });
    canvas.add(gutter, lineNums);

    const codeX = winPad + 84;
    const codeW = winW - 116;

    // Logo + Company Header in Code Style
    this.addLogoBadge(canvas, job, codeX + 30, winPad + 108, 60, '#1f6feb', '#ffffff');

    const compConst = new fabric.IText(`const COMPANY = "${job.companyName.toUpperCase()}";`, {
      left: codeX + 78,
      top: winPad + 85,
      fontFamily: 'Courier New',
      fontSize: 20,
      fontWeight: '800',
      fill: '#79c0ff',
      tag: 'company-name'
    });
    const commentLine = new fabric.IText('// Engineering & Cloud Platform Careers', {
      left: codeX + 78,
      top: winPad + 116,
      fontFamily: 'Courier New',
      fontSize: 14,
      fill: '#8b949e'
    });
    canvas.add(compConst, commentLine);

    // Prominent Role Title
    const fnSig = new fabric.IText('export async function joinTeam() {', {
      left: codeX,
      top: winPad + 170,
      fontFamily: 'Courier New',
      fontSize: 16,
      fontWeight: '700',
      fill: '#ff7b72'
    });
    const roleTxt = new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: codeX,
      top: winPad + 204,
      width: codeW,
      fontFamily: 'Montserrat',
      fontSize: isSq ? 42 : 48,
      fontWeight: '900',
      fill: '#ffffff',
      lineHeight: 1.1,
      tag: 'job-title'
    });
    canvas.add(fnSig, roleTxt);

    // Metadata Console Strip
    const metaTop = winPad + (isSq ? 305 : 325);
    const metaBox = new fabric.Rect({
      left: codeX,
      top: metaTop,
      width: codeW,
      height: 50,
      rx: 10,
      ry: 10,
      fill: '#161b22',
      stroke: '#1f6feb',
      strokeWidth: 1
    });
    const metaTxt = new fabric.IText(`📍 ${job.jobLocation}   |   💼 ${job.jobType}   |   ⏳ ${job.experience}`, {
      left: codeX + 20,
      top: metaTop + 25,
      originY: 'center',
      fontFamily: 'Courier New',
      fontSize: 15,
      fontWeight: '700',
      fill: '#58a6ff',
      tag: 'job-meta'
    });
    canvas.add(metaBox, metaTxt);

    // Mission Block
    const midTop = metaTop + (isSq ? 68 : 76);
    const termTop = winPad + winH - (isSq ? 130 : (isSt ? 180 : 145));
    const availMid = termTop - midTop - 24;
    const descH = Math.round(availMid * 0.43);

    const descBox = new fabric.Rect({
      left: codeX,
      top: midTop,
      width: codeW,
      height: descH,
      rx: 12,
      ry: 12,
      fill: '#161b22',
      stroke: '#30363d',
      strokeWidth: 1
    });
    const descHeader = new fabric.IText('/* ROLE_SPECIFICATION */', {
      left: codeX + 22,
      top: midTop + 20,
      fontFamily: 'Courier New',
      fontSize: 14,
      fontWeight: '700',
      fill: '#a5d6ff'
    });
    const descTxt = new fabric.Textbox(job.jobDescription, {
      left: codeX + 22,
      top: midTop + 50,
      width: codeW - 44,
      fontFamily: 'Inter',
      fontSize: isSq ? 15 : 16.5,
      fill: '#c9d1d9',
      lineHeight: 1.45,
      tag: 'job-desc'
    });
    canvas.add(descBox, descHeader, descTxt);

    // Lower Split: Tech Stack (Left) + Package JSON (Right)
    const splitTop = midTop + descH + 20;
    const splitH = termTop - splitTop - 20;
    const halfW = (codeW - 20) / 2;

    const stackBox = new fabric.Rect({
      left: codeX,
      top: splitTop,
      width: halfW,
      height: splitH,
      rx: 12,
      ry: 12,
      fill: '#161b22',
      stroke: '#30363d',
      strokeWidth: 1
    });
    const stackLbl = new fabric.IText('const stack = [', {
      left: codeX + 20,
      top: splitTop + 20,
      fontFamily: 'Courier New',
      fontSize: 14,
      fontWeight: '800',
      fill: '#7ee787'
    });
    const skillsTxt = new fabric.Textbox(this.formatSkills(job.skills), {
      left: codeX + 20,
      top: splitTop + 52,
      width: halfW - 40,
      fontFamily: 'Courier New',
      fontSize: 15,
      fontWeight: '700',
      fill: '#e6edf3',
      lineHeight: 1.35,
      tag: 'skills-list'
    });

    const pkgBox = new fabric.Rect({
      left: codeX + halfW + 20,
      top: splitTop,
      width: halfW,
      height: splitH,
      rx: 12,
      ry: 12,
      fill: 'rgba(31, 111, 235, 0.12)',
      stroke: '#1f6feb',
      strokeWidth: 1.5
    });
    const pkgLbl = new fabric.IText('compensation.json', {
      left: codeX + halfW + 40,
      top: splitTop + 20,
      fontFamily: 'Courier New',
      fontSize: 14,
      fontWeight: '800',
      fill: '#58a6ff'
    });
    const salTxt = new fabric.Textbox(job.salaryRange, {
      left: codeX + halfW + 40,
      top: splitTop + 58,
      width: halfW - 40,
      fontFamily: 'Montserrat',
      fontSize: 25,
      fontWeight: '900',
      fill: '#3fb950',
      tag: 'salary-range'
    });
    const vacTxt = new fabric.IText(`> openings: "${job.vacancies}"`, {
      left: codeX + halfW + 40,
      top: splitTop + 130,
      fontFamily: 'Courier New',
      fontSize: 15,
      fontWeight: '700',
      fill: '#d29922',
      tag: 'num-vacancies'
    });
    const perksTxt = new fabric.Textbox(job.benefits || 'Remote-first, equity, hardware budget', {
      left: codeX + halfW + 40,
      top: splitTop + 168,
      width: halfW - 40,
      fontFamily: 'Inter',
      fontSize: 13.5,
      fill: '#8b949e',
      lineHeight: 1.35
    });
    canvas.add(stackBox, stackLbl, skillsTxt, pkgBox, pkgLbl, salTxt, vacTxt, perksTxt);

    // Terminal Footer (Apply Now)
    const termBg = new fabric.Rect({
      left: winPad + 2,
      top: termTop,
      width: winW - 4,
      height: winH - (termTop - winPad) - 2,
      rx: 16,
      ry: 16,
      fill: '#010409',
      stroke: '#30363d',
      strokeWidth: 1
    });
    const cmdTxt = new fabric.IText(`$ apply --to=${job.email}`, {
      left: winPad + 28,
      top: termTop + 34,
      fontFamily: 'Courier New',
      fontSize: 18,
      fontWeight: '800',
      fill: '#7ee787',
      tag: 'contact-email'
    });
    const phoneTxt = new fabric.IText(`📞 ${job.phone}`, {
      left: winPad + 28,
      top: termTop + 68,
      fontFamily: 'Courier New',
      fontSize: 15,
      fontWeight: '600',
      fill: '#8b949e',
      tag: 'contact-phone'
    });
    const applyBtn = new fabric.Rect({
      left: winPad + winW - 28,
      top: termTop + (winH - (termTop - winPad)) / 2,
      width: 210,
      height: 50,
      rx: 10,
      ry: 10,
      fill: '#1f6feb',
      originX: 'right',
      originY: 'center'
    });
    const applyTxt = new fabric.IText('APPLY NOW  >_', {
      left: winPad + winW - 133,
      top: termTop + (winH - (termTop - winPad)) / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Courier New',
      fontSize: 16,
      fontWeight: '800',
      fill: '#ffffff'
    });
    canvas.add(termBg, cmdTxt, phoneTxt, applyBtn, applyTxt);
  },
  // ========================================================
  // CYBER SECURITY TEMPLATE (Black & Crimson Tactical SecOps)
  // ========================================================
  buildCyberSecurity(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#050508';

    // Top & Bottom Crimson Alert Bars
    const topStrip = new fabric.Rect({ left: 0, top: 0, width: W, height: 14, fill: '#dc2626', selectable: false });
    const botStrip = new fabric.Rect({ left: 0, top: H - 14, width: W, height: 14, fill: '#dc2626', selectable: false });
    canvas.add(topStrip, botStrip);

    // Tactical Radar Reticle Geometry in Top Right
    const rCenterX = W - 160;
    const rCenterY = 175;
    [130, 90, 50].forEach((r, idx) => {
      canvas.add(new fabric.Circle({
        left: rCenterX,
        top: rCenterY,
        radius: r,
        fill: 'transparent',
        stroke: idx === 0 ? 'rgba(220, 38, 38, 0.25)' : 'rgba(239, 68, 68, 0.4)',
        strokeWidth: 1.5,
        strokeDashArray: idx === 1 ? [8, 6] : null,
        originX: 'center',
        originY: 'center',
        selectable: false
      }));
    });
    canvas.add(
      new fabric.Line([rCenterX - 145, rCenterY, rCenterX + 145, rCenterY], { stroke: 'rgba(220,38,38,0.2)', strokeWidth: 1, selectable: false }),
      new fabric.Line([rCenterX, rCenterY - 145, rCenterX, rCenterY + 145], { stroke: 'rgba(220,38,38,0.2)', strokeWidth: 1, selectable: false })
    );

    // Header Clearance Block (Left-aligned)
    this.addLogoBadge(canvas, job, 95, 90, 68, '#dc2626', '#ffffff');

    const compTxt = new fabric.IText(job.companyName.toUpperCase(), {
      left: 150,
      top: 66,
      fontFamily: 'Montserrat',
      fontSize: 25,
      fontWeight: '900',
      fill: '#ffffff',
      letterSpacing: 3,
      tag: 'company-name'
    });
    const clearanceTag = new fabric.IText('[ SECOPS CLEARANCE: ACTIVE RECRUITMENT ]', {
      left: 150,
      top: 100,
      fontFamily: 'Courier New',
      fontSize: 13.5,
      fontWeight: '700',
      fill: '#ef4444',
      tag: 'hiring-headline'
    });
    canvas.add(compTxt, clearanceTag);

    // Sharp Angular Hero Role Banner
    const heroTop = isSq ? 155 : 185;
    const heroBar = new fabric.Rect({
      left: 55,
      top: heroTop,
      width: 8,
      height: isSq ? 105 : 120,
      fill: '#ef4444',
      shadow: '0 0 18px #ef4444'
    });
    const roleTxt = new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: 82,
      top: heroTop,
      width: W - 150,
      fontFamily: 'Montserrat',
      fontSize: isSq ? 44 : 52,
      fontWeight: '900',
      fill: '#ffffff',
      lineHeight: 1.08,
      tag: 'job-title'
    });
    canvas.add(heroBar, roleTxt);

    // 3 Tactical Telemetry Chips
    const chipTop = heroTop + (isSq ? 122 : 145);
    const chipW = (W - 140) / 3;
    const c1 = new fabric.Rect({ left: 55, top: chipTop, width: chipW, height: 68, fill: '#110a0d', stroke: 'rgba(239,68,68,0.45)', strokeWidth: 1.5 });
    const c1L = new fabric.IText('COMPENSATION', { left: 72, top: chipTop + 12, fontFamily: 'Courier New', fontSize: 11, fontWeight: '700', fill: '#ef4444' });
    const c1V = new fabric.Textbox(job.salaryRange, { left: 72, top: chipTop + 30, width: chipW - 24, fontFamily: 'Montserrat', fontSize: 16, fontWeight: '800', fill: '#ffffff', tag: 'salary-range' });

    const c2 = new fabric.Rect({ left: 55 + chipW + 15, top: chipTop, width: chipW, height: 68, fill: '#110a0d', stroke: 'rgba(255,255,255,0.18)', strokeWidth: 1 });
    const c2L = new fabric.IText('SECTOR & MODE', { left: 72 + chipW + 15, top: chipTop + 12, fontFamily: 'Courier New', fontSize: 11, fontWeight: '700', fill: '#94a3b8' });
    const c2V = new fabric.Textbox(`${job.jobLocation} • ${job.experience}`, { left: 72 + chipW + 15, top: chipTop + 30, width: chipW - 24, fontFamily: 'Outfit', fontSize: 14, fontWeight: '700', fill: '#e2e8f0', tag: 'job-meta' });

    const c3 = new fabric.Rect({ left: 55 + (chipW + 15) * 2, top: chipTop, width: chipW, height: 68, fill: '#110a0d', stroke: 'rgba(239,68,68,0.45)', strokeWidth: 1.5 });
    const c3L = new fabric.IText('ACTIVE SLOTS', { left: 72 + (chipW + 15) * 2, top: chipTop + 12, fontFamily: 'Courier New', fontSize: 11, fontWeight: '700', fill: '#ef4444' });
    const c3V = new fabric.IText(`🔴 ${job.vacancies}`, { left: 72 + (chipW + 15) * 2, top: chipTop + 32, fontFamily: 'Montserrat', fontSize: 16, fontWeight: '800', fill: '#fca5a5', tag: 'num-vacancies' });
    canvas.add(c1, c1L, c1V, c2, c2L, c2V, c3, c3L, c3V);

    // Body Tactical Grid (Mission Briefing + Threat Defense Skills)
    const bodyTop = chipTop + 88;
    const footerH = isSq ? 130 : (isSt ? 185 : 155);
    const bodyBottom = H - footerH - 35;
    const bodyH = bodyBottom - bodyTop;
    const descH = Math.round(bodyH * 0.46);

    const briefCard = new fabric.Rect({
      left: 55,
      top: bodyTop,
      width: W - 110,
      height: descH,
      fill: '#0c0c12',
      stroke: 'rgba(239, 68, 68, 0.35)',
      strokeWidth: 1.5
    });
    const briefStripe = new fabric.Rect({ left: 55, top: bodyTop, width: 6, height: descH, fill: '#ef4444' });
    const briefTitle = new fabric.IText('// 01. MISSION BRIEFING & RESPONSIBILITIES', {
      left: 82,
      top: bodyTop + 20,
      fontFamily: 'Courier New',
      fontSize: 14,
      fontWeight: '800',
      fill: '#ef4444'
    });
    const briefTxt = new fabric.Textbox(job.jobDescription, {
      left: 82,
      top: bodyTop + 52,
      width: W - 164,
      fontFamily: 'Inter',
      fontSize: isSq ? 15 : 16.5,
      fill: '#e2e8f0',
      lineHeight: 1.45,
      tag: 'job-desc'
    });
    canvas.add(briefCard, briefStripe, briefTitle, briefTxt);

    const skillTop = bodyTop + descH + 20;
    const skillH = bodyBottom - skillTop;
    const skillCard = new fabric.Rect({
      left: 55,
      top: skillTop,
      width: W - 110,
      height: skillH,
      fill: '#0c0c12',
      stroke: 'rgba(255, 255, 255, 0.16)',
      strokeWidth: 1.5
    });
    const skillStripe = new fabric.Rect({ left: 55, top: skillTop, width: 6, height: skillH, fill: '#ffffff' });
    const skillTitle = new fabric.IText('// 02. DEFENSE CAPABILITIES & REQUIRED SKILLS', {
      left: 82,
      top: skillTop + 20,
      fontFamily: 'Courier New',
      fontSize: 14,
      fontWeight: '800',
      fill: '#fca5a5'
    });
    const skillTxt = new fabric.Textbox(this.formatSkills(job.skills), {
      left: 82,
      top: skillTop + 54,
      width: W - 164,
      fontFamily: 'Courier New',
      fontSize: 15.5,
      fontWeight: '700',
      fill: '#ffffff',
      lineHeight: 1.35,
      tag: 'skills-list'
    });
    canvas.add(skillCard, skillStripe, skillTitle, skillTxt);

    // Bottom Encrypted Apply Protocol
    const fTop = H - footerH - 14;
    const footerBg = new fabric.Rect({
      left: 55,
      top: fTop,
      width: W - 110,
      height: footerH - 20,
      fill: '#18080b',
      stroke: '#dc2626',
      strokeWidth: 2
    });
    const applyBtn = new fabric.Rect({
      left: W - 82,
      top: fTop + (footerH - 20) / 2,
      width: 230,
      height: 50,
      fill: '#dc2626',
      originX: 'right',
      originY: 'center'
    });
    const applyBtnTxt = new fabric.IText('APPLY NOW  >>', {
      left: W - 197,
      top: fTop + (footerH - 20) / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 16,
      fontWeight: '900',
      fill: '#ffffff',
      letterSpacing: 1
    });
    const emailTxt = new fabric.IText(`✉  ${job.email}`, {
      left: 84,
      top: fTop + (footerH - 20) / 2 - 18,
      fontFamily: 'Courier New',
      fontSize: 18,
      fontWeight: '800',
      fill: '#ffffff',
      tag: 'contact-email'
    });
    const phoneTxt = new fabric.IText(`📞 ${job.phone}`, {
      left: 84,
      top: fTop + (footerH - 20) / 2 + 12,
      fontFamily: 'Courier New',
      fontSize: 16,
      fontWeight: '700',
      fill: '#fca5a5',
      tag: 'contact-phone'
    });
    canvas.add(footerBg, applyBtn, applyBtnTxt, emailTxt, phoneTxt);
  },
  // ========================================================
  // DATA ANALYST TEMPLATE (Metrics Dashboard & Chart Visuals)
  // ========================================================
  buildDataAnalyst(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#070d1d';

    // Top Analytics Header Strip
    const topBar = new fabric.Rect({
      left: 55,
      top: 45,
      width: W - 110,
      height: 88,
      rx: 18,
      ry: 18,
      fill: '#0f1933',
      stroke: 'rgba(56, 189, 248, 0.35)',
      strokeWidth: 1.5
    });
    canvas.add(topBar);
    this.addLogoBadge(canvas, job, 108, 89, 56, '#0284c7', '#ffffff');

    const compTxt = new fabric.IText(job.companyName.toUpperCase(), {
      left: 155,
      top: 66,
      fontFamily: 'Outfit',
      fontSize: 22,
      fontWeight: '800',
      fill: '#ffffff',
      tag: 'company-name'
    });
    const subTag = new fabric.IText('DATA INTELLIGENCE & ANALYTICS DIVISION', {
      left: 155,
      top: 96,
      fontFamily: 'Inter',
      fontSize: 12.5,
      fontWeight: '600',
      fill: '#38bdf8',
      letterSpacing: 1
    });
    const liveBadge = new fabric.Rect({
      left: W - 78,
      top: 89,
      width: 195,
      height: 38,
      rx: 19,
      ry: 19,
      fill: 'rgba(16, 185, 129, 0.16)',
      stroke: '#10b981',
      strokeWidth: 1.5,
      originX: 'right',
      originY: 'center'
    });
    const liveTxt = new fabric.IText(job.headline || 'WE ARE HIRING!', {
      left: W - 175,
      top: 89,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Outfit',
      fontSize: 13.5,
      fontWeight: '800',
      fill: '#34d399',
      tag: 'hiring-headline'
    });
    canvas.add(compTxt, subTag, liveBadge, liveTxt);

    // 3 KPI Dashboard Cards Row
    const kpiTop = 152;
    const kpiW = (W - 140) / 3;
    const kpi1 = new fabric.Rect({ left: 55, top: kpiTop, width: kpiW, height: 96, rx: 16, ry: 16, fill: '#0f1933', stroke: 'rgba(16,185,129,0.4)', strokeWidth: 1.5 });
    const kpi1L = new fabric.IText('ANNUAL SALARY', { left: 75, top: kpiTop + 16, fontFamily: 'Inter', fontSize: 11.5, fontWeight: '700', fill: '#6ee7b7' });
    const kpi1V = new fabric.Textbox(job.salaryRange, { left: 75, top: kpiTop + 40, width: kpiW - 36, fontFamily: 'Montserrat', fontSize: 18, fontWeight: '900', fill: '#34d399', tag: 'salary-range' });

    const kpi2 = new fabric.Rect({ left: 55 + kpiW + 15, top: kpiTop, width: kpiW, height: 96, rx: 16, ry: 16, fill: '#0f1933', stroke: 'rgba(56,189,248,0.35)', strokeWidth: 1.5 });
    const kpi2L = new fabric.IText('LOCATION & MODE', { left: 75 + kpiW + 15, top: kpiTop + 16, fontFamily: 'Inter', fontSize: 11.5, fontWeight: '700', fill: '#7dd3fc' });
    const kpi2V = new fabric.Textbox(`${job.jobLocation} • ${job.jobType}`, { left: 75 + kpiW + 15, top: kpiTop + 40, width: kpiW - 36, fontFamily: 'Outfit', fontSize: 15, fontWeight: '700', fill: '#ffffff', tag: 'job-meta' });

    const kpi3 = new fabric.Rect({ left: 55 + (kpiW + 15) * 2, top: kpiTop, width: kpiW, height: 96, rx: 16, ry: 16, fill: '#0f1933', stroke: 'rgba(129,140,248,0.4)', strokeWidth: 1.5 });
    const kpi3L = new fabric.IText('OPENINGS & EXP', { left: 75 + (kpiW + 15) * 2, top: kpiTop + 16, fontFamily: 'Inter', fontSize: 11.5, fontWeight: '700', fill: '#a5b4fc' });
    const kpi3V = new fabric.Textbox(`${job.vacancies} • ${job.experience}`, { left: 75 + (kpiW + 15) * 2, top: kpiTop + 40, width: kpiW - 36, fontFamily: 'Outfit', fontSize: 15, fontWeight: '800', fill: '#fbbf24', tag: 'num-vacancies' });
    canvas.add(kpi1, kpi1L, kpi1V, kpi2, kpi2L, kpi2V, kpi3, kpi3L, kpi3V);

    // Middle Row: Job Title + Overview (Left 610px) + Bar Chart Telemetry Widget (Right 335px)
    const midTop = 270;
    const footerH = isSq ? 130 : (isSt ? 180 : 150);
    const bodyBottom = H - footerH - 32;
    const heroH = isSq ? 305 : (isSt ? 500 : 390);

    const heroCard = new fabric.Rect({
      left: 55,
      top: midTop,
      width: 605,
      height: heroH,
      rx: 20,
      ry: 20,
      fill: '#0f1933',
      stroke: 'rgba(56, 189, 248, 0.25)',
      strokeWidth: 1.5
    });
    const roleTxt = new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: 82,
      top: midTop + 26,
      width: 550,
      fontFamily: 'Montserrat',
      fontSize: isSq ? 38 : 44,
      fontWeight: '900',
      fill: '#ffffff',
      lineHeight: 1.12,
      tag: 'job-title'
    });
    const descTxt = new fabric.Textbox(job.jobDescription, {
      left: 82,
      top: midTop + (isSq ? 135 : 165),
      width: 550,
      fontFamily: 'Inter',
      fontSize: isSq ? 14.5 : 16,
      fill: '#cbd5e1',
      lineHeight: 1.48,
      tag: 'job-desc'
    });
    canvas.add(heroCard, roleTxt, descTxt);

    // Simulated Data Visualization Widget Card
    const chartCard = new fabric.Rect({
      left: 680,
      top: midTop,
      width: W - 680 - 55,
      height: heroH,
      rx: 20,
      ry: 20,
      fill: '#0f1933',
      stroke: 'rgba(129, 140, 248, 0.35)',
      strokeWidth: 1.5
    });
    const chartTitle = new fabric.IText('GROWTH TRAJECTORY', {
      left: 705,
      top: midTop + 24,
      fontFamily: 'Montserrat',
      fontSize: 13,
      fontWeight: '800',
      fill: '#38bdf8',
      letterSpacing: 1.5
    });
    const chartStat = new fabric.IText('+34.8% YoY', {
      left: 705,
      top: midTop + 52,
      fontFamily: 'Montserrat',
      fontSize: 28,
      fontWeight: '900',
      fill: '#ffffff'
    });
    canvas.add(chartCard, chartTitle, chartStat);

    const barColors = ['#1e3a8a', '#0284c7', '#38bdf8', '#818cf8', '#34d399'];
    const barHeights = [75, 110, 145, 185, 225];
    const barBaseY = midTop + heroH - 40;
    barHeights.forEach((bh, i) => {
      const scaledH = isSq ? bh * 0.65 : bh;
      canvas.add(new fabric.Rect({
        left: 710 + i * 56,
        top: barBaseY - scaledH,
        width: 38,
        height: scaledH,
        rx: 8,
        ry: 8,
        fill: barColors[i]
      }));
    });

    // Wide Skills & Data Tools Panel
    const skillsTop = midTop + heroH + 20;
    const skillsH = bodyBottom - skillsTop;
    const skillsCard = new fabric.Rect({
      left: 55,
      top: skillsTop,
      width: W - 110,
      height: skillsH,
      rx: 20,
      ry: 20,
      fill: '#0f1933',
      stroke: 'rgba(56, 189, 248, 0.3)',
      strokeWidth: 1.5
    });
    const skillsHdr = new fabric.IText('ANALYTICAL STACK & REQUIRED SKILLS', {
      left: 82,
      top: skillsTop + 22,
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '800',
      fill: '#38bdf8',
      letterSpacing: 1.5
    });
    const skillsTxt = new fabric.Textbox(this.formatSkills(job.skills), {
      left: 82,
      top: skillsTop + 58,
      width: W - 164,
      fontFamily: 'Outfit',
      fontSize: 16,
      fontWeight: '600',
      fill: '#ffffff',
      lineHeight: 1.35,
      tag: 'skills-list'
    });
    canvas.add(skillsCard, skillsHdr, skillsTxt);

    // Bottom Apply Bar
    const fTop = H - footerH;
    const footer = new fabric.Rect({
      left: 55,
      top: fTop,
      width: W - 110,
      height: footerH - 30,
      rx: 18,
      ry: 18,
      fill: '#0284c7'
    });
    const applyBtn = new fabric.Rect({
      left: W - 82,
      top: fTop + (footerH - 30) / 2,
      width: 210,
      height: 50,
      rx: 12,
      ry: 12,
      fill: '#070d1d',
      originX: 'right',
      originY: 'center'
    });
    const applyTxt = new fabric.IText('APPLY NOW →', {
      left: W - 187,
      top: fTop + (footerH - 30) / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '800',
      fill: '#38bdf8'
    });
    const emailTxt = new fabric.IText(`✉  ${job.email}`, {
      left: 84,
      top: fTop + (footerH - 30) / 2 - 18,
      fontFamily: 'Outfit',
      fontSize: 19,
      fontWeight: '800',
      fill: '#ffffff',
      tag: 'contact-email'
    });
    const phoneTxt = new fabric.IText(`📞 ${job.phone}`, {
      left: 84,
      top: fTop + (footerH - 30) / 2 + 12,
      fontFamily: 'Outfit',
      fontSize: 16,
      fontWeight: '600',
      fill: '#e0f2fe',
      tag: 'contact-phone'
    });
    canvas.add(footer, applyBtn, applyTxt, emailTxt, phoneTxt);
  },
  // ========================================================
  // BUSINESS PROFESSIONAL TEMPLATE (Dark Sidebar + Editorial White)
  // ========================================================
  buildBusinessProfessional(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#f8fafc';

    // Left Dark Charcoal-Navy Architectural Sidebar
    const sideW = 330;
    const sidebar = new fabric.Rect({
      left: 0,
      top: 0,
      width: sideW,
      height: H,
      fill: '#0f172a',
      selectable: false
    });
    const accentEdge = new fabric.Rect({
      left: sideW,
      top: 0,
      width: 6,
      height: H,
      fill: '#2563eb',
      selectable: false
    });
    canvas.add(sidebar, accentEdge);

    // Sidebar Content: Logo, Company, Salary, Meta, Contact
    this.addLogoBadge(canvas, job, sideW / 2, 105, 82, '#2563eb', '#ffffff');

    const compTxt = new fabric.Textbox(job.companyName.toUpperCase(), {
      left: 32,
      top: 170,
      width: sideW - 64,
      textAlign: 'center',
      fontFamily: 'Montserrat',
      fontSize: 22,
      fontWeight: '800',
      fill: '#ffffff',
      tag: 'company-name'
    });

    const salBox = new fabric.Rect({
      left: 32,
      top: isSq ? 270 : 300,
      width: sideW - 64,
      height: 120,
      rx: 14,
      ry: 14,
      fill: 'rgba(37, 99, 235, 0.2)',
      stroke: 'rgba(96, 165, 250, 0.4)',
      strokeWidth: 1.5
    });
    const salLbl = new fabric.IText('SALARY PACKAGE', {
      left: 48,
      top: (isSq ? 270 : 300) + 18,
      fontFamily: 'Montserrat',
      fontSize: 11.5,
      fontWeight: '800',
      fill: '#93c5fd',
      letterSpacing: 1.5
    });
    const salTxt = new fabric.Textbox(job.salaryRange, {
      left: 48,
      top: (isSq ? 270 : 300) + 44,
      width: sideW - 96,
      fontFamily: 'Montserrat',
      fontSize: 21,
      fontWeight: '900',
      fill: '#34d399',
      tag: 'salary-range'
    });

    const metaTop = isSq ? 425 : 465;
    const metaHdr = new fabric.IText('ROLE METADATA', {
      left: 32,
      top: metaTop,
      fontFamily: 'Montserrat',
      fontSize: 12,
      fontWeight: '800',
      fill: '#60a5fa',
      letterSpacing: 2
    });
    const metaTxt = new fabric.Textbox(`📍 ${job.jobLocation}\n\n💼 ${job.jobType}\n\n⏳ ${job.experience}\n\n👥 ${job.vacancies}`, {
      left: 32,
      top: metaTop + 34,
      width: sideW - 64,
      fontFamily: 'Inter',
      fontSize: 15,
      fill: '#cbd5e1',
      lineHeight: 1.4,
      tag: 'job-meta'
    });

    const contactTop = H - (isSq ? 160 : 190);
    const cHdr = new fabric.IText('DIRECT CONTACT', {
      left: 32,
      top: contactTop,
      fontFamily: 'Montserrat',
      fontSize: 12,
      fontWeight: '800',
      fill: '#60a5fa',
      letterSpacing: 2
    });
    const emailTxt = new fabric.Textbox(`✉ ${job.email}`, {
      left: 32,
      top: contactTop + 32,
      width: sideW - 64,
      fontFamily: 'Inter',
      fontSize: 14.5,
      fontWeight: '700',
      fill: '#ffffff',
      tag: 'contact-email'
    });
    const phoneTxt = new fabric.IText(`📞 ${job.phone}`, {
      left: 32,
      top: contactTop + 88,
      fontFamily: 'Inter',
      fontSize: 14.5,
      fontWeight: '600',
      fill: '#94a3b8',
      tag: 'contact-phone'
    });
    canvas.add(compTxt, salBox, salLbl, salTxt, metaHdr, metaTxt, cHdr, emailTxt, phoneTxt);

    // RIGHT BRIGHT EDITORIAL SECTION
    const rx = sideW + 52;
    const rw = W - rx - 48;

    const hirePill = new fabric.Rect({
      left: rx,
      top: 62,
      width: 215,
      height: 38,
      rx: 6,
      ry: 6,
      fill: '#2563eb'
    });
    const hireTxt = new fabric.IText(job.headline || 'WE ARE HIRING', {
      left: rx + 107,
      top: 81,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 13.5,
      fontWeight: '800',
      fill: '#ffffff',
      letterSpacing: 1.5,
      tag: 'hiring-headline'
    });
    const vacBadge = new fabric.IText(`● ${job.vacancies}`, {
      left: rx + 235,
      top: 81,
      originY: 'center',
      fontFamily: 'Outfit',
      fontSize: 14,
      fontWeight: '700',
      fill: '#2563eb',
      tag: 'num-vacancies'
    });
    const roleTxt = new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: rx,
      top: 122,
      width: rw,
      fontFamily: 'Montserrat',
      fontSize: isSq ? 42 : 48,
      fontWeight: '900',
      fill: '#0f172a',
      lineHeight: 1.1,
      tag: 'job-title'
    });
    const rule = new fabric.Line([rx, isSq ? 245 : 270, rx + rw, isSq ? 245 : 270], {
      stroke: '#cbd5e1',
      strokeWidth: 2
    });
    canvas.add(hirePill, hireTxt, vacBadge, roleTxt, rule);

    // Editorial Sections 01 & 02
    const s1Top = isSq ? 275 : 305;
    const fTop = H - (isSq ? 135 : (isSt ? 185 : 155));
    const s1Num = new fabric.IText('01 / ROLE OVERVIEW', {
      left: rx,
      top: s1Top,
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '800',
      fill: '#2563eb',
      letterSpacing: 1.5
    });
    const descTxt = new fabric.Textbox(job.jobDescription, {
      left: rx,
      top: s1Top + 34,
      width: rw,
      fontFamily: 'Inter',
      fontSize: isSq ? 15.5 : 17,
      fill: '#334155',
      lineHeight: 1.5,
      tag: 'job-desc'
    });

    const s2Top = s1Top + (isSq ? 225 : (isSt ? 400 : 290));
    const s2Num = new fabric.IText('02 / REQUIRED SKILLS & QUALIFICATIONS', {
      left: rx,
      top: s2Top,
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '800',
      fill: '#2563eb',
      letterSpacing: 1.5
    });
    const skillsTxt = new fabric.Textbox(this.formatSkills(job.skills), {
      left: rx,
      top: s2Top + 36,
      width: rw,
      fontFamily: 'Outfit',
      fontSize: 16.5,
      fontWeight: '600',
      fill: '#0f172a',
      lineHeight: 1.4,
      tag: 'skills-list'
    });
    canvas.add(s1Num, descTxt, s2Num, skillsTxt);

    // Right Column Apply Action Box
    const ctaBox = new fabric.Rect({
      left: rx,
      top: fTop,
      width: rw,
      height: isSq ? 85 : 95,
      rx: 14,
      ry: 14,
      fill: '#0f172a'
    });
    const ctaText = new fabric.IText('INTERESTED IN THIS POSITION?', {
      left: rx + 26,
      top: fTop + (isSq ? 42 : 47),
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '700',
      fill: '#ffffff'
    });
    const applyPill = new fabric.Rect({
      left: rx + rw - 24,
      top: fTop + (isSq ? 42 : 47),
      width: 190,
      height: 48,
      rx: 10,
      ry: 10,
      fill: '#2563eb',
      originX: 'right',
      originY: 'center'
    });
    const applyLabel = new fabric.IText('APPLY NOW →', {
      left: rx + rw - 119,
      top: fTop + (isSq ? 42 : 47),
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 14,
      fontWeight: '800',
      fill: '#ffffff'
    });
    canvas.add(ctaBox, ctaText, applyPill, applyLabel);
  },
  // ========================================================
  // REMOTE WORK / REMOTE JOBS TEMPLATE
  // ========================================================
  buildRemoteWork(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#042f2e';
    canvas.add(new fabric.Rect({ left: 52, top: 44, width: W - 104, height: 112, rx: 26, ry: 26, fill: '#0d9488', shadow: '0 8px 30px rgba(13,148,136,0.45)' }));
    this.addLogoBadge(canvas, job, 114, 100, 64, '#042f2e', '#5eead4');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 168, top: 76, width: 470, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('🌍 100% REMOTE — WORK FROM ANYWHERE', { left: 168, top: 112, fontFamily: 'Outfit', fontSize: 13.5, fontWeight: '700', fill: '#ccfbf1' }),
      new fabric.IText(job.headline || 'REMOTE OPENING', { left: W - 80, top: 100, originX: 'right', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '900', fill: '#fef08a', tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 60, top: 188, width: W - 120, textAlign: 'center', fontFamily: 'Montserrat', fontSize: isSq ? 42 : 50, fontWeight: '900', fill: '#ffffff', lineHeight: 1.12, tag: 'job-title' }),
      new fabric.Textbox(`📍 ${job.jobLocation}   •   🌐 ${job.workMode}   •   💼 ${job.jobType}   •   ⏳ ${job.experience}`, { left: 75, top: isSq ? 298 : 320, width: W - 150, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#5eead4', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 350 : 382;
    const fH = isSq ? 130 : (isSt ? 185 : 155);
    const bodyBot = H - fH - 34;
    const halfW = (W - 134) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 55, top: bodyTop, width: halfW, height: bodyH, rx: 22, ry: 22, fill: '#064e4b', stroke: '#14b8a6', strokeWidth: 1.5 }),
      new fabric.IText('ASYNC MISSION & ROLE', { left: 82, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#5eead4' }),
      new fabric.Textbox(job.jobDescription, { left: 82, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Inter', fontSize: isSq ? 15 : 16.5, fill: '#f0fdfa', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 55 + halfW + 24, top: bodyTop, width: halfW, height: bodyH, rx: 22, ry: 22, fill: '#064e4b', stroke: '#14b8a6', strokeWidth: 1.5 }),
      new fabric.IText('SKILLS & HOME-OFFICE PERKS', { left: 82 + halfW + 24, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#5eead4' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 82 + halfW + 24, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 82 + halfW + 24, top: bodyBot - 108, width: halfW - 54, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#fef08a', tag: 'salary-range' }),
      new fabric.IText(`🌐 ${job.vacancies}`, { left: 82 + halfW + 24, top: bodyBot - 45, fontFamily: 'Outfit', fontSize: 15, fontWeight: '800', fill: '#5eead4', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 34, rx: 22, ry: 22, fill: '#0d9488' }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 34) / 2, width: 200, height: 48, rx: 24, ry: 24, fill: '#ffffff', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 182, top: fTop + (fH - 34) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#042f2e' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 84, top: fTop + (fH - 34) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 84, top: fTop + (fH - 34) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#ccfbf1', tag: 'contact-phone' })
    );
  },
  // ========================================================
  // LUXURY MINIMAL TEMPLATE (White, Black & Champagne Gold)
  // ========================================================
  buildLuxuryMinimal(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#faf9f6';

    // Double Champagne Gold Hairline Frame
    const outerFrame = new fabric.Rect({
      left: 34,
      top: 34,
      width: W - 68,
      height: H - 68,
      fill: 'transparent',
      stroke: '#b48a28',
      strokeWidth: 1.5,
      selectable: false
    });
    const innerFrame = new fabric.Rect({
      left: 44,
      top: 44,
      width: W - 88,
      height: H - 88,
      fill: 'transparent',
      stroke: '#0c0c0e',
      strokeWidth: 1,
      selectable: false
    });
    canvas.add(outerFrame, innerFrame);

    // Top Centered Branding
    this.addLogoBadge(canvas, job, W / 2, 108, 62, '#0c0c0e', '#e5c158');

    const compTxt = new fabric.IText(job.companyName.toUpperCase(), {
      left: W / 2,
      top: 170,
      originX: 'center',
      fontFamily: 'Playfair Display',
      fontSize: 26,
      fontWeight: '700',
      fill: '#0c0c0e',
      letterSpacing: 6,
      tag: 'company-name'
    });
    canvas.add(compTxt);

    // Central Obsidian Black Hero Band
    const bandTop = isSq ? 215 : 230;
    const bandH = isSq ? 215 : 250;
    const heroBand = new fabric.Rect({
      left: 44,
      top: bandTop,
      width: W - 88,
      height: bandH,
      fill: '#0c0c0e'
    });
    const goldTop = new fabric.Line([44, bandTop, W - 44, bandTop], { stroke: '#d4af37', strokeWidth: 2 });
    const goldBot = new fabric.Line([44, bandTop + bandH, W - 44, bandTop + bandH], { stroke: '#d4af37', strokeWidth: 2 });

    const hireTag = new fabric.IText(`—  ${job.headline || 'NOW RECRUITING'}  —`, {
      left: W / 2,
      top: bandTop + 36,
      originX: 'center',
      fontFamily: 'Montserrat',
      fontSize: 13,
      fontWeight: '700',
      fill: '#e5c158',
      letterSpacing: 4,
      tag: 'hiring-headline'
    });
    const roleTxt = new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: 90,
      top: bandTop + 76,
      width: W - 180,
      textAlign: 'center',
      fontFamily: 'Playfair Display',
      fontSize: isSq ? 42 : 48,
      fontWeight: '700',
      fill: '#ffffff',
      lineHeight: 1.15,
      tag: 'job-title'
    });
    const metaTxt = new fabric.IText(`${job.jobLocation}   •   ${job.jobType}   •   ${job.experience}`, {
      left: W / 2,
      top: bandTop + bandH - 36,
      originX: 'center',
      fontFamily: 'Inter',
      fontSize: 14.5,
      fontWeight: '500',
      fill: '#d4af37',
      letterSpacing: 1,
      tag: 'job-meta'
    });
    canvas.add(heroBand, goldTop, goldBot, hireTag, roleTxt, metaTxt);

    // Lower White Editorial Split Grid
    const gridTop = bandTop + bandH + (isSq ? 30 : 48);
    const footerH = isSq ? 130 : (isSt ? 185 : 155);
    const gridBot = H - footerH - 40;
    const colW = (W - 200) / 2;

    const col1Hdr = new fabric.IText('THE OPPORTUNITY', {
      left: 82,
      top: gridTop,
      fontFamily: 'Montserrat',
      fontSize: 13,
      fontWeight: '800',
      fill: '#b48a28',
      letterSpacing: 3
    });
    const descTxt = new fabric.Textbox(job.jobDescription, {
      left: 82,
      top: gridTop + 36,
      width: colW,
      fontFamily: 'Inter',
      fontSize: isSq ? 15 : 16.5,
      fill: '#1e293b',
      lineHeight: 1.55,
      tag: 'job-desc'
    });

    // Vertical Gold Divider
    const vDiv = new fabric.Line([W / 2, gridTop, W / 2, gridBot], {
      stroke: 'rgba(180, 138, 40, 0.35)',
      strokeWidth: 1
    });

    const col2Hdr = new fabric.IText('EXPERTISE & REWARD', {
      left: W / 2 + 36,
      top: gridTop,
      fontFamily: 'Montserrat',
      fontSize: 13,
      fontWeight: '800',
      fill: '#b48a28',
      letterSpacing: 3
    });
    const skillsTxt = new fabric.Textbox(this.formatSkills(job.skills), {
      left: W / 2 + 36,
      top: gridTop + 36,
      width: colW,
      fontFamily: 'Inter',
      fontSize: 15.5,
      fontWeight: '600',
      fill: '#0c0c0e',
      lineHeight: 1.4,
      tag: 'skills-list'
    });
    const salTxt = new fabric.Textbox(job.salaryRange, {
      left: W / 2 + 36,
      top: gridBot - 90,
      width: colW,
      fontFamily: 'Playfair Display',
      fontSize: 26,
      fontWeight: '700',
      fill: '#0c0c0e',
      tag: 'salary-range'
    });
    const vacTxt = new fabric.IText(`${job.vacancies} • Private Selection`, {
      left: W / 2 + 36,
      top: gridBot - 35,
      fontFamily: 'Montserrat',
      fontSize: 13,
      fontWeight: '700',
      fill: '#b48a28',
      tag: 'num-vacancies'
    });
    canvas.add(col1Hdr, descTxt, vDiv, col2Hdr, skillsTxt, salTxt, vacTxt);

    // Bottom Obsidian & Gold Apply Plaque
    const fTop = H - footerH - 18;
    const footerPlaque = new fabric.Rect({
      left: 72,
      top: fTop,
      width: W - 144,
      height: footerH - 42,
      fill: '#0c0c0e',
      stroke: '#d4af37',
      strokeWidth: 1.5
    });
    const applyBtn = new fabric.Rect({
      left: W - 98,
      top: fTop + (footerH - 42) / 2,
      width: 195,
      height: 46,
      fill: '#d4af37',
      originX: 'right',
      originY: 'center'
    });
    const applyTxt = new fabric.IText('APPLY NOW', {
      left: W - 195,
      top: fTop + (footerH - 42) / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 13.5,
      fontWeight: '900',
      fill: '#0c0c0e',
      letterSpacing: 2
    });
    const emailTxt = new fabric.IText(`✉  ${job.email}`, {
      left: 100,
      top: fTop + (footerH - 42) / 2 - 16,
      fontFamily: 'Outfit',
      fontSize: 17,
      fontWeight: '700',
      fill: '#ffffff',
      tag: 'contact-email'
    });
    const phoneTxt = new fabric.IText(`📞 ${job.phone}`, {
      left: 100,
      top: fTop + (footerH - 42) / 2 + 12,
      fontFamily: 'Outfit',
      fontSize: 15,
      fill: '#d4af37',
      tag: 'contact-phone'
    });
    canvas.add(footerPlaque, applyBtn, applyTxt, emailTxt, phoneTxt);
  },
  // ========================================================
  // GLASSMORPHISM TEMPLATE (Frosted Specular Translucent Glass)
  // ========================================================
  buildGlassmorphism(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#110b24';

    // Ambient Glowing Gradient Orbs Behind Frosted Glass
    canvas.add(
      new fabric.Circle({ left: 160, top: 180, radius: 260, fill: 'rgba(139, 92, 246, 0.38)', originX: 'center', originY: 'center', selectable: false }),
      new fabric.Circle({ left: W - 120, top: H * 0.45, radius: 290, fill: 'rgba(6, 182, 212, 0.32)', originX: 'center', originY: 'center', selectable: false }),
      new fabric.Circle({ left: W * 0.35, top: H - 200, radius: 250, fill: 'rgba(236, 72, 153, 0.32)', originX: 'center', originY: 'center', selectable: false })
    );

    // Master Outer Frosted Glass Container
    const pad = 52;
    const glassShell = new fabric.Rect({
      left: pad,
      top: pad,
      width: W - pad * 2,
      height: H - pad * 2,
      rx: 34,
      ry: 34,
      fill: 'rgba(255, 255, 255, 0.06)',
      stroke: 'rgba(255, 255, 255, 0.25)',
      strokeWidth: 1.5,
      shadow: '0 24px 64px rgba(0,0,0,0.45)'
    });
    canvas.add(glassShell);

    const innerX = pad + 38;
    const innerW = W - (pad + 38) * 2;

    // Header Glass Pill
    this.addLogoBadge(canvas, job, innerX + 34, pad + 72, 64, 'rgba(255,255,255,0.18)', '#ffffff');

    const compTxt = new fabric.IText(job.companyName.toUpperCase(), {
      left: innerX + 84,
      top: pad + 52,
      fontFamily: 'Outfit',
      fontSize: 24,
      fontWeight: '800',
      fill: '#ffffff',
      tag: 'company-name'
    });
    const glassBadge = new fabric.Rect({
      left: innerX + innerW,
      top: pad + 72,
      width: 205,
      height: 40,
      rx: 20,
      ry: 20,
      fill: 'rgba(255, 255, 255, 0.14)',
      stroke: 'rgba(255, 255, 255, 0.38)',
      strokeWidth: 1,
      originX: 'right',
      originY: 'center'
    });
    const glassBadgeTxt = new fabric.IText(job.headline || 'WE ARE HIRING!', {
      left: innerX + innerW - 102,
      top: pad + 72,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 13.5,
      fontWeight: '800',
      fill: '#f0abfc',
      tag: 'hiring-headline'
    });
    canvas.add(compTxt, glassBadge, glassBadgeTxt);

    // Centered Hero Role Title
    const roleTop = pad + (isSq ? 132 : 150);
    const roleTxt = new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: innerX,
      top: roleTop,
      width: innerW,
      textAlign: 'center',
      fontFamily: 'Montserrat',
      fontSize: isSq ? 42 : 50,
      fontWeight: '900',
      fill: '#ffffff',
      lineHeight: 1.12,
      shadow: '0 8px 25px rgba(0,0,0,0.45)',
      tag: 'job-title'
    });
    canvas.add(roleTxt);

    // Floating Frosted Meta Capsule
    const metaTop = roleTop + (isSq ? 105 : 130);
    const metaCapsule = new fabric.Rect({
      left: innerX,
      top: metaTop,
      width: innerW,
      height: 52,
      rx: 26,
      ry: 26,
      fill: 'rgba(255, 255, 255, 0.1)',
      stroke: 'rgba(255, 255, 255, 0.25)',
      strokeWidth: 1
    });
    const metaTxt = new fabric.IText(`📍 ${job.jobLocation}   •   💼 ${job.jobType}   •   ⏳ ${job.experience}`, {
      left: W / 2,
      top: metaTop + 26,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Outfit',
      fontSize: 16,
      fontWeight: '700',
      fill: '#e0f2fe',
      tag: 'job-meta'
    });
    canvas.add(metaCapsule, metaTxt);

    // Nested Frosted Dual Cards
    const cardsTop = metaTop + 72;
    const dockH = isSq ? 130 : (isSt ? 185 : 150);
    const cardsBot = H - pad - dockH - 28;
    const cardH = cardsBot - cardsTop;
    const cardW = (innerW - 22) / 2;

    const gLeft = new fabric.Rect({
      left: innerX,
      top: cardsTop,
      width: cardW,
      height: cardH,
      rx: 24,
      ry: 24,
      fill: 'rgba(255, 255, 255, 0.08)',
      stroke: 'rgba(255, 255, 255, 0.24)',
      strokeWidth: 1.5
    });
    const gLeftHdr = new fabric.IText('✨ ABOUT THE ROLE', {
      left: innerX + 24,
      top: cardsTop + 24,
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '800',
      fill: '#c084fc'
    });
    const descTxt = new fabric.Textbox(job.jobDescription, {
      left: innerX + 24,
      top: cardsTop + 58,
      width: cardW - 48,
      fontFamily: 'Inter',
      fontSize: isSq ? 14.5 : 16,
      fill: '#f1f5f9',
      lineHeight: 1.48,
      tag: 'job-desc'
    });

    const gRight = new fabric.Rect({
      left: innerX + cardW + 22,
      top: cardsTop,
      width: cardW,
      height: cardH,
      rx: 24,
      ry: 24,
      fill: 'rgba(255, 255, 255, 0.08)',
      stroke: 'rgba(255, 255, 255, 0.24)',
      strokeWidth: 1.5
    });
    const gRightHdr = new fabric.IText('⚡ SKILLS & REWARDS', {
      left: innerX + cardW + 46,
      top: cardsTop + 24,
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '800',
      fill: '#67e8f9'
    });
    const skillsTxt = new fabric.Textbox(this.formatSkills(job.skills), {
      left: innerX + cardW + 46,
      top: cardsTop + 58,
      width: cardW - 48,
      fontFamily: 'Outfit',
      fontSize: 15,
      fontWeight: '600',
      fill: '#ffffff',
      lineHeight: 1.35,
      tag: 'skills-list'
    });
    const salTxt = new fabric.Textbox(job.salaryRange, {
      left: innerX + cardW + 46,
      top: cardsBot - 95,
      width: cardW - 48,
      fontFamily: 'Montserrat',
      fontSize: 22,
      fontWeight: '900',
      fill: '#34d399',
      tag: 'salary-range'
    });
    const vacTxt = new fabric.IText(`💎 ${job.vacancies}`, {
      left: innerX + cardW + 46,
      top: cardsBot - 38,
      fontFamily: 'Outfit',
      fontSize: 14,
      fontWeight: '700',
      fill: '#f0abfc',
      tag: 'num-vacancies'
    });
    canvas.add(gLeft, gLeftHdr, descTxt, gRight, gRightHdr, skillsTxt, salTxt, vacTxt);

    // Bottom Luminous Glass Apply Dock
    const dockTop = H - pad - dockH;
    const dock = new fabric.Rect({
      left: innerX,
      top: dockTop,
      width: innerW,
      height: dockH - 22,
      rx: 24,
      ry: 24,
      fill: 'rgba(255, 255, 255, 0.14)',
      stroke: 'rgba(255, 255, 255, 0.38)',
      strokeWidth: 1.5
    });
    const applyBtn = new fabric.Rect({
      left: innerX + innerW - 22,
      top: dockTop + (dockH - 22) / 2,
      width: 195,
      height: 48,
      rx: 16,
      ry: 16,
      fill: '#8b5cf6',
      originX: 'right',
      originY: 'center',
      shadow: '0 8px 20px rgba(139, 92, 246, 0.5)'
    });
    const applyTxt = new fabric.IText('APPLY NOW →', {
      left: innerX + innerW - 119,
      top: dockTop + (dockH - 22) / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '800',
      fill: '#ffffff'
    });
    const emailTxt = new fabric.IText(`✉  ${job.email}`, {
      left: innerX + 26,
      top: dockTop + (dockH - 22) / 2 - 17,
      fontFamily: 'Outfit',
      fontSize: 18,
      fontWeight: '700',
      fill: '#ffffff',
      tag: 'contact-email'
    });
    const phoneTxt = new fabric.IText(`📞 ${job.phone}`, {
      left: innerX + 26,
      top: dockTop + (dockH - 22) / 2 + 12,
      fontFamily: 'Outfit',
      fontSize: 16,
      fontWeight: '600',
      fill: '#e0f2fe',
      tag: 'contact-phone'
    });
    canvas.add(dock, applyBtn, applyTxt, emailTxt, phoneTxt);
  },
  // ========================================================
  // 3D CREATIVE TEMPLATE (3D Pop Depth + Offset Shadow Cards)
  // ========================================================
  build3DCreative(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#140836';

    // 3D Floating Spheres & Depth Orbs
    canvas.add(
      new fabric.Circle({ left: W - 90, top: 120, radius: 90, fill: '#ec4899', originX: 'center', originY: 'center', opacity: 0.75 }),
      new fabric.Circle({ left: 85, top: H * 0.65, radius: 75, fill: '#06b6d4', originX: 'center', originY: 'center', opacity: 0.65 })
    );

    // Helper for 3D Offset Card
    const add3DCard = (x, y, w, h, fgColor, shadowColor, strokeColor) => {
      canvas.add(new fabric.Rect({ left: x + 12, top: y + 12, width: w, height: h, rx: 22, ry: 22, fill: shadowColor }));
      canvas.add(new fabric.Rect({ left: x, top: y, width: w, height: h, rx: 22, ry: 22, fill: fgColor, stroke: strokeColor, strokeWidth: 2 }));
    };

    // Top 3D Brand Header Card
    add3DCard(58, 48, W - 128, 100, '#1e104d', '#d946ef', '#f0abfc');
    this.addLogoBadge(canvas, job, 114, 98, 60, '#06b6d4', '#0c0728');

    const compTxt = new fabric.IText(job.companyName.toUpperCase(), {
      left: 162,
      top: 84,
      fontFamily: 'Montserrat',
      fontSize: 25,
      fontWeight: '900',
      fill: '#ffffff',
      tag: 'company-name'
    });
    // Tilted 3D Sticker Badge
    const stickerBg = new fabric.Rect({
      left: W - 185,
      top: 98,
      width: 210,
      height: 44,
      rx: 12,
      ry: 12,
      angle: -4,
      fill: '#facc15',
      originX: 'center',
      originY: 'center',
      shadow: '6px 6px 0px #000000'
    });
    const stickerTxt = new fabric.IText(job.headline || 'WE ARE HIRING!', {
      left: W - 185,
      top: 98,
      angle: -4,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '900',
      fill: '#0c0728',
      tag: 'hiring-headline'
    });
    canvas.add(compTxt, stickerBg, stickerTxt);

    // 3D Extruded Job Title
    const titleTop = isSq ? 175 : 192;
    const roleTxt = new fabric.Textbox(job.jobTitle.toUpperCase(), {
      left: 58,
      top: titleTop,
      width: W - 116,
      textAlign: 'center',
      fontFamily: 'Montserrat',
      fontSize: isSq ? 44 : 52,
      fontWeight: '900',
      fill: '#ffffff',
      shadow: '6px 6px 0px #d946ef',
      lineHeight: 1.12,
      tag: 'job-title'
    });
    const metaTxt = new fabric.IText(`📍 ${job.jobLocation}   |   💼 ${job.jobType}   |   ⏳ ${job.experience}`, {
      left: W / 2,
      top: titleTop + (isSq ? 110 : 128),
      originX: 'center',
      fontFamily: 'Outfit',
      fontSize: 16.5,
      fontWeight: '700',
      fill: '#38bdf8',
      tag: 'job-meta'
    });
    canvas.add(roleTxt, metaTxt);

    // Staggered 3D Cards Body
    const bodyTop = titleTop + (isSq ? 150 : 175);
    const footerH = isSq ? 135 : (isSt ? 185 : 155);
    const bodyBot = H - footerH - 35;
    const cardW = (W - 144) / 2;
    const leftH = bodyBot - bodyTop;
    const rightTopH = Math.round(leftH * 0.56);

    // Left Tall 3D Mission & Skills Card
    add3DCard(58, bodyTop, cardW, leftH, '#1b0f47', '#06b6d4', '#38bdf8');
    const lTitle = new fabric.IText('🚀 ROLE & MISSION', { left: 84, top: bodyTop + 26, fontFamily: 'Montserrat', fontSize: 16, fontWeight: '900', fill: '#38bdf8' });
    const descTxt = new fabric.Textbox(job.jobDescription, {
      left: 84,
      top: bodyTop + 62,
      width: cardW - 52,
      fontFamily: 'Inter',
      fontSize: isSq ? 14.5 : 16,
      fill: '#e2e8f0',
      lineHeight: 1.45,
      tag: 'job-desc'
    });
    const sLbl = new fabric.IText('⚡ SUPERPOWERS', { left: 84, top: bodyTop + Math.round(leftH * 0.54), fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#facc15' });
    const skillsTxt = new fabric.Textbox(this.formatSkills(job.skills), {
      left: 84,
      top: bodyTop + Math.round(leftH * 0.54) + 34,
      width: cardW - 52,
      fontFamily: 'Outfit',
      fontSize: 15,
      fontWeight: '700',
      fill: '#ffffff',
      lineHeight: 1.32,
      tag: 'skills-list'
    });
    canvas.add(lTitle, descTxt, sLbl, skillsTxt);

    // Right Top 3D Salary Cube Card
    const rx = 58 + cardW + 28;
    add3DCard(rx, bodyTop, cardW, rightTopH, '#2e1065', '#facc15', '#f0abfc');
    const rTitle = new fabric.IText('💰 REWARD & PACKAGE', { left: rx + 26, top: bodyTop + 26, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#f0abfc' });
    const salTxt = new fabric.Textbox(job.salaryRange, {
      left: rx + 26,
      top: bodyTop + 68,
      width: cardW - 52,
      fontFamily: 'Montserrat',
      fontSize: 28,
      fontWeight: '900',
      fill: '#38bdf8',
      tag: 'salary-range'
    });
    const vacTxt = new fabric.IText(`🔥 ${job.vacancies}`, {
      left: rx + 26,
      top: bodyTop + rightTopH - 55,
      fontFamily: 'Outfit',
      fontSize: 17,
      fontWeight: '800',
      fill: '#facc15',
      tag: 'num-vacancies'
    });
    canvas.add(rTitle, salTxt, vacTxt);

    // Right Bottom 3D Perks Card
    const rbTop = bodyTop + rightTopH + 26;
    const rbH = bodyBot - rbTop;
    add3DCard(rx, rbTop, cardW, rbH, '#16113a', '#ec4899', '#f472b6');
    const rbTitle = new fabric.IText('✨ STUDIO PERKS', { left: rx + 26, top: rbTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#f472b6' });
    const perksTxt = new fabric.Textbox(job.benefits || 'Creative freedom, MacBook Pro setup, flexible remote days & bonuses.', {
      left: rx + 26,
      top: rbTop + 60,
      width: cardW - 52,
      fontFamily: 'Inter',
      fontSize: 15,
      fill: '#f8fafc',
      lineHeight: 1.45
    });
    canvas.add(rbTitle, perksTxt);

    // Bottom 3D Apply Now Banner
    const fTop = H - footerH;
    add3DCard(58, fTop, W - 128, footerH - 34, '#0891b2', '#facc15', '#ffffff');
    const emailTxt = new fabric.IText(`✉  ${job.email}`, {
      left: 88,
      top: fTop + (footerH - 34) / 2 - 17,
      fontFamily: 'Outfit',
      fontSize: 19,
      fontWeight: '800',
      fill: '#ffffff',
      tag: 'contact-email'
    });
    const phoneTxt = new fabric.IText(`📞 ${job.phone}`, {
      left: 88,
      top: fTop + (footerH - 34) / 2 + 13,
      fontFamily: 'Outfit',
      fontSize: 16,
      fontWeight: '700',
      fill: '#cffafe',
      tag: 'contact-phone'
    });
    const applyPill = new fabric.Rect({
      left: W - 96,
      top: fTop + (footerH - 34) / 2,
      width: 205,
      height: 48,
      rx: 12,
      ry: 12,
      fill: '#facc15',
      originX: 'right',
      originY: 'center',
      shadow: '4px 4px 0px #000000'
    });
    const applyTxt = new fabric.IText('APPLY NOW →', {
      left: W - 198,
      top: fTop + (footerH - 34) / 2,
      originX: 'center',
      originY: 'center',
      fontFamily: 'Montserrat',
      fontSize: 15,
      fontWeight: '900',
      fill: '#0c0728'
    });
    canvas.add(emailTxt, phoneTxt, applyPill, applyTxt);
  },
  // ========================================================
  // RETAIL & SALES TEMPLATE (Warm Showroom & Store Hiring)
  // ========================================================
  buildRetailSales(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;
    const isSt = H > 1700;

    canvas.backgroundColor = '#18110b';
    canvas.add(new fabric.Rect({ left: 52, top: 44, width: W - 104, height: 108, rx: 24, ry: 24, fill: 'rgba(120,53,15,0.5)', stroke: 'rgba(245,158,11,0.45)', strokeWidth: 2 }));
    this.addLogoBadge(canvas, job, 114, 98, 64, '#d97706', '#ffffff');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 168, top: 76, width: 470, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '800', fill: '#fde68a', tag: 'company-name' }),
      new fabric.IText('🛍️ RETAIL & SALES EXCELLENCE', { left: 168, top: 110, fontFamily: 'Outfit', fontSize: 13, fontWeight: '700', fill: '#fed7aa' }),
      new fabric.Rect({ left: W - 78, top: 98, width: 205, height: 42, rx: 21, ry: 21, fill: '#ea580c', originX: 'right', originY: 'center' }),
      new fabric.IText(job.headline || 'WE ARE HIRING!', { left: W - 180, top: 98, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#ffffff', tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 60, top: 184, width: W - 120, textAlign: 'center', fontFamily: 'Montserrat', fontSize: isSq ? 42 : 50, fontWeight: '900', fill: '#ffffff', lineHeight: 1.12, tag: 'job-title' }),
      new fabric.Textbox(`📍 ${job.jobLocation}   |   💼 ${job.jobType} (${job.workMode})   |   ⏳ ${job.experience}`, { left: 75, top: isSq ? 295 : 318, width: W - 150, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#fde68a', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 350 : 382;
    const fH = isSq ? 130 : (isSt ? 185 : 155);
    const bodyBot = H - fH - 34;
    const halfW = (W - 134) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 55, top: bodyTop, width: halfW, height: bodyH, rx: 20, ry: 20, fill: 'rgba(30,20,15,0.82)', stroke: 'rgba(245,158,11,0.35)', strokeWidth: 1.5 }),
      new fabric.IText('ROLE OVERVIEW', { left: 82, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#f59e0b' }),
      new fabric.Textbox(job.jobDescription, { left: 82, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Inter', fontSize: isSq ? 15 : 16.5, fill: '#fef3c7', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 55 + halfW + 24, top: bodyTop, width: halfW, height: bodyH, rx: 20, ry: 20, fill: 'rgba(30,20,15,0.82)', stroke: 'rgba(234,88,12,0.35)', strokeWidth: 1.5 }),
      new fabric.IText('SKILLS & COMMISSION', { left: 82 + halfW + 24, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#fb923c' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 82 + halfW + 24, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 82 + halfW + 24, top: bodyBot - 108, width: halfW - 54, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '900', fill: '#fde68a', tag: 'salary-range' }),
      new fabric.IText(`🔥 ${job.vacancies}`, { left: 82 + halfW + 24, top: bodyBot - 45, fontFamily: 'Outfit', fontSize: 15, fontWeight: '800', fill: '#fb923c', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 34, rx: 22, ry: 22, fill: '#ea580c' }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 34) / 2, width: 200, height: 48, rx: 14, ry: 14, fill: '#fef3c7', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 182, top: fTop + (fH - 34) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#7c2d12' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 84, top: fTop + (fH - 34) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 84, top: fTop + (fH - 34) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#ffedd5', tag: 'contact-phone' })
    );
  },

  // ========================================================
  // MARKETING SPECIALIST TEMPLATE (Split Diagonal Campaign Deck)
  // ========================================================
  buildMarketingSpecialist(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;

    canvas.backgroundColor = '#1c0a18';
    canvas.add(new fabric.Rect({ left: -80, top: -60, width: W + 200, height: isSq ? 360 : 410, angle: -4, fill: '#be185d', selectable: false }));

    this.addLogoBadge(canvas, job, 108, 92, 64, '#ffffff', '#be185d');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 160, top: 68, width: 470, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('CAMPAIGN & GROWTH MARKETING', { left: 160, top: 102, fontFamily: 'Outfit', fontSize: 13, fontWeight: '700', fill: '#fbcfe8', letterSpacing: 1.5 }),
      new fabric.Rect({ left: W - 55, top: 92, width: 205, height: 42, rx: 21, ry: 21, fill: '#fde047', originX: 'right', originY: 'center' }),
      new fabric.IText(job.headline || 'JOIN GROWTH TEAM', { left: W - 157, top: 92, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 13, fontWeight: '900', fill: '#500724', tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 60, top: 168, width: W - 120, fontFamily: 'Montserrat', fontSize: isSq ? 42 : 52, fontWeight: '900', fill: '#ffffff', lineHeight: 1.1, tag: 'job-title' }),
      new fabric.Textbox(`📍 ${job.jobLocation}   •   💼 ${job.jobType} (${job.workMode})   •   ⏳ ${job.experience}`, { left: 60, top: isSq ? 290 : 322, width: W - 120, fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#fef08a', tag: 'job-meta' })
    );

    const kpiTop = isSq ? 355 : 415;
    const fH = isSq ? 130 : 155;
    const bodyBot = H - fH - 30;
    const halfW = (W - 134) / 2;

    canvas.add(
      new fabric.Rect({ left: 55, top: kpiTop, width: halfW, height: bodyBot - kpiTop, rx: 22, ry: 22, fill: '#2c0f26', stroke: '#f43f5e', strokeWidth: 1.5 }),
      new fabric.IText('🎯 CAMPAIGN MISSION', { left: 82, top: kpiTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#fb7185' }),
      new fabric.Textbox(job.jobDescription, { left: 82, top: kpiTop + 58, width: halfW - 54, fontFamily: 'Inter', fontSize: 16, fill: '#fce7f3', lineHeight: 1.48, tag: 'job-desc' }),
      new fabric.Rect({ left: 55 + halfW + 24, top: kpiTop, width: halfW, height: bodyBot - kpiTop, rx: 22, ry: 22, fill: '#2c0f26', stroke: '#ec4899', strokeWidth: 1.5 }),
      new fabric.IText('🚀 GROWTH TOOLKIT', { left: 82 + halfW + 24, top: kpiTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#f472b6' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 82 + halfW + 24, top: kpiTop + 58, width: halfW - 54, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 82 + halfW + 24, top: bodyBot - 108, width: halfW - 54, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#fde047', tag: 'salary-range' }),
      new fabric.IText(`📈 ${job.vacancies}`, { left: 82 + halfW + 24, top: bodyBot - 45, fontFamily: 'Outfit', fontSize: 15, fontWeight: '800', fill: '#f472b6', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 32, rx: 22, ry: 22, fill: '#be185d' }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 32) / 2, width: 200, height: 48, rx: 24, ry: 24, fill: '#fde047', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 182, top: fTop + (fH - 32) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#500724' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 84, top: fTop + (fH - 32) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 84, top: fTop + (fH - 32) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#fbcfe8', tag: 'contact-phone' })
    );
  },

  // ========================================================
  // FINANCE EXECUTIVE TEMPLATE (Emerald Slate & Bullion Gold)
  // ========================================================
  buildFinanceExecutive(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;

    canvas.backgroundColor = '#041c17';
    canvas.add(
      new fabric.Rect({ left: 36, top: 36, width: W - 72, height: H - 72, fill: 'transparent', stroke: '#d97706', strokeWidth: 2, selectable: false }),
      new fabric.Rect({ left: 48, top: 48, width: W - 96, height: 115, fill: '#063228' })
    );

    this.addLogoBadge(canvas, job, 114, 105, 62, '#d97706', '#041c17');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 166, top: 82, width: 470, fontFamily: 'Playfair Display', fontSize: 25, fontWeight: '700', fill: '#fef3c7', tag: 'company-name' }),
      new fabric.IText('WEALTH ADVISORY & CORPORATE FINANCE', { left: 166, top: 118, fontFamily: 'Montserrat', fontSize: 12, fontWeight: '700', fill: '#34d399', letterSpacing: 1.5 }),
      new fabric.IText(job.headline || 'EXECUTIVE SEARCH', { left: W - 74, top: 105, originX: 'right', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#fbbf24', tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 72, top: 190, width: W - 144, textAlign: 'center', fontFamily: 'Playfair Display', fontSize: isSq ? 42 : 50, fontWeight: '700', fill: '#ffffff', lineHeight: 1.14, tag: 'job-title' }),
      new fabric.Line([72, isSq ? 305 : 330, W - 72, isSq ? 305 : 330], { stroke: '#d97706', strokeWidth: 1.5 }),
      new fabric.Textbox(`📍 ${job.jobLocation}   |   💼 ${job.jobType} (${job.workMode})   |   ⏳ ${job.experience}`, { left: 72, top: isSq ? 322 : 348, width: W - 144, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '600', fill: '#fde68a', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 375 : 405;
    const fH = isSq ? 130 : 155;
    const bodyBot = H - fH - 36;
    const descH = Math.round((bodyBot - bodyTop) * 0.44);

    canvas.add(
      new fabric.Rect({ left: 64, top: bodyTop, width: W - 128, height: descH, fill: '#063228', stroke: 'rgba(217,119,6,0.45)', strokeWidth: 1 }),
      new fabric.IText('STRATEGIC PORTFOLIO & MANDATE', { left: 90, top: bodyTop + 22, fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#fbbf24' }),
      new fabric.Textbox(job.jobDescription, { left: 90, top: bodyTop + 54, width: W - 180, fontFamily: 'Inter', fontSize: 16, fill: '#ecfdf5', lineHeight: 1.48, tag: 'job-desc' })
    );

    const lowTop = bodyTop + descH + 20;
    const halfW = (W - 150) / 2;
    canvas.add(
      new fabric.Rect({ left: 64, top: lowTop, width: halfW, height: bodyBot - lowTop, fill: '#063228', stroke: 'rgba(52,211,153,0.3)', strokeWidth: 1 }),
      new fabric.IText('QUALIFICATIONS', { left: 88, top: lowTop + 22, fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#34d399' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 88, top: lowTop + 54, width: halfW - 48, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Rect({ left: 64 + halfW + 22, top: lowTop, width: halfW, height: bodyBot - lowTop, fill: 'rgba(217,119,6,0.14)', stroke: '#d97706', strokeWidth: 1.5 }),
      new fabric.IText('EXECUTIVE PACKAGE', { left: 88 + halfW + 22, top: lowTop + 22, fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#fbbf24' }),
      new fabric.Textbox(job.salaryRange, { left: 88 + halfW + 22, top: lowTop + 62, width: halfW - 48, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#ffffff', tag: 'salary-range' }),
      new fabric.IText(`🏛 ${job.vacancies}`, { left: 88 + halfW + 22, top: bodyBot - 52, fontFamily: 'Outfit', fontSize: 15, fontWeight: '700', fill: '#34d399', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 64, top: fTop, width: W - 128, height: fH - 36, fill: '#d97706' }),
      new fabric.Rect({ left: W - 88, top: fTop + (fH - 36) / 2, width: 195, height: 46, fill: '#041c17', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 185, top: fTop + (fH - 36) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '900', fill: '#fbbf24' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 90, top: fTop + (fH - 36) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#041c17', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 90, top: fTop + (fH - 36) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '700', fill: '#063228', tag: 'contact-phone' })
    );
  },

  // ========================================================
  // HR PROFESSIONAL TEMPLATE (People & Culture Violet Cards)
  // ========================================================
  buildHRProfessional(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;

    canvas.backgroundColor = '#171130';
    canvas.add(new fabric.Rect({ left: 52, top: 44, width: W - 104, height: 105, rx: 52, ry: 52, fill: '#2e225c', stroke: '#a78bfa', strokeWidth: 2 }));
    this.addLogoBadge(canvas, job, 114, 96, 60, '#a78bfa', '#171130');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 164, top: 74, width: 470, fontFamily: 'Outfit', fontSize: 25, fontWeight: '800', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('PEOPLE OPERATIONS & CULTURE TEAM', { left: 164, top: 108, fontFamily: 'Inter', fontSize: 13, fontWeight: '600', fill: '#ddd6fe' }),
      new fabric.IText(job.headline || 'PEOPLE FIRST • HIRING', { left: W - 82, top: 96, originX: 'right', originY: 'center', fontFamily: 'Outfit', fontSize: 14, fontWeight: '800', fill: '#c4b5fd', tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 60, top: 182, width: W - 120, textAlign: 'center', fontFamily: 'Outfit', fontSize: isSq ? 42 : 50, fontWeight: '900', fill: '#ffffff', lineHeight: 1.12, tag: 'job-title' }),
      new fabric.Textbox(`📍 ${job.jobLocation}   •   💼 ${job.jobType} (${job.workMode})   •   ⏳ ${job.experience}`, { left: 75, top: isSq ? 290 : 316, width: W - 150, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#a78bfa', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 344 : 378;
    const fH = isSq ? 130 : 155;
    const bodyBot = H - fH - 34;
    const halfW = (W - 134) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 55, top: bodyTop, width: halfW, height: bodyH, rx: 28, ry: 28, fill: '#221947', stroke: 'rgba(167,139,250,0.35)', strokeWidth: 1.5 }),
      new fabric.IText('💜 CULTURE & IMPACT', { left: 82, top: bodyTop + 26, fontFamily: 'Outfit', fontSize: 16, fontWeight: '800', fill: '#c4b5fd' }),
      new fabric.Textbox(job.jobDescription, { left: 82, top: bodyTop + 62, width: halfW - 54, fontFamily: 'Inter', fontSize: 16, fill: '#ede9fe', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 55 + halfW + 24, top: bodyTop, width: halfW, height: bodyH, rx: 28, ry: 28, fill: '#221947', stroke: 'rgba(167,139,250,0.35)', strokeWidth: 1.5 }),
      new fabric.IText('🌟 CORE STRENGTHS', { left: 82 + halfW + 24, top: bodyTop + 26, fontFamily: 'Outfit', fontSize: 16, fontWeight: '800', fill: '#c4b5fd' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 82 + halfW + 24, top: bodyTop + 62, width: halfW - 54, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 82 + halfW + 24, top: bodyBot - 108, width: halfW - 54, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '900', fill: '#34d399', tag: 'salary-range' }),
      new fabric.IText(`🤝 ${job.vacancies}`, { left: 82 + halfW + 24, top: bodyBot - 45, fontFamily: 'Outfit', fontSize: 15, fontWeight: '800', fill: '#f0abfc', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 34, rx: 28, ry: 28, fill: '#7c3aed' }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 34) / 2, width: 200, height: 48, rx: 24, ry: 24, fill: '#ffffff', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 182, top: fTop + (fH - 34) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#171130' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 84, top: fTop + (fH - 34) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 84, top: fTop + (fH - 34) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#ede9fe', tag: 'contact-phone' })
    );
  },

  // ========================================================
  // EDUCATION & TRAINING TEMPLATE (Academic Navy & Warm Amber Crest)
  // ========================================================
  buildEducationTraining(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;

    canvas.backgroundColor = '#f8fafc';
    const hdrH = isSq ? 150 : 180;
    canvas.add(
      new fabric.Rect({ left: 0, top: 0, width: W, height: hdrH, fill: '#1e3a8a', selectable: false }),
      new fabric.Rect({ left: 0, top: hdrH, width: W, height: 8, fill: '#f59e0b', selectable: false })
    );
    this.addLogoBadge(canvas, job, 95, hdrH / 2, 68, '#f59e0b', '#0f172a');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 152, top: hdrH / 2 - 26, width: 520, fontFamily: 'Playfair Display', fontSize: 27, fontWeight: '700', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('ACADEMIC FACULTY & LEARNING EXCELLENCE', { left: 152, top: hdrH / 2 + 14, fontFamily: 'Outfit', fontSize: 13, fontWeight: '700', fill: '#fde68a', letterSpacing: 1.5 }),
      new fabric.IText(job.headline || 'FACULTY HIRING', { left: W - 55, top: hdrH / 2, originX: 'right', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#ffffff', tag: 'hiring-headline' })
    );

    const roleTop = hdrH + (isSq ? 24 : 34);
    canvas.add(
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 60, top: roleTop, width: W - 120, textAlign: 'center', fontFamily: 'Playfair Display', fontSize: isSq ? 42 : 48, fontWeight: '700', fill: '#0f172a', lineHeight: 1.12, tag: 'job-title' }),
      new fabric.Textbox(`🎓 ${job.jobType} (${job.workMode})   •   📍 ${job.jobLocation}   •   ⏳ ${job.experience}`, { left: 75, top: roleTop + (isSq ? 105 : 124), width: W - 150, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#1e3a8a', tag: 'job-meta' })
    );

    const bodyTop = roleTop + (isSq ? 150 : 176);
    const fH = isSq ? 130 : 155;
    const bodyBot = H - fH - 32;
    const halfW = (W - 134) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 55, top: bodyTop, width: halfW, height: bodyH, rx: 16, ry: 16, fill: '#ffffff', stroke: '#cbd5e1', strokeWidth: 1.5 }),
      new fabric.IText('CURRICULUM & MISSION', { left: 82, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 14.5, fontWeight: '800', fill: '#1e3a8a' }),
      new fabric.Textbox(job.jobDescription, { left: 82, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Inter', fontSize: 16, fill: '#334155', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 55 + halfW + 24, top: bodyTop, width: halfW, height: bodyH, rx: 16, ry: 16, fill: '#ffffff', stroke: '#cbd5e1', strokeWidth: 1.5 }),
      new fabric.IText('TEACHING SKILLS & STIPEND', { left: 82 + halfW + 24, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 14.5, fontWeight: '800', fill: '#d97706' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 82 + halfW + 24, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#0f172a', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 82 + halfW + 24, top: bodyBot - 108, width: halfW - 54, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '900', fill: '#059669', tag: 'salary-range' }),
      new fabric.IText(`📚 ${job.vacancies}`, { left: 82 + halfW + 24, top: bodyBot - 45, fontFamily: 'Outfit', fontSize: 15, fontWeight: '700', fill: '#1e3a8a', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 32, rx: 16, ry: 16, fill: '#1e3a8a' }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 32) / 2, width: 200, height: 48, rx: 10, ry: 10, fill: '#f59e0b', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 182, top: fTop + (fH - 32) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#0f172a' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 84, top: fTop + (fH - 32) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 84, top: fTop + (fH - 32) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#fde68a', tag: 'contact-phone' })
    );
  },

  // ========================================================
  // HOSPITALITY & HOTEL TEMPLATE (Burgundy & Warm Cream Concierge)
  // ========================================================
  buildHospitalityHotel(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;

    canvas.backgroundColor = '#2b0912';
    canvas.add(new fabric.Rect({ left: 42, top: 42, width: W - 84, height: H - 84, rx: 180, ry: 60, fill: 'transparent', stroke: '#fda4af', strokeWidth: 1.5, selectable: false }));

    this.addLogoBadge(canvas, job, W / 2, 108, 66, '#be123c', '#fff1f2');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 90, top: 158, width: W - 180, textAlign: 'center', fontFamily: 'Playfair Display', fontSize: 26, fontWeight: '700', fill: '#ffe4e6', letterSpacing: 4, tag: 'company-name' }),
      new fabric.IText(job.headline || 'LUXURY HOSPITALITY CAREERS', { left: W / 2, top: 202, originX: 'center', fontFamily: 'Montserrat', fontSize: 13, fontWeight: '800', fill: '#fda4af', letterSpacing: 3, tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 90, top: 236, width: W - 180, textAlign: 'center', fontFamily: 'Playfair Display', fontSize: isSq ? 42 : 48, fontWeight: '700', fill: '#ffffff', lineHeight: 1.14, tag: 'job-title' }),
      new fabric.Textbox(`🏨 ${job.jobLocation}   •   💼 ${job.jobType}   •   ⏳ ${job.experience}`, { left: 90, top: isSq ? 344 : 368, width: W - 180, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '600', fill: '#fecdd3', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 394 : 422;
    const fH = isSq ? 130 : 155;
    const bodyBot = H - fH - 36;
    const halfW = (W - 154) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 66, top: bodyTop, width: halfW, height: bodyH, rx: 20, ry: 20, fill: 'rgba(136,19,55,0.45)', stroke: 'rgba(253,164,175,0.35)', strokeWidth: 1.5 }),
      new fabric.IText('GUEST EXPERIENCE ROLE', { left: 92, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#fda4af' }),
      new fabric.Textbox(job.jobDescription, { left: 92, top: bodyTop + 58, width: halfW - 52, fontFamily: 'Inter', fontSize: 16, fill: '#fff1f2', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 66 + halfW + 22, top: bodyTop, width: halfW, height: bodyH, rx: 20, ry: 20, fill: 'rgba(136,19,55,0.45)', stroke: 'rgba(253,164,175,0.35)', strokeWidth: 1.5 }),
      new fabric.IText('SERVICE EXCELLENCE', { left: 92 + halfW + 22, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 14, fontWeight: '800', fill: '#fda4af' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 92 + halfW + 22, top: bodyTop + 58, width: halfW - 52, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 92 + halfW + 22, top: bodyBot - 108, width: halfW - 52, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '900', fill: '#fde047', tag: 'salary-range' }),
      new fabric.IText(`🛎 ${job.vacancies}`, { left: 92 + halfW + 22, top: bodyBot - 45, fontFamily: 'Outfit', fontSize: 15, fontWeight: '700', fill: '#fecdd3', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 66, top: fTop, width: W - 132, height: fH - 36, rx: 20, ry: 20, fill: '#be123c' }),
      new fabric.Rect({ left: W - 92, top: fTop + (fH - 36) / 2, width: 195, height: 46, rx: 23, ry: 23, fill: '#fff1f2', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 189, top: fTop + (fH - 36) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 14, fontWeight: '900', fill: '#881337' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 94, top: fTop + (fH - 36) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 94, top: fTop + (fH - 36) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#ffe4e6', tag: 'contact-phone' })
    );
  },

  // ========================================================
  // CUSTOMER SUPPORT TEMPLATE (Friendly Sky-Blue Chat Bubbles)
  // ========================================================
  buildCustomerSupport(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;

    canvas.backgroundColor = '#091930';
    canvas.add(new fabric.Rect({ left: 55, top: 44, width: W - 110, height: 100, rx: 32, ry: 32, fill: '#0284c7' }));
    this.addLogoBadge(canvas, job, 114, 94, 58, '#ffffff', '#0284c7');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 164, top: 72, width: 470, fontFamily: 'Outfit', fontSize: 24, fontWeight: '800', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('💬 CUSTOMER SUCCESS & SUPPORT', { left: 164, top: 106, fontFamily: 'Inter', fontSize: 13, fontWeight: '700', fill: '#e0f2fe' }),
      new fabric.IText(job.headline || 'WE ARE HIRING!', { left: W - 82, top: 94, originX: 'right', originY: 'center', fontFamily: 'Outfit', fontSize: 14.5, fontWeight: '800', fill: '#fef08a', tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 60, top: 174, width: W - 120, textAlign: 'center', fontFamily: 'Montserrat', fontSize: isSq ? 42 : 48, fontWeight: '900', fill: '#ffffff', lineHeight: 1.12, tag: 'job-title' }),
      new fabric.Textbox(`📍 ${job.jobLocation}   •   💼 ${job.jobType} (${job.workMode})   •   ⏳ ${job.experience}`, { left: 75, top: isSq ? 284 : 308, width: W - 150, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#7dd3fc', tag: 'job-meta' })
    );

    const chatTop = isSq ? 336 : 368;
    const fH = isSq ? 130 : 155;
    const bodyBot = H - fH - 34;
    const b1H = Math.round((bodyBot - chatTop) * 0.44);

    // Chat Bubble 1 (Role)
    canvas.add(
      new fabric.Rect({ left: 55, top: chatTop, width: W - 160, height: b1H, rx: 28, ry: 28, fill: '#102a4d', stroke: '#38bdf8', strokeWidth: 1.5 }),
      new fabric.IText('💬 HOW YOU WILL HELP CUSTOMERS', { left: 82, top: chatTop + 22, fontFamily: 'Outfit', fontSize: 15, fontWeight: '800', fill: '#38bdf8' }),
      new fabric.Textbox(job.jobDescription, { left: 82, top: chatTop + 56, width: W - 216, fontFamily: 'Inter', fontSize: 16, fill: '#e0f2fe', lineHeight: 1.48, tag: 'job-desc' })
    );

    // Chat Bubble 2 (Skills & Salary, right-aligned reply style)
    const b2Top = chatTop + b1H + 20;
    const b2H = bodyBot - b2Top;
    canvas.add(
      new fabric.Rect({ left: 105, top: b2Top, width: W - 160, height: b2H, rx: 28, ry: 28, fill: '#1e1b4b', stroke: '#818cf8', strokeWidth: 1.5 }),
      new fabric.IText('🎧 SKILLS & BENEFITS', { left: 132, top: b2Top + 22, fontFamily: 'Outfit', fontSize: 15, fontWeight: '800', fill: '#a5b4fc' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 132, top: b2Top + 56, width: 460, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 620, top: b2Top + 56, width: 340, fontFamily: 'Montserrat', fontSize: 23, fontWeight: '900', fill: '#34d399', tag: 'salary-range' }),
      new fabric.IText(`🙌 ${job.vacancies}`, { left: 620, top: b2Top + 130, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '800', fill: '#fde047', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 34, rx: 24, ry: 24, fill: '#0284c7' }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 34) / 2, width: 200, height: 48, rx: 24, ry: 24, fill: '#ffffff', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 182, top: fTop + (fH - 34) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#091930' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 84, top: fTop + (fH - 34) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 84, top: fTop + (fH - 34) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fill: '#e0f2fe', tag: 'contact-phone' })
    );
  },

  // ========================================================
  // ENGINEERING TEMPLATE (Technical Blueprint CAD Grid)
  // ========================================================
  buildEngineeringTech(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;

    canvas.backgroundColor = '#072236';
    for (let x = 120; x < W; x += 160) {
      canvas.add(new fabric.Line([x, 30, x, H - 30], { stroke: 'rgba(34,211,238,0.08)', strokeWidth: 1, selectable: false }));
    }
    for (let y = 120; y < H; y += 160) {
      canvas.add(new fabric.Line([30, y, W - 30, y], { stroke: 'rgba(34,211,238,0.08)', strokeWidth: 1, selectable: false }));
    }
    canvas.add(new fabric.Rect({ left: 36, top: 36, width: W - 72, height: H - 72, fill: 'transparent', stroke: '#22d3ee', strokeWidth: 2, selectable: false }));

    this.addLogoBadge(canvas, job, 102, 100, 62, '#0284c7', '#ffffff');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 156, top: 76, width: 470, fontFamily: 'Space Grotesk', fontSize: 25, fontWeight: '800', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('BLUEPRINT SPEC // SYSTEMS & HARDWARE ENGINEERING', { left: 156, top: 112, fontFamily: 'Courier New', fontSize: 12.5, fontWeight: '700', fill: '#22d3ee' }),
      new fabric.IText(job.headline || 'ENGINEERING HIRE', { left: W - 64, top: 100, originX: 'right', originY: 'center', fontFamily: 'Courier New', fontSize: 14.5, fontWeight: '800', fill: '#fde047', tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 64, top: 170, width: W - 128, fontFamily: 'Montserrat', fontSize: isSq ? 42 : 50, fontWeight: '900', fill: '#ffffff', lineHeight: 1.1, tag: 'job-title' }),
      new fabric.Textbox(`[LOC: ${job.jobLocation}]  [MODE: ${job.workMode}]  [EXP: ${job.experience}]`, { left: 64, top: isSq ? 280 : 306, width: W - 128, fontFamily: 'Courier New', fontSize: 15, fontWeight: '700', fill: '#67e8f9', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 335 : 368;
    const fH = isSq ? 130 : 155;
    const bodyBot = H - fH - 42;
    const halfW = (W - 150) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 64, top: bodyTop, width: halfW, height: bodyH, fill: 'rgba(8,47,73,0.75)', stroke: '#22d3ee', strokeWidth: 1.5 }),
      new fabric.IText('SPEC 01: ARCHITECTURE', { left: 88, top: bodyTop + 22, fontFamily: 'Courier New', fontSize: 14, fontWeight: '800', fill: '#22d3ee' }),
      new fabric.Textbox(job.jobDescription, { left: 88, top: bodyTop + 56, width: halfW - 48, fontFamily: 'Inter', fontSize: 16, fill: '#e0f2fe', lineHeight: 1.48, tag: 'job-desc' }),
      new fabric.Rect({ left: 64 + halfW + 22, top: bodyTop, width: halfW, height: bodyH, fill: 'rgba(8,47,73,0.75)', stroke: '#22d3ee', strokeWidth: 1.5 }),
      new fabric.IText('SPEC 02: TECHNICAL STACK', { left: 88 + halfW + 22, top: bodyTop + 22, fontFamily: 'Courier New', fontSize: 14, fontWeight: '800', fill: '#22d3ee' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 88 + halfW + 22, top: bodyTop + 56, width: halfW - 48, fontFamily: 'Courier New', fontSize: 15, fontWeight: '700', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 88 + halfW + 22, top: bodyBot - 108, width: halfW - 48, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '900', fill: '#34d399', tag: 'salary-range' }),
      new fabric.IText(`⚙ ${job.vacancies}`, { left: 88 + halfW + 22, top: bodyBot - 45, fontFamily: 'Courier New', fontSize: 15, fontWeight: '800', fill: '#fde047', tag: 'num-vacancies' })
    );

    const fTop = H - fH - 12;
    canvas.add(
      new fabric.Rect({ left: 64, top: fTop, width: W - 128, height: fH - 42, fill: '#0891b2', stroke: '#22d3ee', strokeWidth: 1.5 }),
      new fabric.Rect({ left: W - 88, top: fTop + (fH - 42) / 2, width: 195, height: 46, fill: '#072236', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 185, top: fTop + (fH - 42) / 2, originX: 'center', originY: 'center', fontFamily: 'Courier New', fontSize: 15, fontWeight: '900', fill: '#22d3ee' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 90, top: fTop + (fH - 42) / 2 - 20, width: W - 340, fontFamily: 'Courier New', fontSize: 17.5, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 90, top: fTop + (fH - 42) / 2 + 12, fontFamily: 'Courier New', fontSize: 15, fill: '#cffafe', tag: 'contact-phone' })
    );
  },

  // ========================================================
  // FRESHERS HIRING TEMPLATE (Vibrant Campus & Grad Drive)
  // ========================================================
  buildFreshersHiring(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;

    canvas.backgroundColor = '#1e1b4b';
    canvas.add(new fabric.Rect({ left: 52, top: 44, width: W - 104, height: 102, rx: 24, ry: 24, fill: '#312e81', stroke: '#34d399', strokeWidth: 2 }));
    this.addLogoBadge(canvas, job, 114, 95, 62, '#10b981', '#064e3b');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 168, top: 72, width: 450, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '900', fill: '#ffffff', tag: 'company-name' }),
      new fabric.IText('🎓 GRADUATE & CAMPUS TALENT DRIVE', { left: 168, top: 106, fontFamily: 'Outfit', fontSize: 13, fontWeight: '700', fill: '#6ee7b7' }),
      new fabric.Rect({ left: W - 78, top: 95, width: 210, height: 42, rx: 21, ry: 21, fill: '#10b981', originX: 'right', originY: 'center' }),
      new fabric.IText(job.headline || 'FRESHERS WELCOME!', { left: W - 183, top: 95, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 13, fontWeight: '900', fill: '#064e3b', tag: 'hiring-headline' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 60, top: 180, width: W - 120, textAlign: 'center', fontFamily: 'Montserrat', fontSize: isSq ? 42 : 50, fontWeight: '900', fill: '#ffffff', lineHeight: 1.12, tag: 'job-title' }),
      new fabric.Textbox(`📍 ${job.jobLocation}   •   💼 ${job.jobType} (${job.workMode})   •   🎓 ${job.experience}`, { left: 75, top: isSq ? 290 : 316, width: W - 150, textAlign: 'center', fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#a5b4fc', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 344 : 378;
    const fH = isSq ? 130 : 155;
    const bodyBot = H - fH - 34;
    const halfW = (W - 134) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 55, top: bodyTop, width: halfW, height: bodyH, rx: 22, ry: 22, fill: '#282466', stroke: '#818cf8', strokeWidth: 1.5 }),
      new fabric.IText('🌱 LAUNCH YOUR CAREER', { left: 82, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#34d399' }),
      new fabric.Textbox(job.jobDescription, { left: 82, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Inter', fontSize: 16, fill: '#e0e7ff', lineHeight: 1.5, tag: 'job-desc' }),
      new fabric.Rect({ left: 55 + halfW + 24, top: bodyTop, width: halfW, height: bodyH, rx: 22, ry: 22, fill: '#282466', stroke: '#34d399', strokeWidth: 1.5 }),
      new fabric.IText('✨ WHAT YOU BRING', { left: 82 + halfW + 24, top: bodyTop + 24, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '800', fill: '#34d399' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 82 + halfW + 24, top: bodyTop + 58, width: halfW - 54, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '600', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 82 + halfW + 24, top: bodyBot - 108, width: halfW - 54, fontFamily: 'Montserrat', fontSize: 24, fontWeight: '900', fill: '#fde047', tag: 'salary-range' }),
      new fabric.IText(`🎉 ${job.vacancies}`, { left: 82 + halfW + 24, top: bodyBot - 45, fontFamily: 'Outfit', fontSize: 15, fontWeight: '800', fill: '#6ee7b7', tag: 'num-vacancies' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 55, top: fTop, width: W - 110, height: fH - 34, rx: 22, ry: 22, fill: '#10b981' }),
      new fabric.Rect({ left: W - 82, top: fTop + (fH - 34) / 2, width: 200, height: 48, rx: 24, ry: 24, fill: '#1e1b4b', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY NOW →', { left: W - 182, top: fTop + (fH - 34) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#ffffff' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 84, top: fTop + (fH - 34) / 2 - 20, width: W - 340, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#064e3b', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 84, top: fTop + (fH - 34) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '700', fill: '#065f46', tag: 'contact-phone' })
    );
  },

  // ========================================================
  // URGENT HIRING TEMPLATE (Crimson & Amber Immediate Joiners Alert)
  // ========================================================
  buildUrgentHiring(editor, job) {
    const canvas = editor.canvas;
    const W = editor.baseWidth;
    const H = editor.baseHeight;
    const isSq = H < 1150;

    canvas.backgroundColor = '#160608';
    canvas.add(
      new fabric.Rect({ left: 0, top: 0, width: W, height: 56, fill: '#dc2626', selectable: false }),
      new fabric.IText('⚡ URGENT HIRING — IMMEDIATE INTERVIEWS THIS WEEK ⚡', { left: W / 2, top: 28, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 16, fontWeight: '900', fill: '#ffffff', letterSpacing: 2, tag: 'hiring-headline' })
    );

    this.addLogoBadge(canvas, job, 108, 122, 64, '#f59e0b', '#160608');
    canvas.add(
      new fabric.Textbox(job.companyName.toUpperCase(), { left: 162, top: 100, width: 520, fontFamily: 'Montserrat', fontSize: 26, fontWeight: '900', fill: '#fde047', tag: 'company-name' }),
      new fabric.IText(`PRIORITY ROLE • ${job.vacancies}`, { left: 162, top: 134, fontFamily: 'Outfit', fontSize: 14, fontWeight: '800', fill: '#fca5a5', tag: 'num-vacancies' }),
      new fabric.Textbox(job.jobTitle.toUpperCase(), { left: 58, top: 192, width: W - 116, fontFamily: 'Montserrat', fontSize: isSq ? 44 : 52, fontWeight: '900', fill: '#ffffff', lineHeight: 1.1, tag: 'job-title' }),
      new fabric.Rect({ left: 58, top: isSq ? 306 : 332, width: W - 116, height: 48, rx: 10, ry: 10, fill: '#2c0b10', stroke: '#ef4444', strokeWidth: 1.5 }),
      new fabric.Textbox(`📍 ${job.jobLocation}   |   💼 ${job.jobType} (${job.workMode})   |   ⏳ ${job.experience}`, { left: 78, top: isSq ? 320 : 346, width: W - 156, fontFamily: 'Outfit', fontSize: 16, fontWeight: '700', fill: '#fecaca', tag: 'job-meta' })
    );

    const bodyTop = isSq ? 378 : 406;
    const fH = isSq ? 130 : 155;
    const bodyBot = H - fH - 34;
    const halfW = (W - 138) / 2;
    const bodyH = bodyBot - bodyTop;

    canvas.add(
      new fabric.Rect({ left: 58, top: bodyTop, width: halfW, height: bodyH, rx: 16, ry: 16, fill: '#24090d', stroke: '#ef4444', strokeWidth: 1.5 }),
      new fabric.IText('🔥 ROLE SUMMARY', { left: 84, top: bodyTop + 22, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#fbbf24' }),
      new fabric.Textbox(job.jobDescription, { left: 84, top: bodyTop + 56, width: halfW - 52, fontFamily: 'Inter', fontSize: 16, fill: '#fee2e2', lineHeight: 1.48, tag: 'job-desc' }),
      new fabric.Rect({ left: 58 + halfW + 22, top: bodyTop, width: halfW, height: bodyH, rx: 16, ry: 16, fill: '#24090d', stroke: '#f59e0b', strokeWidth: 1.5 }),
      new fabric.IText('⚡ MUST-HAVE SKILLS', { left: 84 + halfW + 22, top: bodyTop + 22, fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#f59e0b' }),
      new fabric.Textbox(this.formatSkills(job.skills), { left: 84 + halfW + 22, top: bodyTop + 56, width: halfW - 52, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '700', fill: '#ffffff', lineHeight: 1.38, tag: 'skills-list' }),
      new fabric.Textbox(job.salaryRange, { left: 84 + halfW + 22, top: bodyBot - 105, width: halfW - 52, fontFamily: 'Montserrat', fontSize: 25, fontWeight: '900', fill: '#fde047', tag: 'salary-range' })
    );

    const fTop = H - fH;
    canvas.add(
      new fabric.Rect({ left: 58, top: fTop, width: W - 116, height: fH - 34, rx: 18, ry: 18, fill: '#dc2626' }),
      new fabric.Rect({ left: W - 84, top: fTop + (fH - 34) / 2, width: 215, height: 50, rx: 12, ry: 12, fill: '#fde047', originX: 'right', originY: 'center' }),
      new fabric.IText('APPLY TODAY →', { left: W - 191, top: fTop + (fH - 34) / 2, originX: 'center', originY: 'center', fontFamily: 'Montserrat', fontSize: 15, fontWeight: '900', fill: '#160608' }),
      new fabric.Textbox(`✉ ${job.email}`, { left: 86, top: fTop + (fH - 34) / 2 - 20, width: W - 350, fontFamily: 'Outfit', fontSize: 18, fontWeight: '800', fill: '#ffffff', tag: 'contact-email' }),
      new fabric.IText(`📞 ${job.phone}`, { left: 86, top: fTop + (fH - 34) / 2 + 12, fontFamily: 'Outfit', fontSize: 15.5, fontWeight: '700', fill: '#fee2e2', tag: 'contact-phone' })
    );
  },

};

// Global export
window.PosterTemplates = PosterTemplates;
