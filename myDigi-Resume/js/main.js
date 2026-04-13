/* ============================================================
   MAIN JS — Premium Portfolio
   Uses: jQuery 3.6 + Bootstrap 5.3
============================================================ */

$(function () {

  /* ──────────────────────────────────────────────────────────
     1. CUSTOM CURSOR
  ────────────────────────────────────────────────────────── */
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Smooth ring follow
  (function animRing() {
    ringX += (mouseX - ringX) * .12;
    ringY += (mouseY - ringY) * .12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animRing);
  })();

  // Ring expand on hover
  document.querySelectorAll('a,button,.tech-tag,.hero-stat,.project-card,.contact-card,.social-a,.tilt-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });

  /* ──────────────────────────────────────────────────────────
     2. PARTICLE CANVAS BACKGROUND
  ────────────────────────────────────────────────────────── */
  (function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const COLORS = ['rgba(124,58,237,', 'rgba(6,182,212,', 'rgba(255,0,110,', 'rgba(16,185,129,'];
    const COUNT = Math.min(Math.floor(window.innerWidth / 6), 180);

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + .4,
        vx: (Math.random() - .5) * .35,
        vy: (Math.random() - .5) * .35,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        a: Math.random() * .5 + .1,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = particles[i].c + ((.12 * (1 - dist / 120)).toFixed(2)) + ')';
            ctx.lineWidth = .6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
        // Draw particle
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c + p.a + ')';
        ctx.fill();

        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      requestAnimationFrame(draw);
    }
    draw();
  })();

  /* ──────────────────────────────────────────────────────────
     3. NAVBAR SCROLL EFFECT + ACTIVE LINK
  ────────────────────────────────────────────────────────── */
  const $nav = $('#mainNavbar');

  $(window).on('scroll.nav', function () {
    const st = $(this).scrollTop();
    st > 60 ? $nav.addClass('scrolled') : $nav.removeClass('scrolled');
    st > 400 ? $('#btt').addClass('show') : $('#btt').removeClass('show');

    // Active link
    $('section[id]').each(function () {
      const top = $(this).offset().top - 100;
      const bottom = top + $(this).outerHeight();
      if (st >= top && st < bottom) {
        $('.navbar-nav .nav-link').removeClass('active');
        $(`.navbar-nav .nav-link[href="#${this.id}"]`).addClass('active');
      }
    });
  });

  /* ──────────────────────────────────────────────────────────
     4. SMOOTH SCROLL
  ────────────────────────────────────────────────────────── */
  $(document).on('click', 'a[href^="#"]', function (e) {
    const target = $(this.getAttribute('href'));
    if (!target.length) return;
    e.preventDefault();
    $('html,body').animate({ scrollTop: target.offset().top - 68 }, 700, 'swing');
    if ($('#navbarNav').hasClass('show')) bootstrap.Collapse.getInstance(document.getElementById('navbarNav'))?.hide();
  });

  /* ──────────────────────────────────────────────────────────
     5. SCROLL REVEAL
  ────────────────────────────────────────────────────────── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); });
  }, { threshold: .1 });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  /* ──────────────────────────────────────────────────────────
     6. SKILL BARS — animate on scroll
  ────────────────────────────────────────────────────────── */
  let skillsDone = false;
  const skillObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !skillsDone) {
      skillsDone = true;
      document.querySelectorAll('.skill-fill[data-w]').forEach(el => {
        setTimeout(() => { el.style.width = el.dataset.w + '%'; }, 200);
      });
    }
  }, { threshold: .25 });
  const skillSec = document.querySelector('#skills');
  if (skillSec) skillObs.observe(skillSec);

  /* ──────────────────────────────────────────────────────────
     7. 3D TILT CARD EFFECT
  ────────────────────────────────────────────────────────── */
  document.querySelectorAll('.tilt-card').forEach(card => {
    const glow = card.querySelector('.tilt-card-glow');

    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / rect.width;
      const cy = (e.clientY - rect.top) / rect.height;
      const rotX = (cy - .5) * -16;
      const rotY = (cx - .5) * 16;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
      if (glow) {
        glow.style.setProperty('--mx', (cx * 100) + '%');
        glow.style.setProperty('--my', (cy * 100) + '%');
      }
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    });
  });

  /* ──────────────────────────────────────────────────────────
     8. MAGNETIC BUTTON EFFECT
  ────────────────────────────────────────────────────────── */
  document.querySelectorAll('.mag-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      btn.style.transform = `translate(${dx * .22}px, ${dy * .22}px) scale(1.04)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'transform .5s cubic-bezier(0.16,1,0.3,1)';
      setTimeout(() => btn.style.transition = '', 500);
    });
  });

  /* ──────────────────────────────────────────────────────────
     9. TYPING ANIMATION
  ────────────────────────────────────────────────────────── */
  const roles = ['Full-Stack Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Open Source Contributor', 'AI Explorer'];
  let ri = 0, ci = 0, deleting = false;
  const typedEl = document.getElementById('typed-text');

  function type() {
    if (!typedEl) return;
    const cur = roles[ri];
    typedEl.textContent = deleting ? cur.slice(0, ci - 1) : cur.slice(0, ci + 1);
    deleting ? ci-- : ci++;

    let delay = deleting ? 55 : 110;
    if (!deleting && ci === cur.length) { delay = 2200; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 350; }
    setTimeout(type, delay);
  }
  setTimeout(type, 1200);

  /* ──────────────────────────────────────────────────────────
     10. COUNTER ANIMATION
  ────────────────────────────────────────────────────────── */
  let countersDone = false;
  const counterObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !countersDone) {
      countersDone = true;
      document.querySelectorAll('.counter[data-target]').forEach(el => {
        const target = +el.dataset.target;
        const suffix = el.dataset.suffix || '';
        const dur = 1800;
        const start = performance.now();
        function step(now) {
          const p = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 4); // easeOutQuart
          el.textContent = Math.floor(ease * target) + (p === 1 ? suffix : '');
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }
  }, { threshold: .5 });
  const heroSec = document.querySelector('#home');
  if (heroSec) counterObs.observe(heroSec);
  // kick immediately for visible elements
  setTimeout(() => {
    if (!countersDone) counterObs.takeRecords();
    // If hero visible on load
    const hr = document.querySelector('#home')?.getBoundingClientRect();
    if (hr && hr.top < window.innerHeight && !countersDone) {
      countersDone = true;
      document.querySelectorAll('.counter[data-target]').forEach(el => {
        const target = +el.dataset.target;
        const suffix = el.dataset.suffix || '';
        const dur = 1800;
        const start = performance.now();
        function step(now) {
          const p = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 4);
          el.textContent = Math.floor(ease * target) + (p === 1 ? suffix : '');
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }
  }, 800);

  /* ──────────────────────────────────────────────────────────
     11. BOOTSTRAP TOOLTIPS + POPOVERS
  ────────────────────────────────────────────────────────── */
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
    new bootstrap.Tooltip(el, { trigger: 'hover', placement: el.dataset.bsPlacement || 'top' });
  });
  document.querySelectorAll('[data-bs-toggle="popover"]').forEach(el => {
    new bootstrap.Popover(el, { trigger: 'click', html: true });
  });

  /* ──────────────────────────────────────────────────────────
     12. DYNAMIC PROJECT MODAL (jQuery)
  ────────────────────────────────────────────────────────── */
  const projectData = {
    1: {
      icon: '🛒', title: 'E-Commerce Platform', cat: 'Web App', status: 'Live',
      year: '2024',
      desc: 'A fully responsive e-commerce platform with product catalog, shopping cart, Stripe payments, user authentication, order management, and an admin dashboard with real-time analytics charts.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux', 'Express'],
      features: ['User Authentication (JWT)', 'Stripe Payment Gateway', 'Real-time Inventory', 'Admin Dashboard', 'Order Tracking', 'Reviews & Ratings'],
      color: 'pill-c',
    },
    2: {
      icon: '🤖', title: 'AI Chat Application', cat: 'AI / ML', status: 'Live',
      year: '2024',
      desc: 'An intelligent conversational AI app powered by OpenAI GPT-4, built as a PWA with WebSocket real-time messaging, chat history persistence, syntax-highlighted code blocks, and voice input support.',
      tech: ['Python', 'FastAPI', 'React', 'WebSocket', 'OpenAI', 'Redis'],
      features: ['GPT-4 Integration', 'Real-time WebSocket', 'Voice Input', 'Code Highlighting', 'Chat History', 'Multi-language'],
      color: 'pill-p',
    },
    3: {
      icon: '🎓', title: 'Student Management System', cat: 'Full Stack', status: 'In Progress',
      year: '2025',
      desc: 'A comprehensive student portal with Google OAuth, grade tracking, attendance management, assignment submissions, and an analytics dashboard. Built with PHP, MySQL, and Bootstrap 5.',
      tech: ['PHP', 'MySQL', 'Bootstrap 5', 'jQuery', 'OAuth 2.0', 'Chart.js'],
      features: ['Google OAuth Login', 'Attendance Tracking', 'Grade Management', 'File Uploads', 'Analytics Dashboard', 'PDF Reports'],
      color: 'pill-g',
    },
    4: {
      icon: '💼', title: 'Freelance Gig Marketplace', cat: 'Marketplace', status: 'Live',
      year: '2024',
      desc: 'A full-featured freelancing platform connecting clients with developers. Includes gig listings, bidding, real-time chat, escrow-style payments, and a review system.',
      tech: ['React', 'FastAPI', 'PostgreSQL', 'WebSocket', 'Stripe', 'SQLite'],
      features: ['Gig Listing & Bidding', 'Real-time Chat', 'Seller/Buyer Profiles', 'Secure Payments', 'Review System', 'Soft Delete'],
      color: 'pill-y',
    },
  };

  $(document).on('click', '.open-modal', function () {
    const id = $(this).data('project');
    const p = projectData[id];
    if (!p) return;

    $('#m-icon').text(p.icon);
    $('#m-title').text(p.title);
    $('#m-cat').html(`<span class="pill ${p.color}">${p.cat}</span>`);
    $('#m-desc').text(p.desc);
    $('#m-tech').html(p.tech.map(t => `<span class="pill pill-p me-1 mb-1">${t}</span>`).join(''));
    $('#m-features').html(p.features.map(f =>
      `<li style="color:var(--text-2);font-size:.88rem;margin-bottom:8px;padding-left:0;">
         <i class="bi bi-check-circle-fill me-2" style="color:var(--clr-grn)"></i>${f}
       </li>`).join(''));
    const sc = p.status === 'Live' ? 'pill-g' : 'pill-y';
    $('#m-status').html(`<span class="pill ${sc}">${p.status}</span>`);
    $('#m-year').text(p.year);

    new bootstrap.Modal('#projectModal').show();
  });

  /* ──────────────────────────────────────────────────────────
     13. CONTACT FORM — jQuery validation + toast
  ────────────────────────────────────────────────────────── */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // Clear
    $(this).find('.form-control, .form-select').removeClass('is-valid is-invalid');

    // Required fields
    $(this).find('[required]').each(function () {
      if (!$(this).val().trim()) {
        $(this).addClass('is-invalid'); valid = false;
      } else {
        $(this).addClass('is-valid');
      }
    });

    // Email pattern
    const email = $('#cEmail').val();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $('#cEmail').addClass('is-invalid').removeClass('is-valid');
      valid = false;
    }

    if (valid) {
      const $btn = $('#cSubmit');
      $btn.html('<i class="bi bi-arrow-repeat spin me-2"></i>Sending…').prop('disabled', true);
      setTimeout(() => {
        $btn.html('<i class="bi bi-check-circle-fill me-2"></i>Sent!').addClass('btn-success');
        showToast('🎉 Message Sent!', 'I will get back to you within 24 hours.', 'bi-envelope-check');
        this.reset();
        $(this).find('.form-control,.form-select').removeClass('is-valid is-invalid');
        setTimeout(() => $btn.html('<i class="bi bi-send-fill me-2"></i>Send Message').removeClass('btn-success').prop('disabled', false), 3000);
      }, 2000);
    } else {
      showToast('⚠️ Validation Error', 'Please fill in all required fields correctly.', 'bi-exclamation-triangle');
    }
  });

  // Real-time validation feedback
  $('#contactForm .form-control, #contactForm .form-select').on('input change', function () {
    if ($(this).val().trim()) $(this).addClass('is-valid').removeClass('is-invalid');
  });

  /* ──────────────────────────────────────────────────────────
     14. PASSWORD TOGGLE (jQuery)
  ────────────────────────────────────────────────────────── */
  $('#togglePwd').on('click', function () {
    const inp = $('#cPassword');
    const isText = inp.attr('type') === 'text';
    inp.attr('type', isText ? 'password' : 'text');
    $(this).find('i').toggleClass('bi-eye-fill bi-eye-slash-fill');
  });

  /* ──────────────────────────────────────────────────────────
     15. CV DOWNLOAD BUTTON (jQuery event)
  ────────────────────────────────────────────────────────── */
  $('#btnCV').on('click', function () {
    $(this).html('<i class="bi bi-check-lg me-2"></i>Downloaded!');
    showToast('📄 CV Download', 'Your CV is downloading!', 'bi-file-earmark-person');
    setTimeout(() => $(this).html('<i class="bi bi-download me-2"></i>Download CV'), 2500);
  });

  /* ──────────────────────────────────────────────────────────
     16. JQUERY SHOW/HIDE (About extra info)
  ────────────────────────────────────────────────────────── */
  $('#toggleExtra').on('click', function () {
    $('#extraInfo').slideToggle(380);
    $(this).find('i').toggleClass('bi-plus-circle-fill bi-dash-circle-fill');
  });

  /* ──────────────────────────────────────────────────────────
     17. HOVER EFFECTS (jQuery) on project cards
  ────────────────────────────────────────────────────────── */
  $('.project-card').on('mouseenter', function () {
    $(this).find('.proj-overlay').stop(true).fadeIn(250);
  }).on('mouseleave', function () {
    $(this).find('.proj-overlay').stop(true).fadeOut(200);
  });

  /* ──────────────────────────────────────────────────────────
     18. GALLERY CAROUSEL
  ────────────────────────────────────────────────────────── */
  const galEl = document.getElementById('galleryCarousel');
  if (galEl) {
    const gal = new bootstrap.Carousel(galEl, { interval: 4000, wrap: true, keyboard: true });
    $(galEl).on('mouseenter', () => gal.pause()).on('mouseleave', () => gal.cycle());
  }

  /* ──────────────────────────────────────────────────────────
     19. BACK TO TOP
  ────────────────────────────────────────────────────────── */
  $('#btt').on('click', () => $('html,body').animate({ scrollTop: 0 }, 600));

  /* ──────────────────────────────────────────────────────────
     20. ACCORDION open state toggle class
  ────────────────────────────────────────────────────────── */
  document.querySelectorAll('.accordion-button').forEach(btn => {
    btn.closest('.faq-item')?.classList[btn.classList.contains('collapsed') ? 'remove' : 'add']('open');
    btn.addEventListener('click', function () {
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (this.classList.contains('collapsed'))
        setTimeout(() => this.closest('.faq-item')?.classList.add('open'), 10);
    });
  });

  /* ──────────────────────────────────────────────────────────
     21. NEWSLETTER (jQuery show/hide response)
  ────────────────────────────────────────────────────────── */
  $('#newsletterBtn').on('click', function () {
    const v = $('#newsletterEmail').val();
    if (v && v.includes('@')) {
      $('#newsletterMsg').slideDown(300);
      $('#newsletterEmail').val('');
      showToast('📬 Subscribed!', 'You\'re now on the list.', 'bi-check-circle');
    }
  });

  /* ──────────────────────────────────────────────────────────
     22. TOAST HELPER
  ────────────────────────────────────────────────────────── */
  function showToast(title, msg, icon) {
    const id = 'toast-' + Date.now();
    const html = `<div id="${id}" class="toast neon-toast mb-2" role="alert">
      <div class="toast-header">
        <i class="bi ${icon} me-2"></i>
        <strong class="me-auto">${title}</strong>
        <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
      </div>
      <div class="toast-body" style="color:var(--text-2)">${msg}</div>
    </div>`;
    $('.neon-toast-wrap').prepend(html);
    const t = new bootstrap.Toast(document.getElementById(id), { delay: 4000 });
    t.show();
    $(`#${id}`).on('hidden.bs.toast', function () { $(this).remove(); });
  }

  /* ──────────────────────────────────────────────────────────
     23. PARALLAX on hero image (subtle)
  ────────────────────────────────────────────────────────── */
  $(window).on('scroll.parallax', function () {
    const st = $(this).scrollTop();
    $('#heroImgFrame').css('transform', `translateY(${st * .06}px)`);
  });

  /* ──────────────────────────────────────────────────────────
     24. SECTION gradient border indicator
  ────────────────────────────────────────────────────────── */
  // Add inline glow to section dividers on scroll
  const divObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting)
        e.target.style.width = '80px';
    });
  }, { threshold: .4 });
  document.querySelectorAll('.s-divider').forEach(el => divObs.observe(el));

}); // end ready
