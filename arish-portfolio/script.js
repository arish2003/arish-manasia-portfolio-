(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  const meter = document.querySelector('.scroll-meter span');
  const form = document.querySelector('#contact-form');
  const year = document.querySelector('#year');
  const backToTop = document.querySelector('#back-to-top');
  const backToTopRing = document.querySelector('.back-to-top-ring-progress');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (year) year.textContent = String(new Date().getFullYear());

  const closeMenu = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  };

  toggle?.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    nav?.classList.toggle('open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  const scrollToAbsoluteTop = event => {
    event?.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    if (reduceMotion.matches) updateScrollUI();
  };
  document.querySelectorAll('a[href="#top"]').forEach(link => {
    link.addEventListener('click', scrollToAbsoluteTop);
  });
  backToTop?.addEventListener('click', scrollToAbsoluteTop);

  const updateScrollUI = () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? scrollY / scrollable : 0;
    const progress = Math.max(0, Math.min(1, ratio));
    if (meter) meter.style.width = `${progress * 100}%`;
    if (backToTopRing) backToTopRing.style.strokeDashoffset = String(100 - progress * 100);
    if (backToTop) {
      // Show as soon as the visitor has moved meaningfully beyond the hero.
      const show = scrollY > 180;
      backToTop.classList.toggle('is-visible', show);
      backToTop.setAttribute('aria-hidden', String(!show));
      backToTop.tabIndex = show ? 0 : -1;
      backToTop.setAttribute('aria-label', 'Back to the top of the page');
      backToTop.title = 'Back to top';
    }
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI);
  updateScrollUI();

  // Count the résumé-backed reference points into view once, without fabricating metrics.
  const countValues = [...document.querySelectorAll('.count-value[data-count]')];
  const formatCount = (element, value) => {
    const decimals = Number(element.dataset.decimals || 0);
    const pad = Number(element.dataset.pad || 0);
    const suffix = element.dataset.suffix || '';
    let result = decimals ? value.toFixed(decimals) : String(Math.round(value));
    if (pad) result = result.padStart(pad, '0');
    element.textContent = result + suffix;
  };
  const finishCount = element => formatCount(element, Number(element.dataset.count));
  if (countValues.length) {
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      countValues.forEach(finishCount);
    } else {
      countValues.forEach(element => formatCount(element, 0));
      const countObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const element = entry.target;
          countObserver.unobserve(element);
          const target = Number(element.dataset.count);
          const duration = 1250;
          let startTime = 0;
          const tick = now => {
            if (!startTime) startTime = now;
            const progress = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            formatCount(element, target * eased);
            if (progress < 1) requestAnimationFrame(tick);
            else finishCount(element);
          };
          requestAnimationFrame(tick);
        });
      }, { threshold: 0.35 });
      countValues.forEach(element => countObserver.observe(element));
    }
  }

  const filterButtons = [...document.querySelectorAll('.filter-chip')];
  const projects = [...document.querySelectorAll('[data-category]')];
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      projects.forEach(project => {
        const visible = selected === 'all' || project.dataset.category === selected;
        project.hidden = !visible;
        if (visible && !reduceMotion.matches) {
          project.classList.remove('filter-enter');
          void project.offsetWidth;
          project.classList.add('filter-enter');
        }
      });
    });
  });

  // Native <details> provides keyboard-accessible plus controls. Keep one
  // expertise panel open at a time to make the section easy to scan.
  const skillAccordions = [...document.querySelectorAll('.skill-accordion')];
  skillAccordions.forEach(details => {
    const summary = details.querySelector('summary');
    summary?.addEventListener('click', () => {
      // The summary click fires before the browser toggles this disclosure.
      // Close any other open panel synchronously, then let the native control
      // toggle the selected panel and preserve keyboard interaction.
      if (details.open) return;
      skillAccordions.forEach(other => {
        if (other !== details) other.open = false;
      });
    });
  });

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    const revealTargets = document.querySelectorAll('.section-heading, .feature-project, .project-card, .experience-item, .publication-item, .profile-column, .credential-block, .skill-accordion, .about-left, .about-right, .resume-band, .contact-copy, .contact-form');
    revealTargets.forEach(el => {
      el.setAttribute('data-reveal', '');
      observer.observe(el);
    });

    // Subtle stagger makes grouped content feel choreographed without slowing reading.
    [
      ['.project-pair .project-card', 100],
      ['.other-work-grid .small-project', 65],
      ['.proof-inner .proof-item', 80],
      ['.profile-grid > .profile-column', 110],
      ['.credential-grid .credential-block', 75]
    ].forEach(([selector, gap]) => {
      document.querySelectorAll(selector).forEach((el, index) => {
        el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * gap}ms`);
      });
    });
  }

  // Experimental motion layer: restrained, pointer-aware and motion-preference safe.
  if (!reduceMotion.matches) {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // A soft spotlight follows the pointer inside project artwork only.
    if (finePointer) {
      document.querySelectorAll('.feature-visual, .project-visual').forEach(visual => {
        visual.addEventListener('pointermove', event => {
          const rect = visual.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          visual.style.setProperty('--spot-x', `${x}%`);
          visual.style.setProperty('--spot-y', `${y}%`);
          visual.classList.add('spot-active');
        });
        visual.addEventListener('pointerleave', () => visual.classList.remove('spot-active'));
      });

      // Very small tilt on the two secondary project cards; reset smoothly on leave.
      document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('pointermove', event => {
          const rect = card.getBoundingClientRect();
          const dx = (event.clientX - rect.left) / rect.width - 0.5;
          const dy = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.setProperty('--card-tilt-x', `${(dx * 2.2).toFixed(2)}deg`);
          card.style.setProperty('--card-tilt-y', `${(-dy * 2.2).toFixed(2)}deg`);
        });
        card.addEventListener('pointerleave', () => {
          card.style.setProperty('--card-tilt-x', '0deg');
          card.style.setProperty('--card-tilt-y', '0deg');
        });
      });

      // The hero process map responds gently to pointer movement, like a physical print.
      const heroArt = document.querySelector('.hero-art');
      heroArt?.addEventListener('pointermove', event => {
        const rect = heroArt.getBoundingClientRect();
        const dx = (event.clientX - rect.left) / rect.width - 0.5;
        const dy = (event.clientY - rect.top) / rect.height - 0.5;
        heroArt.style.setProperty('--hero-tilt-x', `${(-dy * 1.6).toFixed(2)}deg`);
        heroArt.style.setProperty('--hero-tilt-y', `${(dx * 1.8).toFixed(2)}deg`);
      });
      heroArt?.addEventListener('pointerleave', () => {
        heroArt.style.setProperty('--hero-tilt-x', '0deg');
        heroArt.style.setProperty('--hero-tilt-y', '0deg');
      });
    }

    // Keep the active navigation item in sync with the section in view.
    const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
    const navSections = navLinks
      .map(link => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);
    if ('IntersectionObserver' in window && navSections.length) {
      const activeSectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          navLinks.forEach(link => {
            const active = link.getAttribute('href') === `#${entry.target.id}`;
            link.classList.toggle('is-current', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-24% 0px -62% 0px', threshold: 0 });
      navSections.forEach(section => activeSectionObserver.observe(section));
    }
  }

  // Premium cursor: a vermilion halo with a precise centre point. It is only
  // enabled for fine pointers; touch devices and reduced-motion users retain
  // the native cursor and interaction behavior.
  const customCursor = document.querySelector('.custom-cursor');
  const cursorFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (customCursor && cursorFinePointer.matches && !reduceMotion.matches) {
    document.body.classList.add('custom-cursor-ready');
    let pointerX = -100;
    let pointerY = -100;
    let cursorX = -100;
    let cursorY = -100;
    let cursorFrame = 0;
    let cursorVisible = false;

    const moveCursor = () => {
      cursorX += (pointerX - cursorX) * 0.24;
      cursorY += (pointerY - cursorY) * 0.24;
      customCursor.style.left = `${cursorX}px`;
      customCursor.style.top = `${cursorY}px`;
      if (Math.abs(pointerX - cursorX) + Math.abs(pointerY - cursorY) > 0.2) {
        cursorFrame = requestAnimationFrame(moveCursor);
      } else {
        cursorFrame = 0;
      }
    };

    const updateCursor = event => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!cursorVisible) {
        cursorVisible = true;
        customCursor.classList.add('is-visible');
      }
      if (!cursorFrame) cursorFrame = requestAnimationFrame(moveCursor);

      const target = event.target instanceof Element ? event.target : null;
      const editable = target?.closest('input, textarea, select, [contenteditable="true"]');
      customCursor.classList.toggle('is-hidden', Boolean(editable));
      const interactive = target?.closest('a, button, summary, [role="button"]');
      const active = Boolean(interactive && !editable);
      customCursor.classList.toggle('is-active', active);
    };

    window.addEventListener('pointermove', updateCursor, { passive: true });
    document.addEventListener('pointerdown', () => customCursor.classList.add('is-pressed'));
    document.addEventListener('pointerup', () => customCursor.classList.remove('is-pressed'));
    document.addEventListener('pointerleave', () => customCursor.classList.remove('is-visible'));
    document.addEventListener('pointerenter', () => customCursor.classList.add('is-visible'));
  }

  form?.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const status = form.querySelector('#form-status');
    const captchaResponse = form.querySelector('textarea[name="h-captcha-response"]')?.value?.trim();
    if (!captchaResponse) {
      if (status) status.textContent = 'Please complete the security check before sending your enquiry.';
      form.querySelector('.captcha-wrap')?.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const submitLabel = submitButton?.querySelector('.form-submit-text');
    const originalLabel = submitLabel?.textContent || 'Send enquiry';
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    // Keep the visitor's data tidy before sending it to Web3Forms.
    formData.set('name', name);
    formData.set('email', email);
    formData.set('message', message);
    formData.set('subject', `New portfolio enquiry from ${name}`);
    formData.set('from_name', 'Arish Manasia Portfolio');

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.classList.add('is-loading');
      submitButton.setAttribute('aria-busy', 'true');
    }
    if (submitLabel) submitLabel.textContent = 'Sending...';
    if (status) status.textContent = 'Sending your enquiry securely. Please wait...';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData.entries()))
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || `Submission failed (${response.status}).`);
      }

      if (status) status.textContent = 'Thank you. Your enquiry has been sent successfully. I’ll be in touch soon.';
      form.reset();
    } catch (error) {
      console.error('Contact form submission error:', error);
      if (status) status.textContent = 'We could not send your enquiry right now. Please try again, or email arishmanasia.work@gmail.com directly.';
    } finally {
      // hCaptcha tokens are single-use; always request a fresh challenge after an attempt.
      if (window.hcaptcha && typeof window.hcaptcha.reset === 'function') {
        try { window.hcaptcha.reset(); } catch { /* Widget may still be initializing. */ }
      }
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.classList.remove('is-loading');
        submitButton.removeAttribute('aria-busy');
      }
      if (submitLabel) submitLabel.textContent = originalLabel;
    }
  });
})();
