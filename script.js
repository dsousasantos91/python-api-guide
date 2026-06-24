/* ===== PYTHON ROADMAP — script.js ===== */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. SCROLL SPY ──────────────────────────────────────────
  const sections  = document.querySelectorAll('.section[id]');
  const sbLinks   = document.querySelectorAll('.sb-link[data-section]');
  const progressFill = document.getElementById('progressFill');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sbLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.sb-link[data-section="${entry.target.id}"]`);
        if (active) {
          active.classList.add('active');
          active.scrollIntoView({ block: 'nearest' });
        }
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  sections.forEach(s => observer.observe(s));

  // ── 2. PROGRESS BAR ────────────────────────────────────────
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressFill) progressFill.style.width = pct + '%';
  });

  // ── 3. SIDEBAR LINKS ───────────────────────────────────────
  sbLinks.forEach(link => {
    link.addEventListener('click', () => {
      const target = document.getElementById(link.dataset.section);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // Close mobile sidebar
      document.getElementById('sidebar')?.classList.remove('open');
    });
  });

  // ── 4. ENTRANCE ANIMATIONS ─────────────────────────────────
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06 });

  document.querySelectorAll('.section').forEach(s => sectionObserver.observe(s));

  // ── 5. COPY BUTTONS ────────────────────────────────────────
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const block = btn.closest('.code-block');
      const code  = block?.querySelector('pre code')?.textContent ?? '';
      navigator.clipboard.writeText(code).then(() => {
        btn.classList.add('copied');
        btn.textContent = '✓ Copiado';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = '<span>⎘</span> Copiar';
        }, 2000);
      });
    });
  });

  // ── 6. MOBILE TOGGLE ───────────────────────────────────────
  const toggleBtn = document.getElementById('mobileToggle');
  const sidebar   = document.getElementById('sidebar');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });

    // Close sidebar on outside click
    document.addEventListener('click', e => {
      if (!sidebar.contains(e.target) && e.target !== toggleBtn) {
        sidebar.classList.remove('open');
      }
    });
  }

  // ── 7. HIGHLIGHT.JS ────────────────────────────────────────
  if (typeof hljs !== 'undefined') {
    hljs.highlightAll();
  }

  // ── 8. CARD HOVER GLOW ────────────────────────────────────
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--glow-x', x + '%');
      card.style.setProperty('--glow-y', y + '%');
    });
  });

});
