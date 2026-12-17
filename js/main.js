/* ═══════════════════════════════════════════════════════════
   MUHAMMAD ZULQURNAIN ALI — PORTFOLIO v2.0
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────── PORTFOLIO DATA ─────────── */
  const projects = [
    { id:1, category:'web', tag:'Web & SaaS', title:'PMSPRO — UK Construction SaaS',
      short:'UK Construction SaaS + React Native app with live dashboard.',
      desc:'A full UK construction management SaaS platform (pmspro.co.uk) featuring project tracking, team management, and a companion React Native mobile app. Screenshots & 1-min video demo available on request.',
      icon:'fa-building', meta:['Laravel','React Native','MySQL','VPS'], link:'https://pmspro.co.uk' },

    { id:2, category:'web', tag:'Web & SaaS', title:'Labnor — Laravel Store',
      short:'Custom Laravel store + admin analytics (~20K/day sales).',
      desc:'Custom Laravel e-commerce store with a powerful admin analytics dashboard handling ~20K/day sales. Full product, order & inventory management.',
      icon:'fa-store', meta:['Laravel','MySQL','Admin Dashboard'], link:'https://labnor.store' },

    { id:3, category:'web', tag:'Web & SaaS', title:'HUAF Solutions — Canada',
      short:'Canadian security portal + CMS + 9-city SEO.',
      desc:'Canadian security services portal with CMS integration and 9-city local SEO. Built on Next.js / Vercel.',
      icon:'fa-shield-halved', meta:['Next.js','CMS','SEO','Vercel'], link:'https://huaf-solutions.vercel.app' },

    { id:4, category:'web', tag:'Web & SaaS', title:'Publishing Web Suite',
      short:'5+ author & publisher websites — impactbookpublishers.com & more.',
      desc:'Full web suite for publishing brands: impactbookpublishers.com, beverleychristian.com, brucedecaster.com, christopherpgazeent.com, xaisabooks.com.',
      icon:'fa-book-open', meta:['WordPress','Custom Themes','SEO'], link:'https://impactbookpublishers.com' },

    { id:5, category:'illustration', tag:'Book Illustrations', title:'Beverley Christian — 4 Books',
      short:'Princess Mildred & Rabbit Family — 3D style illustrations.',
      desc:'Four full book illustration sets including Princess Mildred and the Rabbit Family in a warm 3D rendered style. Illustrated during role at Impact Book Publishers.',
      icon:'fa-wand-sparkles', meta:['3D Style','Character Design','Print-Ready'], link:'#' },

    { id:6, category:'illustration', tag:'Book Illustrations', title:'Lacey — Beach Grandpa Series',
      short:'Watercolor series — Grandpa & Boy (Amazon).',
      desc:'Heartwarming watercolor series "Beach Grandpa & Boy" published on Amazon. Soft tones, expressive characters.',
      icon:'fa-paintbrush', meta:['Watercolor','Amazon Publishing'], link:'#' },

    { id:7, category:'illustration', tag:'Book Illustrations', title:'Kally · Carolyn · Aidan',
      short:'Bear/Owl Woodland + Ink-Wash + Muddy Horse series.',
      desc:'Three distinct illustration styles: Woodland Bear/Owl, Ink-Wash Ryan & Beagle, and Painterly Muddy Horse. Multi-style versatility.',
      icon:'fa-feather', meta:['Woodland','Ink-Wash','Painterly'], link:'#' },

    { id:8, category:'cover', tag:'Book Covers', title:'Christopher P. Gazeent Series',
      short:'Multi-book cover series with unified brand system.',
      desc:'Complete book cover series for author Christopher P. Gazeent — typography, layout & brand consistency across titles.',
      icon:'fa-book', meta:['Typography','Brand System'], link:'#' },

    { id:9, category:'cover', tag:'Book Covers', title:'Man Up · Women of One Accord · Rise Up',
      short:'Cover design trio — inspirational non-fiction.',
      desc:'Three inspirational non-fiction covers: Man Up, Women of One Accord, and Rise Up in His Love. Bold typography with symbolic imagery.',
      icon:'fa-bookmark', meta:['Non-Fiction','Symbolic Design'], link:'#' },

    { id:10, category:'cover', tag:'Book Covers', title:'Our Home Sweet Home & Edward',
      short:'Home/family themed covers with warm palettes.',
      desc:'Warm, family-focused cover designs for Our Home Sweet Home and Edward & Stacey. Soft palettes, inviting typography.',
      icon:'fa-house-chimney', meta:['Warm Palette','Family Theme'], link:'#' },

    { id:11, category:'social', tag:'Perfume & Social Ads', title:'Labnor Perfume Ads',
      short:'Luxury perfume bottle visuals + ad creatives.',
      desc:'High-end perfume ad creatives and luxury bottle visuals for Labnor — social-ready, conversion-focused.',
      icon:'fa-spray-can-sparkles', meta:['Product Photography','Social Ads'], link:'#' },

    { id:12, category:'social', tag:'Perfume & Social Ads', title:'Impact Publishers IG Grid',
      short:'@impactbookpublishers — unified Instagram grid.',
      desc:'Curated Instagram grid system for @impactbookpublishers — cohesive visual identity across feed.',
      icon:'fa-instagram', meta:['Instagram','Grid System'], link:'#' },

    { id:13, category:'audit', tag:'Brand Audits', title:'ZAB RABTA Brand Audit',
      short:'Inconsistent feed → Unified brand system (6 templates).',
      desc:'Complete brand audit for ZAB RABTA — from inconsistent feed to a unified brand system with 6 master templates and full color architecture.',
      icon:'fa-clipboard-check', meta:['6 Templates','Color Architecture'], link:'#' },

    { id:14, category:'audit', tag:'Brand Audits', title:'Learning Zone Overhaul',
      short:'13-chapter comic system + brand refresh.',
      desc:'Full brand and visual overhaul for Learning Zone — 13-chapter comic system, character bible, and consistent brand refresh.',
      icon:'fa-graduation-cap', meta:['13 Chapters','Character Bible'], link:'#' },
  ];

  /* ─────────── RENDER PORTFOLIO ─────────── */
  const grid = document.getElementById('portfolioGrid');
  function renderCards(list) {
    grid.innerHTML = list.map((p, i) => `
      <article class="p-card" data-id="${p.id}" style="animation-delay:${i * 0.04}s">
        <div class="p-thumb">
          <i class="fa-solid ${p.icon}"></i>
          <div class="p-overlay">
            <span>View Details <i class="fa-solid fa-arrow-right"></i></span>
          </div>
        </div>
        <div class="p-body">
          <span class="p-tag">${p.tag}</span>
          <h3 class="p-title">${p.title}</h3>
          <p class="p-desc">${p.short}</p>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.p-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = Number(card.dataset.id);
        openModal(projects.find(p => p.id === id));
      });
      // Cursor hover state
      card.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
      card.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
    });
  }
  renderCards(projects);

  /* ─────────── FILTER ─────────── */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      const filtered = f === 'all' ? projects : projects.filter(p => p.category === f);
      renderCards(filtered);
    });
  });

  /* ─────────── MODAL ─────────── */
  const modal = document.getElementById('projectModal');
  const modalMedia = document.getElementById('modalMedia');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalMeta = document.getElementById('modalMeta');
  const modalLink = document.getElementById('modalLink');

  function openModal(p) {
    if (!p) return;
    modalMedia.innerHTML = `<i class="fa-solid ${p.icon}"></i>`;
    modalTag.textContent = p.tag;
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.desc;
    modalMeta.innerHTML = p.meta.map(m => `<span>${m}</span>`).join('');
    modalLink.href = p.link;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ─────────── NAVBAR ─────────── */
  const navbar = document.getElementById('navbar');
  const navProgress = document.getElementById('navProgress');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    backToTop.classList.toggle('show', y > 500);
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    navProgress.style.width = `${(y / docH) * 100}%`;
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ─────────── MOBILE NAV ─────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ─────────── ACTIVE NAV ─────────── */
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  const navObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-40% 0px -60% 0px' });
  sections.forEach(s => navObs.observe(s));

  /* ─────────── REVEAL ─────────── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in'), i * 80);
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  /* ─────────── COUNTER ─────────── */
  const statObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.max(1, Math.floor(target / 40));
        const t = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(t); }
          el.textContent = current + suffix;
        }, 32);
        statObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num').forEach(el => statObs.observe(el));

  /* ─────────── CUSTOM CURSOR ─────────── */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursorDot.style.left = mx + 'px';
      cursorDot.style.top = my + 'px';
    });
    function animateRing() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top = ry + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover state on interactive elements
    document.querySelectorAll('a, button, .p-card, .service-card').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
    });
  }

  /* ─────────── TYPED TEXT ─────────── */
  const typedEl = document.getElementById('typed');
  const phrases = ['Creative AI Specialist', 'Brand Designer', 'SaaS Architect', 'Book Illustrator'];
  let pi = 0, ci = 0, deleting = false;

  function typeLoop() {
    const word = phrases[pi];
    if (!deleting) {
      typedEl.textContent = word.substring(0, ci++);
      if (ci > word.length) { deleting = true; return setTimeout(typeLoop, 1800); }
    } else {
      typedEl.textContent = word.substring(0, ci--);
      if (ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; ci = 0; }
    }
    setTimeout(typeLoop, deleting ? 50 : 90);
  }
  typeLoop();

  /* ─────────── TEXT SCRAMBLE ─────────── */
  const chars = '!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOP';
  document.querySelectorAll('[data-scramble]').forEach(el => {
    const original = el.textContent;
    let iteration = 0;
    const scrambleObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const interval = setInterval(() => {
            el.textContent = original.split('').map((c, i) => {
              if (c === ' ') return ' ';
              if (i < iteration) return original[i];
              return chars[Math.floor(Math.random() * chars.length)];
            }).join('');
            iteration += 1 / 2;
            if (iteration >= original.length) {
              el.textContent = original;
              clearInterval(interval);
            }
          }, 40);
          scrambleObs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    scrambleObs.observe(el);
  });

  /* ─────────── MAGNETIC BUTTONS ─────────── */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-magnetic]').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ─────────── 3D TILT ─────────── */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (y - 0.5) * -8;
        const ry = (x - 0.5) * 8;
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ─────────── PARTICLES CANVAS ─────────── */
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    const count = Math.min(80, Math.floor((W * H) / 18000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.4,
    }));
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let mouseX = -1000, mouseY = -1000;
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

  function animateParticles() {
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;

      // Mouse repulsion
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const dist = Math.hypot(dx, dy);
      if (dist < 120) {
        p.x += (dx / dist) * 1.2;
        p.y += (dy / dist) * 1.2;
      }

      // Draw particle
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      grad.addColorStop(0, 'rgba(168, 85, 247, 0.8)');
      grad.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const d = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(6, 182, 212, ${0.18 * (1 - d / 130)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* ─────────── BEFORE/AFTER SLIDER ─────────── */
  const baSlider = document.getElementById('baSlider');
  const baBefore = document.getElementById('baBefore');
  const baHandle = document.getElementById('baHandle');
  let dragging = false;

  function moveSlider(clientX) {
    const rect = baSlider.getBoundingClientRect();
    let x = ((clientX - rect.left) / rect.width) * 100;
    x = Math.max(4, Math.min(96, x));
    baBefore.style.width = x + '%';
    baHandle.style.left = x + '%';
  }
  baSlider.addEventListener('mousedown', e => { dragging = true; moveSlider(e.clientX); });
  window.addEventListener('mousemove', e => { if (dragging) moveSlider(e.clientX); });
  window.addEventListener('mouseup', () => { dragging = false; });
  baSlider.addEventListener('touchstart', e => { dragging = true; moveSlider(e.touches[0].clientX); });
  baSlider.addEventListener('touchmove', e => {
    if (dragging) { moveSlider(e.touches[0].clientX); e.preventDefault(); }
  }, { passive: false });
  window.addEventListener('touchend', () => { dragging = false; });

  /* ─────────── CONTACT FORM ─────────── */
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #10B981, #06B6D4)';
    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
      form.reset();
    }, 2500);
  });

  /* ─────────── YEAR ─────────── */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ─────────── PRELOADER ─────────── */
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('preloader').classList.add('hide'), 1800);
  });

});