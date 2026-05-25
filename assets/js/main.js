/**
 * Miral Parmar — Premium Developer Portfolio Script
 * Handles custom animations, scrolling behaviors, card mouse glow tracking, count-up stats, and modal actions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTextScramble();
  initMouseGlow();
  initTiltEffect();
  initScrollReveal();
  initStatsCountUp();
  initResumeModal();
  initContactForm();
  initCanvasBackground();
  initThemeSwapper();
  initScrollProgress();
  initAIDashboard();
});

/* ─── Navigation and Scroll Styling ─── */
function initNavbar() {
  const header = document.querySelector('header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-item a');
  const sections = document.querySelectorAll('section[id]');

  // Scroll state
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active Navigation Highlight
    let currentSection = '';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 150;
      const secHeight = sec.clientHeight;
      if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
        currentSection = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const parent = link.parentElement;
      parent.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        parent.classList.add('active');
      }
    });
  });

  // Mobile Menu Toggle
  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const isExpanded = navMenu.classList.contains('active');
    mobileToggle.innerHTML = isExpanded ? '✕' : '☰';
  });

  // Close mobile menu when link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileToggle.innerHTML = '☰';
    });
  });
}

/* ─── Typewriter & Scramble Title Effect ─── */
function initTextScramble() {
  const words = ["AI-Powered Full Stack Engineer", "SEO Specialist", "MERN Stack Expert"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const targetEl = document.querySelector('.typewriter-text');

  if (!targetEl) return;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      targetEl.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      targetEl.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    // Typing speed adjustments
    let typingSpeed = 100;
    if (isDeleting) typingSpeed /= 2;

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at full word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      // Pause before typing next word
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ─── Card Mouse-Glow Highlight effect ─── */
function initMouseGlow() {
  const glowCards = document.querySelectorAll('.card-glow-wrapper');

  glowCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ─── Hero Card 3D Tilt effect ─── */
function initTiltEffect() {
  const container = document.querySelector('.hero-visual');
  const card = document.querySelector('.dashboard-card');

  if (!container || !card) return;

  container.addEventListener('mousemove', e => {
    const rect = container.getBoundingClientRect();
    // Mouse coords relative to container center
    const x = e.clientX - rect.left - (rect.width / 2);
    const y = e.clientY - rect.top - (rect.height / 2);

    // Convert to rotation angles (max 12deg tilt)
    const rotateX = -(y / (rect.height / 2)) * 12;
    const rotateY = (x / (rect.width / 2)) * 12;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  container.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}

/* ─── Scroll Reveal Animations ─── */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once revealed
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(element => {
    revealObserver.observe(element);
  });
}

/* ─── Stats Count-Up Animation ─── */
function initStatsCountUp() {
  const statsSection = document.querySelector('#about');
  const stats = document.querySelectorAll('.stat-val');
  let animated = false;

  if (!statsSection || stats.length === 0) return;

  const countUp = (element) => {
    const target = parseFloat(element.getAttribute('data-target'));
    const suffix = element.getAttribute('data-suffix') || '';
    const duration = 1500; // 1.5s
    const startTime = performance.now();

    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = easeProgress * target;

      if (target % 1 === 0) {
        element.innerHTML = Math.floor(currentVal) + suffix;
      } else {
        element.innerHTML = currentVal.toFixed(1) + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        element.innerHTML = target + suffix;
      }
    };

    requestAnimationFrame(updateCount);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        stats.forEach(stat => countUp(stat));
        animated = true;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}

/* ─── Resume Modal Preview ─── */
function initResumeModal() {
  const openButtons = document.querySelectorAll('.btn-view-resume');
  const closeButton = document.querySelector('.modal-close');
  const overlay = document.getElementById('resume-modal');

  if (!overlay || !closeButton) return;

  const openModal = (e) => {
    e.preventDefault();
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  const closeModal = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = ''; // Unlock scroll
  };

  openButtons.forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  closeButton.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeModal();
    }
  });

  // ESC key support
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ─── Contact Form Dynamic Feedback ─── */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const successMsg = document.getElementById('form-success-message');
  const errorMsg = document.getElementById('form-error-message');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Hide previous messages
    successMsg.style.display = 'none';
    errorMsg.style.display = 'none';

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      errorMsg.textContent = 'Please fill out all fields.';
      errorMsg.className = 'form-message error';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errorMsg.textContent = 'Please enter a valid email address.';
      errorMsg.className = 'form-message error';
      return;
    }

    // Submit animation simulation (can connect to actual backend/Formspree/etc.)
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending...';

    // Simulate network latency
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      // Clear inputs
      form.reset();

      // Show success
      successMsg.textContent = 'Thank you! Your message has been sent successfully.';
      successMsg.className = 'form-message success';
    }, 1500);
  });
}

