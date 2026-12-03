/* ═══════════════════════════════════════════
   DUNURA HESARA — PORTFOLIO SCRIPTS
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Hero Greeting Typing Animation ──
  const greetingEl = document.querySelector('.hero__greeting');
  if (greetingEl) {
    const fullText = greetingEl.textContent.trim();
    greetingEl.textContent = '';
    let idx = 0;
    const typeNext = () => {
      if (idx < fullText.length) {
        greetingEl.textContent += fullText[idx++];
        setTimeout(typeNext, 95);
      } else {/* ═══════════════════════════════════════════
   DUNURA HESARA — PORTFOLIO SCRIPTS
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Hero Greeting Typing Animation ──
  const greetingEl = document.querySelector('.hero__greeting');
  if (greetingEl) {
    const fullText = greetingEl.textContent.trim();
    greetingEl.textContent = '';
    let idx = 0;
    const typeNext = () => {
      if (idx < fullText.length) {
        greetingEl.textContent += fullText[idx++];
        setTimeout(typeNext, 95);
      } else {
        greetingEl.classList.add('typed');
      }
    };
    setTimeout(typeNext, 300);
  }

  // ── Custom Cursor (GPU-accelerated rAF) ──
  const cursor = document.getElementById('cursor');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = -100, mouseY = -100, rafPending = false;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX - 9;
      mouseY = e.clientY - 9;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
          rafPending = false;
        });
      }
    }, { passive: true });
    const hoverEls = document.querySelectorAll('a, button, .project-card, .blog-card');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  // ── Navbar scroll effect ──
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ── Mobile menu ──
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks') || document.querySelector('.nav__links');
  const navClose = document.getElementById('navClose');
  let menuOpenScrollY = 0;

  function openMenu() {
    menuOpenScrollY = window.scrollY;
    burger.classList.add('open');
    navLinks.classList.add('open');
  }

  function closeMenu() {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  }

  burger.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (navClose) {
    navClose.addEventListener('click', closeMenu);
  }

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Hide mobile menu when scrolling down after opening
  window.addEventListener('scroll', () => {
    if (navLinks.classList.contains('open') && window.scrollY > menuOpenScrollY + 10) {
      closeMenu();
    }
  }, { passive: true });

  // ── Scroll Reveal (Intersection Observer) ──
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), (i % 4) * 70);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  reveals.forEach(el => revealObserver.observe(el));

  // ── Project & Blog Filter ──
  const filterBtns = document.querySelectorAll('.work__filter');
  const cards = document.querySelectorAll('.project-card, .blog-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const category = card.dataset.category || '';
        if (filter === 'all' || category.includes(filter)) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ── Lightbox ──
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox__img');
    const lightboxClose = lightbox.querySelector('.lightbox__close');

    document.querySelectorAll('.project-card__overlay').forEach(overlay => {
      overlay.addEventListener('click', () => {
        const card = overlay.closest('.project-card');
        const img = overlay.parentElement.querySelector('img');
        if (card) {
          card.classList.add('flipping');
        }
        setTimeout(() => {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }, 260);
        setTimeout(() => {
          if (card) card.classList.remove('flipping');
        }, 500);
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // ── Blog Article Modal ──
  const blogModal = document.getElementById('blogModal');
  if (blogModal) {
    const modalImg = blogModal.querySelector('.blog-modal__img');
    const modalTag = blogModal.querySelector('.blog-modal__tag');
    const modalDate = blogModal.querySelector('.blog-modal__date');
    const modalTitle = blogModal.querySelector('.blog-modal__title');
    const modalText = blogModal.querySelector('.blog-modal__text');
    const modalClose = blogModal.querySelector('.blog-modal__close');

    document.querySelectorAll('.blog-card').forEach(card => {
      const openBtn = card.querySelector('.blog-card__read');
      const trigger = openBtn || card;
      trigger.addEventListener('click', () => {
        const img = card.querySelector('img');
        const tag = card.querySelector('.blog-card__tag');
        const date = card.querySelector('.blog-card__date');
        const title = card.querySelector('.blog-card__title');
        const fullBody = card.querySelector('.blog-card__full');

        if (img) {
          modalImg.src = img.src;
          modalImg.alt = img.alt;
        }
        modalTag.textContent = tag ? tag.textContent : '';
        modalDate.textContent = date ? date.textContent : '';
        modalTitle.textContent = title ? title.textContent : '';
        modalText.innerHTML = fullBody ? fullBody.innerHTML : '';

        blogModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeBlogModal() {
      blogModal.classList.remove('active');
      document.body.style.overflow = '';
    }
    modalClose.addEventListener('click', closeBlogModal);
    blogModal.addEventListener('click', (e) => {
      if (e.target === blogModal) closeBlogModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && blogModal.classList.contains('active')) closeBlogModal();
    });
  }

  // ── Contact Form (AJAX → Formspree) ──
  const form = document.getElementById('contactForm');
  if (form) {
    const formStatus = document.getElementById('formStatus');
    const btn = form.querySelector('.contact__btn');
    const originalBtnHTML = btn.innerHTML;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Disable button and show loading state
      btn.disabled = true;
      btn.innerHTML = '<span>Sending...</span>';
      formStatus.textContent = '';
      formStatus.className = 'form-status';

      try {
        const formData = new FormData(form);
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' },
        });

        const result = await response.json().catch(() => ({}));

        if (response.ok) {
          // Success
          btn.innerHTML = '<span>Sent! ✓</span>';
          btn.style.background = 'var(--accent)';
          btn.style.color = 'var(--bg)';
          formStatus.textContent = 'Thank you! Your message has been sent.';
          formStatus.classList.add('form-status--success');
          form.reset();

          setTimeout(() => {
            btn.innerHTML = originalBtnHTML;
            btn.style.background = '';
            btn.style.color = '';
            btn.disabled = false;
            formStatus.textContent = '';
            formStatus.className = 'form-status';
          }, 4000);
        } else {
          // Formspree validation or server error
          const errorMsg = result.errors
            ? result.errors.map(err => err.message).join(' ')
            : (result.error || 'Something went wrong. Please try again.');
          formStatus.textContent = errorMsg;
          formStatus.classList.add('form-status--error');
          btn.innerHTML = originalBtnHTML;
          btn.disabled = false;
        }
      } catch (err) {
        // Network error
        formStatus.textContent = 'Could not connect. Please try again later.';
        formStatus.classList.add('form-status--error');
        btn.innerHTML = originalBtnHTML;
        btn.disabled = false;
      }
    });
  }

  // ── Fade-in-up keyframe (injected for filter animation) ──
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);

});

        greetingEl.classList.add('typed');
      }
    };
    setTimeout(typeNext, 300);
  }

  // ── Custom Cursor (GPU-accelerated rAF) ──
  const cursor = document.getElementById('cursor');
  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = -100, mouseY = -100, rafPending = false;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX - 9;
      mouseY = e.clientY - 9;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
          rafPending = false;
        });
      }
    }, { passive: true });
    const hoverEls = document.querySelectorAll('a, button, .project-card, .blog-card');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  // ── Navbar scroll effect ──
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ── Mobile menu ──
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks') || document.querySelector('.nav__links');
  const navClose = document.getElementById('navClose');
  let menuOpenScrollY = 0;

  function openMenu() {
    menuOpenScrollY = window.scrollY;
    burger.classList.add('open');
    navLinks.classList.add('open');
  }

  function closeMenu() {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  }

  burger.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (navClose) {
    navClose.addEventListener('click', closeMenu);
  }

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Hide mobile menu when scrolling down after opening
  window.addEventListener('scroll', () => {
    if (navLinks.classList.contains('open') && window.scrollY > menuOpenScrollY + 10) {
      closeMenu();
    }
  }, { passive: true });

  // ── Scroll Reveal (Intersection Observer) ──
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), (i % 4) * 70);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  reveals.forEach(el => revealObserver.observe(el));

  // ── Project & Blog Filter ──
  const filterBtns = document.querySelectorAll('.work__filter');
  const cards = document.querySelectorAll('.project-card, .blog-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const category = card.dataset.category || '';
        if (filter === 'all' || category.includes(filter)) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ── Lightbox ──
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox__img');
    const lightboxClose = lightbox.querySelector('.lightbox__close');

    document.querySelectorAll('.project-card__overlay').forEach(overlay => {
      overlay.addEventListener('click', () => {
        const card = overlay.closest('.project-card');
        const img = overlay.parentElement.querySelector('img');
        if (card) {
          card.classList.add('flipping');
        }
        setTimeout(() => {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }, 260);
        setTimeout(() => {
          if (card) card.classList.remove('flipping');
        }, 500);
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // ── Blog Article Modal ──
  const blogModal = document.getElementById('blogModal');
  if (blogModal) {
    const modalImg = blogModal.querySelector('.blog-modal__img');
    const modalTag = blogModal.querySelector('.blog-modal__tag');
    const modalDate = blogModal.querySelector('.blog-modal__date');
    const modalTitle = blogModal.querySelector('.blog-modal__title');
    const modalText = blogModal.querySelector('.blog-modal__text');
    const modalClose = blogModal.querySelector('.blog-modal__close');

    document.querySelectorAll('.blog-card').forEach(card => {
      const openBtn = card.querySelector('.blog-card__read');
      const trigger = openBtn || card;
      trigger.addEventListener('click', () => {
        const img = card.querySelector('img');
        const tag = card.querySelector('.blog-card__tag');
        const date = card.querySelector('.blog-card__date');
        const title = card.querySelector('.blog-card__title');
        const fullBody = card.querySelector('.blog-card__full');

        if (img) {
          modalImg.src = img.src;
          modalImg.alt = img.alt;
        }
        modalTag.textContent = tag ? tag.textContent : '';
        modalDate.textContent = date ? date.textContent : '';
        modalTitle.textContent = title ? title.textContent : '';
        modalText.innerHTML = fullBody ? fullBody.innerHTML : '';

        blogModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeBlogModal() {
      blogModal.classList.remove('active');
      document.body.style.overflow = '';
    }
    modalClose.addEventListener('click', closeBlogModal);
    blogModal.addEventListener('click', (e) => {
      if (e.target === blogModal) closeBlogModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && blogModal.classList.contains('active')) closeBlogModal();
    });
  }

  // ── Contact Form (AJAX → Formspree) ──
  const form = document.getElementById('contactForm');
  if (form) {
    const formStatus = document.getElementById('formStatus');
    const btn = form.querySelector('.contact__btn');
    const originalBtnHTML = btn.innerHTML;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Disable button and show loading state
      btn.disabled = true;
      btn.innerHTML = '<span>Sending...</span>';
      formStatus.textContent = '';
      formStatus.className = 'form-status';

      try {
        const formData = new FormData(form);
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' },
        });

        const result = await response.json().catch(() => ({}));

        if (response.ok) {
          // Success
          btn.innerHTML = '<span>Sent! ✓</span>';
          btn.style.background = 'var(--accent)';
          btn.style.color = 'var(--bg)';
          formStatus.textContent = 'Thank you! Your message has been sent.';
          formStatus.classList.add('form-status--success');
          form.reset();

          setTimeout(() => {
            btn.innerHTML = originalBtnHTML;
            btn.style.background = '';
            btn.style.color = '';
            btn.disabled = false;
            formStatus.textContent = '';
            formStatus.className = 'form-status';
          }, 4000);
        } else {
          // Formspree validation or server error
          const errorMsg = result.errors
            ? result.errors.map(err => err.message).join(' ')
            : (result.error || 'Something went wrong. Please try again.');
          formStatus.textContent = errorMsg;
          formStatus.classList.add('form-status--error');
          btn.innerHTML = originalBtnHTML;
          btn.disabled = false;
        }
      } catch (err) {
        // Network error
        formStatus.textContent = 'Could not connect. Please try again later.';
        formStatus.classList.add('form-status--error');
        btn.innerHTML = originalBtnHTML;
        btn.disabled = false;
      }
    });
  }

  // ── Fade-in-up keyframe (injected for filter animation) ──
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);

});
