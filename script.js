(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    if (isOpen) {
      mobileDrawer.removeAttribute('hidden');
    } else {
      mobileDrawer.setAttribute('hidden', '');
    }
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      var currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Experience Filter Tabs
     ------------------------------------------------------------------------ */
  var filterTabs = document.querySelectorAll('[data-exp-filter]');
  var experienceRows = document.querySelectorAll('[data-exp-cat]');

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var selected = tab.getAttribute('data-exp-filter') || 'all';
      filterTabs.forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn === tab ? 'true' : 'false');
      });

      experienceRows.forEach(function (row) {
        var cat = row.getAttribute('data-exp-cat');
        if (selected === 'all' || cat === selected) {
          row.removeAttribute('hidden');
          row.style.opacity = '1';
          row.style.transform = 'none';
        } else {
          row.setAttribute('hidden', '');
        }
      });

      if (typeof window.ScrollTrigger !== 'undefined') {
        window.ScrollTrigger.refresh();
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Enactus 5-Project Accessible Tablist
     ------------------------------------------------------------------------ */
  var enactusTabs = Array.prototype.slice.call(document.querySelectorAll('.enactus-tab'));
  var enactusPanels = Array.prototype.slice.call(document.querySelectorAll('.enactus-panel'));

  function activateEnactusTab(targetTab) {
    enactusTabs.forEach(function (tab) {
      var isTarget = tab === targetTab;
      tab.setAttribute('aria-selected', isTarget ? 'true' : 'false');
      tab.tabIndex = isTarget ? 0 : -1;
    });

    var panelId = targetTab.getAttribute('aria-controls');
    enactusPanels.forEach(function (panel) {
      if (panel.id === panelId) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });
  }

  enactusTabs.forEach(function (tab, index) {
    tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
    tab.addEventListener('click', function () {
      activateEnactusTab(tab);
    });

    tab.addEventListener('keydown', function (e) {
      var nextIndex = null;
      if (e.key === 'ArrowRight') {
        nextIndex = (index + 1) % enactusTabs.length;
      } else if (e.key === 'ArrowLeft') {
        nextIndex = (index - 1 + enactusTabs.length) % enactusTabs.length;
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = enactusTabs.length - 1;
      }
      if (nextIndex !== null) {
        e.preventDefault();
        enactusTabs[nextIndex].focus();
        activateEnactusTab(enactusTabs[nextIndex]);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Connected Skills & Tools Proof Explorer
     ------------------------------------------------------------------------ */
  var TOOL_PROOF_MAP = {
    negotiation: {
      category: 'Business & Commercial',
      title: 'Vendor negotiation & sourcing',
      summary: 'Approached wholesale vendors in Chandni Chowk for Enactus Project Sera raw materials and negotiated the 45-tin-can total order price down from INR 1,800 to INR 1,250.',
      outcome: 'INR 550 saved (30.6% reduction; ~INR 40 to ~INR 27.78/unit)',
      context: 'Enactus ZHDC — Project Sera & Project TANN field visits'
    },
    sales: {
      category: 'Business & Commercial',
      title: 'Direct sales & stall operations',
      summary: 'Co-executed campus stalls at Ramjas College and Daulat Ram College for Project Sera and TANN through direct customer pitching, and handled retail counter sales at Mama’s Kirana Store.',
      outcome: '~INR 7,650 Enactus team gross sales (~45 wax-perfume units @ INR 170) · 100+ busy-day retail customers',
      context: 'Enactus ZHDC Stalls (DU) & Mama’s Kirana Store (2021)'
    },
    acquisition: {
      category: 'Business & Commercial',
      title: 'Client acquisition',
      summary: 'Prospected independent design and video clients through direct outreach and roommate peer networks, prioritizing higher-margin briefs over low-paying repeat orders.',
      outcome: '10–12 clients acquired · ~INR 12,000–15,000 freelance revenue',
      context: 'Independent Freelance Practice (Sep 2026 – Present)'
    },
    research: {
      category: 'Business & Commercial',
      title: 'Market & competitor research',
      summary: 'Conducted market sizing, consumer insight gathering, and competitive benchmarking for an independent pre-launch business plan as well as national strategy case rounds.',
      outcome: 'Structured pre-launch business-model plan & Round 1+ qualifications across 6 competitions',
      context: 'Independent Venture Plan · StrataZenith (IIT Delhi) · INVESTI-CASE ’26 (IIT Jammu)'
    },
    frameworks: {
      category: 'Strategy Frameworks',
      title: 'SWOT · PESTLE · Porter’s Five Forces',
      summary: 'Applied structured business and macro-industry frameworks during competitive strategy analysis and policy case submissions rather than as standalone buzzwords.',
      outcome: 'Offline Semi-Finalist at IIT Delhi & Final-Round Qualifier at IIT Jammu',
      context: 'Case Competitions: StrataZenith, INVESTI-CASE ’26, Maudrik V7.0, Case Consilium'
    },
    'content-strategy': {
      category: 'Business & Commercial',
      title: 'Social media content strategy',
      summary: 'Initiated Google Meet creative reviews at Enactus ZHDC to cut excessive AI-generated posters, upgrade reel pacing, and align visual storytelling with audience retention.',
      outcome: '~40,000-view reel at Prospera · Adopted creative recommendations across Enactus ZHDC channels',
      context: 'Prospera (Gen Z financial literacy) & Enactus ZHDC Digital & Media'
    },
    canva: {
      category: 'Design & Video Production',
      title: 'Canva',
      summary: 'Designed high-turnaround Instagram story advertisements, promotional posters, and campaign graphics for freelance clients and Find My Donor awareness drives.',
      outcome: 'Used across 10–12 client projects & Top 50 Enactus Nationals project Find My Donor',
      context: 'Independent Freelancing & Enactus ZHDC'
    },
    photoshop: {
      category: 'Design & Video Production',
      title: 'Adobe Photoshop',
      summary: 'Produced customized T-shirt graphics, brand packaging stickers for Project Ateera candles, and layered visual creatives requiring fine layout control.',
      outcome: 'Commercial client print/apparel deliverables & Ateera candle packaging stickers',
      context: 'Independent Freelancing & Enactus Project Ateera'
    },
    capcut: {
      category: 'Design & Video Production',
      title: 'CapCut',
      summary: 'Edited fast-paced promotional reels, animated storytelling sequences, and behind-the-scenes clips optimized for vertical social feeds.',
      outcome: 'Contributed to ~40,000-view animated reel & Enactus Nationals BTS edits',
      context: 'Prospera & Enactus Find My Donor / Qumash'
    },
    filmora: {
      category: 'Design & Video Production',
      title: 'Filmora',
      summary: 'Edited multi-clip campaign videos, event recaps for Project Qumash cloth donation drives, and paid client short-form deliverables.',
      outcome: 'Delivered client campaign videos & Enactus campus drive coverage',
      context: 'Independent Freelancing & Enactus Project Qumash'
    },
    lightroom: {
      category: 'Design & Video Production',
      title: 'Adobe Lightroom',
      summary: 'Color-graded event photography, product visuals, and promotional shoot stills for consistent tonal polish across social feeds.',
      outcome: 'Consistent tonal grading for client and campus media assets',
      context: 'Freelance Digital Creation & Enactus Media'
    },
    snapseed: {
      category: 'Design & Video Production',
      title: 'Snapseed',
      summary: 'Executed rapid on-location mobile photo touch-ups during campus stalls, Chandni Chowk sourcing visits, and cloth drives.',
      outcome: 'Fast turnaround photo edits straight from field shoots',
      context: 'Enactus Field & Stall Documentation'
    },
    pinterest: {
      category: 'Design & Video Production',
      title: 'Pinterest',
      summary: 'Curated visual moodboards, typography references, and layout inspirations before starting client poster or sticker compositions.',
      outcome: 'Structured pre-production visual direction across creative briefs',
      context: 'Freelance & Enactus Creative Pre-Production'
    },
    antigravity: {
      category: 'AI & Web Development',
      title: 'Google Antigravity',
      summary: 'Used as primary AI-assisted engineering environment to architect, build, debug, and package multi-page responsive web projects from concept to GitHub Pages.',
      outcome: 'Shipped 5-page Dr Zombie Restaurant live site & Sangeeta Sweet House concept site',
      context: 'Independent Web Development Portfolio'
    },
    gemini: {
      category: 'AI & Web Development',
      title: 'Google Gemini',
      summary: 'Integrated across structured copy drafting, hospitality site content planning, and rapid frontend problem-solving in AI-assisted builds.',
      outcome: 'Co-powered Dr Zombie Restaurant & Sangeeta Sweet House builds',
      context: 'AI-Assisted Web Dev & Pre-Launch Venture Research'
    },
    chatgpt: {
      category: 'AI & Web Development',
      title: 'ChatGPT',
      summary: 'Applied for structural brainstorming, research synthesis, frontend debugging support, and organizing career/venture documentation.',
      outcome: 'Supported website iterations, business-plan structuring & resume architecture',
      context: 'Web Builds, Venture Planning & Case Prep'
    },
    claude: {
      category: 'AI & Web Development',
      title: 'Claude',
      summary: 'Explored within multi-model AI workflows to refine editorial copy, compare architectural outputs, and prototype business ideas.',
      outcome: 'Part of combined multi-AI prototype experimentation workflow',
      context: 'AI & Technology Exploration'
    },
    aistudio: {
      category: 'AI & Web Development',
      title: 'Google AI Studio',
      summary: 'Experimented with prompt iteration, structured workflows, and AI-assisted business concept testing inside browser-based studio environments.',
      outcome: 'Applied to AI-based business ideation and web workflow prototyping',
      context: 'AI & Technology Exploration'
    },
    flow: {
      category: 'AI & Web Development',
      title: 'Google Flow',
      summary: 'Explored generative media and creative workflow experimentation alongside traditional editing tools.',
      outcome: 'Expanded visual concept prototyping capacity',
      context: 'Creative & AI Tooling Workflow'
    },
    webstack: {
      category: 'AI & Web Development',
      title: 'HTML5 · CSS3 · JavaScript',
      summary: 'Built responsive multi-page layouts, interactive search/Veg-Only dish filters, 13-photo lightbox modals, and a 15–220 guest party estimator.',
      outcome: 'Live deployment at sakshamkumar1524798-max.github.io/dr-zombie-website/',
      context: 'Dr Zombie Restaurant & Sangeeta Sweet House Websites'
    },
    slides: {
      category: 'Productivity & Presentations',
      title: 'PowerPoint & Google Slides (Intermediate)',
      summary: 'Built structured pitch decks and case-competition presentations for IIT Delhi, IIT Jammu, BITS Goa, NSUT, and IIM Bangalore Boardroom Brawls.',
      outcome: 'Supported Final Round qualification at IIT Jammu & Semi-Final at IIT Delhi',
      context: 'National Case Competitions & Academic Submissions'
    },
    sheets: {
      category: 'Productivity & Data',
      title: 'Excel, Google Sheets & Word (Beginner)',
      summary: 'Used for basic cost tracking, vendor quote comparisons, unit economics checks, and drafting structured venture documentation.',
      outcome: 'Honest foundational fluency supporting coursework and project notes',
      context: 'B.Com. / BBA DBE Academics & Venture Planning'
    },
    languages: {
      category: 'Communication',
      title: 'English & Hindi (Fluent)',
      summary: 'Bilingual communication across Old Delhi wholesale negotiations (Chandni Chowk), campus customer pitching, formal case decks, and international summit briefs.',
      outcome: 'Seamless switch between Hindi street-level vendor negotiation & English boardroom decks',
      context: 'Delhi University, IIMB & Field Operations'
    }
  };

  var toolNodes = document.querySelectorAll('[data-tool-key]');
  var inspectorCategory = document.getElementById('inspector-category');
  var inspectorTitle = document.getElementById('inspector-title');
  var inspectorSummary = document.getElementById('inspector-summary');
  var inspectorOutcome = document.getElementById('inspector-outcome');
  var inspectorContext = document.getElementById('inspector-context');

  toolNodes.forEach(function (btn) {
    btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-tool-key');
      var entry = TOOL_PROOF_MAP[key];
      if (!entry) return;

      toolNodes.forEach(function (node) {
        node.classList.remove('active');
        node.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      if (inspectorCategory) inspectorCategory.textContent = entry.category;
      if (inspectorTitle) inspectorTitle.textContent = entry.title;
      if (inspectorSummary) inspectorSummary.textContent = entry.summary;
      if (inspectorOutcome) inspectorOutcome.textContent = entry.outcome;
      if (inspectorContext) inspectorContext.textContent = entry.context;
    });
  });

  /* ------------------------------------------------------------------------
     5. Copy Email & Honest Mailto Inquiry Composer
     ------------------------------------------------------------------------ */
  var EMAIL_ADDRESS = 'sakshamkumar1524798@gmail.com';
  var copyEmailBtn = document.getElementById('copy-email-btn');

  function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        document.body.removeChild(area);
        resolve();
      } catch (err) {
        document.body.removeChild(area);
        reject(err);
      }
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      copyTextToClipboard(EMAIL_ADDRESS).then(function () {
        var original = 'Copy email address';
        copyEmailBtn.textContent = 'Copied';
        setTimeout(function () {
          copyEmailBtn.textContent = original;
        }, 2000);
      });
    });
  }

  var inquiryForm = document.getElementById('inquiry-form');
  var copyBriefBtn = document.getElementById('copy-brief-btn');
  var formFeedback = document.getElementById('form-feedback');

  function buildInquiryPayload() {
    var nameEl = document.getElementById('inq-name');
    var orgEl = document.getElementById('inq-org');
    var trackEl = document.getElementById('inq-track');
    var noteEl = document.getElementById('inq-note');

    var name = nameEl ? nameEl.value.trim() : '';
    var org = orgEl ? orgEl.value.trim() : '';
    var track = trackEl ? trackEl.value : 'Internship Inquiry';
    var note = noteEl ? noteEl.value.trim() : '';

    var subject = track + (org ? ' — ' + org : '') + (name ? ' (' + name + ')' : '');
    var bodyLines = [
      'Hi Saksham,',
      '',
      note || 'Sharing details regarding an internship or collaboration opportunity.',
      '',
      'Sender: ' + (name || 'Not specified'),
      org ? 'Organisation: ' + org : '',
      'Track: ' + track
    ].filter(Boolean);

    return {
      subject: subject,
      body: bodyLines.join('\n')
    };
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var payload = buildInquiryPayload();
      var mailtoUrl =
        'mailto:' +
        EMAIL_ADDRESS +
        '?subject=' +
        encodeURIComponent(payload.subject) +
        '&body=' +
        encodeURIComponent(payload.body);
      if (formFeedback) {
        formFeedback.textContent = 'Opening your mail client addressed to ' + EMAIL_ADDRESS;
      }
      window.location.href = mailtoUrl;
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', function () {
      var payload = buildInquiryPayload();
      var text = 'To: ' + EMAIL_ADDRESS + '\nSubject: ' + payload.subject + '\n\n' + payload.body;
      copyTextToClipboard(text).then(function () {
        var original = 'Copy message';
        copyBriefBtn.textContent = 'Copied';
        if (formFeedback) {
          formFeedback.textContent = 'Inquiry text copied to clipboard for ' + EMAIL_ADDRESS;
        }
        setTimeout(function () {
          copyBriefBtn.textContent = original;
        }, 2000);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Progressive GSAP + ScrollTrigger Choreography (Reduced-Motion Safe)
     ------------------------------------------------------------------------ */
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced && typeof window.gsap !== 'undefined') {
    var gsap = window.gsap;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    gsap.from('.hero-intro > *, .portrait-monolith', {
      opacity: 0,
      y: 16,
      duration: 0.65,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.utils.toArray('.proof-cell, .build-panel, .resume-card').forEach(function (el) {
        gsap.from(el, {
          opacity: 0,
          y: 14,
          duration: 0.48,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true
          }
        });
      });
    }
  }
})();