/* ─── HTML5 Particle Canvas Background ─── */
function initCanvasBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  const maxParticles = 60;
  const connectionDist = 110;
  const mouse = { x: null, y: null, radius: 120 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(init = false) {
      this.x = Math.random() * canvas.width;
      this.y = init ? Math.random() * canvas.height : -10;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4 + 0.1;
      this.radius = Math.random() * 1.8 + 0.8;
      this.alpha = Math.random() * 0.4 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Mouse collision
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 1.5;
          this.y += Math.sin(angle) * force * 1.5;
        }
      }

      // Boundaries wrap
      if (this.x < 0 || this.x > canvas.width || this.y > canvas.height) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(148, 163, 184, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Draw lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDist) {
          const alpha = (1 - dist / connectionDist) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124, 58, 237, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }
  animate();
}

/* ─── Scroll Progress Bar ─── */
function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const percentage = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${percentage}%`;
    }
  });
}

/* ─── Dynamic Theme Swapper Logic ─── */
function initThemeSwapper() {
  const buttons = document.querySelectorAll('.theme-btn');
  const themes = ['matrix', 'sunset', 'ocean'];

  const setTheme = (theme) => {
    // Remove current theme classes
    themes.forEach(t => document.documentElement.classList.remove(`theme-${t}`));

    // Add selected theme class if not default (cyberpunk)
    if (theme !== 'cyberpunk' && themes.includes(theme)) {
      document.documentElement.classList.add(`theme-${theme}`);
    }

    // Toggle active state on buttons
    buttons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.getAttribute('data-theme') === theme) {
        btn.classList.add('active');
      }
    });

    localStorage.setItem('miral-portfolio-theme', theme);
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-theme');
      setTheme(theme);
    });
  });

  // Load saved theme on initialization
  const savedTheme = localStorage.getItem('miral-portfolio-theme') || 'cyberpunk';
  setTheme(savedTheme);
}

/* ─── Interactive AI Agent Dashboard Logic ─── */
function initAIDashboard() {
  const tabs = document.querySelectorAll('.dash-tab');
  const runBtn = document.getElementById('run-agent-btn');
  const consoleOutput = document.getElementById('console-output');

  // Tab switching logic
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.getAttribute('data-target');
      document.querySelectorAll('.dash-tab-content').forEach(c => {
        c.style.display = 'none';
      });
      const activeContent = document.getElementById(target);
      if (activeContent) {
        activeContent.style.display = 'block';
      }
    });
  });

  // Run AI Agent pipeline simulation
  if (runBtn && consoleOutput) {
    runBtn.addEventListener('click', () => {
      runBtn.disabled = true;
      const btnText = runBtn.querySelector('span:last-child');
      const originalText = btnText.textContent;
      btnText.textContent = 'Executing...';

      consoleOutput.innerHTML = '';

      const steps = [
        { text: '> [SYSTEM] ⚡ Initializing Agent Core Engine...', type: 'line-system' },
        { text: '> [AGENT] 🧠 Accessing Pinecone Vector Store (RAG connected)...', type: 'line-info' },
        { text: '> [MODEL] 🌐 Invoking Gemini-3.5-Flash pipeline...', type: 'line-info' },
        { text: '> [SUCCESS] ✅ Pipeline executed in 242ms! Code: 200 OK', type: 'line-success' }
      ];

      steps.forEach((step, idx) => {
        setTimeout(() => {
          const div = document.createElement('div');
          div.className = `console-line ${step.type}`;
          div.textContent = step.text;
          consoleOutput.appendChild(div);
          consoleOutput.scrollTop = consoleOutput.scrollHeight;

          if (idx === steps.length - 1) {
            runBtn.disabled = false;
            btnText.textContent = originalText;
          }
        }, idx * 450);
      });
    });
  }
}
