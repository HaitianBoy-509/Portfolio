/* ============================================
   Portfolio — Interactions JS + i18n
   ============================================ */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const translations = {
    fr: {
      'meta.title': 'Vernens Charles | Portfolio',
      'meta.description': 'Portfolio de Vernens Charles — Développeur web junior, à la recherche d\'un stage en informatique pour l\'hiver 2027.',
      'nav.parcours': 'Parcours',
      'nav.about': 'À propos',
      'nav.experience': 'Expérience',
      'nav.projects': 'Projets',
      'nav.skills': 'Compétences',
      'nav.certifications': 'Certifications',
      'nav.contact': 'Me contacter',
      'nav.menuOpen': 'Ouvrir le menu',
      'nav.langSwitch': 'Passer en anglais',
      'nav.themeDark': 'Activer le mode sombre',
      'nav.themeLight': 'Activer le mode clair',
      'hero.eyebrow': '<span class="eyebrow-dot" aria-hidden="true"></span><span class="eyebrow-copy">Étudiant en informatique · <strong>Université de Sherbrooke</strong></span>',
      'hero.title': '<span class="accent">Vernens Charles</span>',
      'hero.lead': 'Étudiant en informatique passionné par l\'innovation et les nouvelles technologies, je conçois des solutions numériques modernes pour transformer les idées en projets concrets. Curieux, créatif et motivé, j\'aime relever de nouveaux défis et apprendre continuellement.',
      'hero.btnProjects': 'Voir mes projets',
      'hero.btnContact': 'Me contacter →',
      'hero.metaProjects': 'projets mis en avant',
      'hero.metaTech': 'technologies maîtrisées',
      'hero.metaYear': 'année en cours',
      'hero.badge': 'Promotion UdeS 2027',
      'hero.scroll': 'Faire défiler',
      'hero.photoAlt': 'Photo de profil de Vernens Charles',
      'about.title': 'Centre d\'aide en informatique',
      'about.sub': 'Mon rôle à l\'Université de Sherbrooke.',
      'about.p1': 'Je suis le coordonnateur du centre d\'aide en informatique de l\'Université de Sherbrooke et j\'accompagne l\'équipe des tuteurs et veille à ce que chaque étudiant reçoive le soutien dont il a besoin.',
      'about.photoAlt': 'Vernens Charles avec l\'équipe du centre d\'aide en informatique',
      'parcours.title': 'Parcours',
      'parcours.sub': 'Mon cheminement académique.',
      'experience.title': 'Expérience',
      'experience.sub': 'Mes stages et engagements.',
      'exp1.date': 'En cours',
      'exp1.title': 'Baccalauréat en informatique',
      'exp1.org': 'Université de Sherbrooke, Québec',
      'path2.date': 'Août 2022 — mai 2023',
      'path2.title': 'Certificat préparatoire aux programmes de 1er cycle',
      'path2.org': 'Université de Sherbrooke',
      'exp2.date': 'Mai — Août 2026',
      'exp2.title': 'Stage — Automatisation Microsoft',
      'exp2.org': 'Strateginc Groupe Financier, Saint-Bruno-de-Montarville',
      'exp2.desc': 'Automatisation des processus métier de l\'entreprise via l\'écosystème Microsoft. Analyse des flux existants, conception de solutions d\'automatisation et amélioration de l\'efficacité opérationnelle.',
      'exp3.date': 'Janv. — Avr. 2026 · Sept. — Déc. 2026',
      'exp3.title': 'Tuteur — Centre d\'aide en informatique',
      'exp3.org': 'Centre d\'entraide à l\'étude en informatique · Université de Sherbrooke',
      'exp3.desc': 'Accompagnement d\'étudiants en programmation et concepts informatiques. Première session de janvier à avril 2026 (formation institutionnelle et attestation), puis reprise du poste de septembre à décembre 2026.',
      'exp3.cert': 'Voir l\'attestation →',
      'exp4.date': 'Sept. — Déc. 2025',
      'exp4.title': 'Stage — Amélioration UX web',
      'exp4.org': 'Fundación Biosfera',
      'exp4.desc': 'Amélioration de l\'expérience utilisateur (UX) du site web : audit de l\'interface, analyse des parcours utilisateurs et recommandations concrètes pour moderniser le site et faciliter les collaborations internationales.',
      'projects.title': 'Projets',
      'projects.sub': 'Quelques réalisations qui illustrent ce que je sais faire.',
      'proj1.tag': 'Personnel · Mars 2026',
      'proj1.desc': 'Tracker d\'habitudes minimaliste pour rester constant et discipliné. Design épuré, suivi quotidien et gamification (streaks, points, roue de récompenses). Version démo publiée sur GitHub — version finale en cours de développement.',
      'proj1.alt': 'Capture d\'écran de l\'application Habit Tracker',
      'proj2.tag': 'Personnel · Avril 2026',
      'proj2.desc': 'Application mobile fitness développée avec .NET MAUI. Calcul et structuration de séances selon des objectifs précis — force, hypertrophie ou endurance — avec timer de séance et plans d\'entraînement détaillés. Version démo publiée sur GitHub — version finale en cours de développement.',
      'proj2.alt': 'Capture d\'écran de l\'application Workout Calculator',
      'proj3.title': 'AI Career',
      'proj3.desc': 'Plateforme web destinée aux étudiants pour optimiser leurs candidatures de stage. Elle permet d\'analyser et d\'adapter un CV selon une offre, de générer des lettres de motivation ciblées, et de suivre les indicateurs clés (score ATS, taux de correspondance).',
      'proj3.alt': 'Capture d\'écran du tableau de bord AI Career',
      'proj3.githubAria': 'Voir le projet AI Career sur GitHub',
      'proj4.title': 'Quartier Sainte-Anne',
      'proj4.desc': 'Prototype de jeu de survie en monde ouvert, dans un quartier fictif inspiré d\'Haïti. Le joueur vise, tire, ramasse des munitions et conduit pour tenir le plus longtemps possible. Réalisé dans le navigateur avec Three.js.',
      'proj4.alt': 'Capture du jeu Quartier Sainte-Anne',
      'proj4.githubAria': 'Voir le projet Quartier Sainte-Anne sur GitHub',
      'proj4.play': 'Jouer',
      'proj4.playHint': 'Lancer le jeu dans le navigateur',
      'skills.title': 'Compétences',
      'skills.sub': 'Outils et technologies que j\'utilise au quotidien.',
      'certifications.title': 'Certifications',
      'certifications.sub': 'Badges vérifiables que j\'ai obtenus en formation.',
      'cert.label': 'Certification',
      'cert.verify': 'Vérifier le badge',
      'cert.labelLearn': 'Accomplissement',
      'cert.verifyLearn': 'Vérifier l\'accomplissement',
      'cert1.title': 'Introduction to Cybersecurity',
      'cert1.issuer': 'Cisco Networking Academy',
      'cert1.badgeAlt': 'Badge Cisco — Introduction to Cybersecurity',
      'cert2.title': 'Get started building with Power BI',
      'cert2.issuer': 'Microsoft',
      'cert2.badgeAlt': 'Badge Microsoft Learn — Power BI',
      'cert3.title': 'Create a multi-platform app with .NET MAUI',
      'cert3.issuer': 'Microsoft',
      'cert3.badgeAlt': 'Badge Microsoft Learn — .NET MAUI',
      'cert4.title': 'AI Fundamentals: Foundations for Understanding AI',
      'cert4.issuer': 'IBM SkillsBuild',
      'cert4.badgeAlt': 'Badge IBM SkillsBuild — AI Fundamentals',
      'contact.title': 'Me contacter',
      'contact.sub': 'Une question, un projet ou une opportunité ? Écrivez-moi — je vous réponds dès que possible.',
      'contact.nameLabel': 'Votre nom',
      'contact.emailLabel': 'Votre e-mail',
      'contact.messageLabel': 'Votre message',
      'contact.namePlaceholder': 'Comment vous appelez-vous ?',
      'contact.emailPlaceholder': 'Quelle est votre adresse e-mail ?',
      'contact.messagePlaceholder': 'Que souhaitez-vous me dire ?',
      'contact.submit': 'Envoyer',
      'contact.techLabel': 'Réseau actif',
      'contact.success': 'Merci. Votre client mail va s\'ouvrir pour envoyer le message.',
      'contact.errorRequired': 'Veuillez remplir tous les champs.',
      'contact.errorEmail': 'Veuillez entrer une adresse e-mail valide.',
      'contact.linkedin': 'LinkedIn',
      'contact.github': 'GitHub',
      'footer.rights': 'Tous droits réservés.',
      'footer.top': 'Retour en haut ↑',
    },
    en: {
      'meta.title': 'Vernens Charles | Portfolio',
      'meta.description': 'Portfolio of Vernens Charles — Junior Web Developer seeking a computer science internship for Winter 2027.',
      'nav.parcours': 'Education',
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.skills': 'Skills',
      'nav.certifications': 'Certifications',
      'nav.contact': 'Contact me',
      'nav.menuOpen': 'Open menu',
      'nav.langSwitch': 'Switch to French',
      'nav.themeDark': 'Enable dark mode',
      'nav.themeLight': 'Enable light mode',
      'hero.eyebrow': '<span class="eyebrow-dot" aria-hidden="true"></span><span class="eyebrow-copy">Computer science student · <strong>Université de Sherbrooke</strong></span>',
      'hero.title': '<span class="accent">Vernens Charles</span>',
      'hero.lead': 'As a computer science student passionate about innovation and new technologies, I design modern digital solutions that turn ideas into real projects. Curious, creative, and driven, I enjoy new challenges and continuous learning.',
      'hero.btnProjects': 'View my projects',
      'hero.btnContact': 'Contact me →',
      'hero.metaProjects': 'featured projects',
      'hero.metaTech': 'technologies mastered',
      'hero.metaYear': 'current year',
      'hero.badge': 'Promotion UdeS 2027',
      'hero.scroll': 'Scroll down',
      'hero.photoAlt': 'Profile photo of Vernens Charles',
      'about.title': 'Computer Science Help Center',
      'about.sub': 'My role at the Université de Sherbrooke.',
      'about.p1': 'I am the coordinator of the Université de Sherbrooke computer science help center. I support the tutor team and work to ensure every student gets the support they need.',
      'about.photoAlt': 'Vernens Charles with the computer science help center team',
      'parcours.title': 'Education',
      'parcours.sub': 'My academic path.',
      'experience.title': 'Experience',
      'experience.sub': 'My internships and roles.',
      'exp1.date': 'In progress',
      'exp1.title': 'Bachelor\'s in Computer Science',
      'exp1.org': 'Université de Sherbrooke, Quebec',
      'path2.date': 'Aug. 2022 — May 2023',
      'path2.title': 'Preparatory certificate for undergraduate programs',
      'path2.org': 'Université de Sherbrooke',
      'exp2.date': 'May — Aug. 2026',
      'exp2.title': 'Internship — Microsoft Automation',
      'exp2.org': 'Strateginc Groupe Financier, Saint-Bruno-de-Montarville',
      'exp2.desc': 'Business process automation using the Microsoft ecosystem. Analysis of existing workflows, design of automation solutions, and improved operational efficiency.',
      'exp3.date': 'Jan. — Apr. 2026 · Sep. — Dec. 2026',
      'exp3.title': 'Tutor — Computer Science Help Center',
      'exp3.org': 'Computer Science Study Help Center · Université de Sherbrooke',
      'exp3.desc': 'Supported students with programming and computer science concepts. First session from January to April 2026 (institutional training and certificate), then returned to the same role from September to December 2026.',
      'exp3.cert': 'View certificate →',
      'exp4.date': 'Sep. — Dec. 2025',
      'exp4.title': 'Internship — Web UX Improvement',
      'exp4.org': 'Fundación Biosfera',
      'exp4.desc': 'Improved the website user experience (UX): interface audit, user journey analysis, and concrete recommendations to modernize the site and support international partnerships.',
      'projects.title': 'Projects',
      'projects.sub': 'A few projects that showcase what I can do.',
      'proj1.tag': 'Personal · Mar. 2026',
      'proj1.desc': 'Minimalist habit tracker to stay consistent and disciplined. Clean design, daily tracking, and gamification (streaks, points, reward wheel). Demo published on GitHub — final version in development.',
      'proj1.alt': 'Screenshot of the Habit Tracker application',
      'proj2.tag': 'Personal · Apr. 2026',
      'proj2.desc': 'Fitness mobile app built with .NET MAUI. Calculates and structures workouts based on specific goals — strength, hypertrophy, or endurance — with a session timer and detailed training plans. Demo published on GitHub — final version in development.',
      'proj2.alt': 'Screenshot of the Workout Calculator application',
      'proj3.title': 'AI Career',
      'proj3.desc': 'Web platform designed for students to strengthen internship applications. It analyzes and adapts a résumé to a job posting, generates targeted cover letters, and tracks key metrics such as ATS score and match rate.',
      'proj3.alt': 'Screenshot of the AI Career dashboard',
      'proj3.githubAria': 'View the AI Career project on GitHub',
      'proj4.title': 'Quartier Sainte-Anne',
      'proj4.desc': 'Open-world survival prototype set in a fictional neighborhood inspired by Haiti. The player aims, shoots, picks up ammo, and drives to last as long as possible. Built in the browser with Three.js.',
      'proj4.alt': 'Screenshot of the Quartier Sainte-Anne game',
      'proj4.githubAria': 'View the Quartier Sainte-Anne project on GitHub',
      'proj4.play': 'Play',
      'proj4.playHint': 'Launch the game in your browser',
      'skills.title': 'Skills',
      'skills.sub': 'Tools and technologies I use day to day.',
      'certifications.title': 'Certifications',
      'certifications.sub': 'Verifiable badges earned through training.',
      'cert.label': 'Certification',
      'cert.verify': 'Verify badge',
      'cert.labelLearn': 'Achievement',
      'cert.verifyLearn': 'View achievement',
      'cert1.title': 'Introduction to Cybersecurity',
      'cert1.issuer': 'Cisco Networking Academy',
      'cert1.badgeAlt': 'Cisco badge — Introduction to Cybersecurity',
      'cert2.title': 'Get started building with Power BI',
      'cert2.issuer': 'Microsoft',
      'cert2.badgeAlt': 'Microsoft Learn badge — Power BI',
      'cert3.title': 'Create a multi-platform app with .NET MAUI',
      'cert3.issuer': 'Microsoft',
      'cert3.badgeAlt': 'Microsoft Learn badge — .NET MAUI',
      'cert4.title': 'AI Fundamentals: Foundations for Understanding AI',
      'cert4.issuer': 'IBM SkillsBuild',
      'cert4.badgeAlt': 'IBM SkillsBuild badge — AI Fundamentals',
      'contact.title': 'Contact me',
      'contact.sub': 'Have a question, a project, or an opportunity? Send me an email — I will get back to you as soon as I can.',
      'contact.nameLabel': 'Your name',
      'contact.emailLabel': 'Your email',
      'contact.messageLabel': 'Your message',
      'contact.namePlaceholder': 'What is your name?',
      'contact.emailPlaceholder': 'What is your email address?',
      'contact.messagePlaceholder': 'What would you like to tell me?',
      'contact.submit': 'Send',
      'contact.techLabel': 'Live network',
      'contact.success': 'Thanks! Your email client will open to send the message.',
      'contact.errorRequired': 'Please fill in all fields.',
      'contact.errorEmail': 'Please enter a valid email address.',
      'contact.linkedin': 'LinkedIn',
      'contact.github': 'GitHub',
      'footer.rights': 'All rights reserved.',
      'footer.top': 'Back to top ↑',
    },
  };

  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const langToggle = document.getElementById('langToggle');
  const themeToggle = document.getElementById('themeToggle');
  const yearEl = document.getElementById('year');
  const portrait = document.getElementById('portrait');
  const metaDescription = document.querySelector('meta[name="description"]');

  let currentLang = localStorage.getItem('lang') || 'fr';
  let currentTheme = localStorage.getItem('theme') || 'light';

  const t = (key) => translations[currentLang][key] || translations.fr[key] || key;

  const setLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang][key] !== undefined) {
        el.textContent = translations[lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (translations[lang][key] !== undefined) {
        el.innerHTML = translations[lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (translations[lang][key] !== undefined) {
        el.setAttribute('alt', translations[lang][key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (translations[lang][key] !== undefined) {
        el.setAttribute('aria-label', translations[lang][key]);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations[lang][key] !== undefined) {
        el.setAttribute('placeholder', translations[lang][key]);
      }
    });

    document.title = t('meta.title');
    if (metaDescription) metaDescription.setAttribute('content', t('meta.description'));

    if (langToggle) {
      langToggle.textContent = lang === 'fr' ? 'EN' : 'FR';
      langToggle.setAttribute('aria-label', t('nav.langSwitch'));
    }

    if (menuToggle) {
      menuToggle.setAttribute('aria-label', t('nav.menuOpen'));
    }

    updateThemeToggleLabel();
  };

  const updateThemeToggleLabel = () => {
    if (!themeToggle) return;
    const key = currentTheme === 'dark' ? 'nav.themeLight' : 'nav.themeDark';
    themeToggle.setAttribute('aria-label', t(key));
    themeToggle.setAttribute('data-i18n-aria', key);
  };

  const setTheme = (theme) => {
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    updateThemeToggleLabel();
  };

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const onScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 8) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (menuToggle && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle('open', open);
      menuToggle.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', () => {
      setMenu(!navLinks.classList.contains('open'));
    });

    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMenu(false));
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      setLanguage(currentLang === 'fr' ? 'en' : 'fr');
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  setTheme(currentTheme);
  setLanguage(currentLang);

  // Reveal au scroll
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
  );

  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in-view'));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
  }

  // Icônes de compétences : lumières au clic
  const spawnSkillSparks = (badge) => {
    if (prefersReducedMotion) return;
    const rect = badge.getBoundingClientRect();
    const count = 10;
    for (let i = 0; i < count; i += 1) {
      const spark = document.createElement('span');
      spark.className = 'skill-spark';
      const angle = (Math.PI * 2 * i) / count;
      const dist = 28 + Math.random() * 26;
      spark.style.left = `${rect.width / 2 - 3}px`;
      spark.style.top = `${rect.height / 2 - 3}px`;
      spark.style.setProperty('--sx', `${Math.cos(angle) * dist}px`);
      spark.style.setProperty('--sy', `${Math.sin(angle) * dist}px`);
      badge.appendChild(spark);
      spark.addEventListener('animationend', () => spark.remove());
    }
  };

  document.querySelectorAll('.skill-badge').forEach((badge) => {
    badge.addEventListener('click', () => {
      badge.classList.remove('is-lit');
      void badge.offsetWidth;
      badge.classList.add('is-lit');
      spawnSkillSparks(badge);
      window.setTimeout(() => badge.classList.remove('is-lit'), 700);
    });
  });

  // Parallaxe portrait
  if (portrait && !prefersReducedMotion) {
    const visual = portrait.closest('.hero-visual');
    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const animatePortrait = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      portrait.style.transform = `rotateY(${currentX * 0.035}deg) rotateX(${-currentY * 0.025}deg) translate3d(${currentX * 0.015}px, ${currentY * 0.015}px, 0)`;
      rafId = requestAnimationFrame(animatePortrait);
    };

    const onMove = (e) => {
      const rect = (visual || portrait).getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      targetX = e.clientX - cx;
      targetY = e.clientY - cy;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    if (visual) visual.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animatePortrait);

    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  // Lien de navigation actif
  const sections = [...document.querySelectorAll('main section[id]')];
  const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];

  if (sections.length && navAnchors.length) {
    const setActive = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0]?.id;
      for (const section of sections) {
        if (section.offsetTop <= y) current = section.id;
      }
      navAnchors.forEach((a) => {
        const match = a.getAttribute('href') === `#${current}`;
        a.classList.toggle('is-active', match && !a.classList.contains('nav-cta'));
      });
    };
    setActive();
    window.addEventListener('scroll', setActive, { passive: true });
  }

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const EMAIL_TO = 'chav1301@usherbrooke.ca';

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName');
      const email = document.getElementById('contactEmail');
      const message = document.getElementById('contactMessage');
      const fields = [name, email, message];
      fields.forEach((el) => el.classList.remove('is-invalid'));

      const showStatus = (key, isError) => {
        if (!formStatus) return;
        formStatus.hidden = false;
        formStatus.textContent = t(key);
        formStatus.style.color = isError ? '#ef4444' : 'var(--success)';
      };

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        fields.forEach((el) => {
          if (!el.value.trim()) el.classList.add('is-invalid');
        });
        showStatus('contact.errorRequired', true);
        return;
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!emailOk) {
        email.classList.add('is-invalid');
        showStatus('contact.errorEmail', true);
        return;
      }

      const subject = encodeURIComponent(`Portfolio — ${name.value.trim()}`);
      const body = encodeURIComponent(
        `${message.value.trim()}\n\n— ${name.value.trim()}\n${email.value.trim()}`
      );
      window.location.href = `mailto:${EMAIL_TO}?subject=${subject}&body=${body}`;
      showStatus('contact.success', false);
    });
  }

  const initContactTech = () => {
    const canvas = document.getElementById('contactTechCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const logicalW = 400;
    const logicalH = 340;
    canvas.width = Math.floor(logicalW * dpr);
    canvas.height = Math.floor(logicalH * dpr);
    ctx.scale(dpr, dpr);

    const nodeCount = 28;
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: 24 + Math.random() * (logicalW - 48),
      y: 20 + Math.random() * (logicalH - 40),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      pulse: Math.random() * Math.PI * 2,
    }));

  const palette = {
      line: 'rgba(56, 189, 248, 0.22)',
      lineHot: 'rgba(96, 165, 250, 0.45)',
      node: '#60a5fa',
      glow: 'rgba(37, 99, 235, 0.35)',
      grid: 'rgba(148, 163, 184, 0.05)',
    };

    const drawGrid = () => {
      const step = 22;
      ctx.strokeStyle = palette.grid;
      ctx.lineWidth = 1;
      for (let x = 0; x <= logicalW; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, logicalH);
        ctx.stroke();
      }
      for (let y = 0; y <= logicalH; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(logicalW, y);
        ctx.stroke();
      }
    };

    let visible = true;
    let rafId = 0;
    let t0 = performance.now();

    const draw = (now) => {
      rafId = requestAnimationFrame(draw);
      if (!visible) return;

      const dt = Math.min((now - t0) / 1000, 0.05);
      t0 = now;

      ctx.clearRect(0, 0, logicalW, logicalH);
      drawGrid();

      if (!reduceMotion) {
        nodes.forEach((n) => {
          n.x += n.vx * dt * 60;
          n.y += n.vy * dt * 60;
          if (n.x < 16 || n.x > logicalW - 16) n.vx *= -1;
          if (n.y < 14 || n.y > logicalH - 14) n.vy *= -1;
          n.pulse += dt * 2.4;
        });
      }

      const maxDist = 105;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > maxDist) continue;
          const alpha = 1 - dist / maxDist;
          ctx.strokeStyle = alpha > 0.55 ? palette.lineHot : palette.line;
          ctx.lineWidth = alpha > 0.55 ? 1.15 : 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      nodes.forEach((n) => {
        const r = 2.2 + (reduceMotion ? 0 : Math.sin(n.pulse) * 0.55);
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4);
        grad.addColorStop(0, palette.glow);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = palette.node;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduceMotion) {
        const hop = nodes[Math.floor((now / 900) % nodes.length)];
        const hop2 = nodes[(Math.floor(now / 900) + 5) % nodes.length];
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.65)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(hop.x, hop.y);
        ctx.lineTo(hop2.x, hop2.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    };

    rafId = requestAnimationFrame(draw);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) t0 = performance.now();
      }, { threshold: 0.08 });
      io.observe(canvas);
    }

    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  };

  initContactTech();

})();
