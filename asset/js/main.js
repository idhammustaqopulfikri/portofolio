(() => {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  const state = {
    activeFilter: "all",
    currentCertificate: null,
    currentProject: null,
    theme: localStorage.getItem("portfolio-theme") || "dark"
  };

  const icons = {
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 3.68a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.12L2 22l5.02-1.6A9.93 9.93 0 1 0 12.04 2Zm5.83 14.17c-.24.68-1.4 1.3-1.95 1.35-.5.05-.96.23-3.23-.68-2.72-1.09-4.46-3.89-4.6-4.07-.13-.18-1.1-1.46-1.1-2.79s.69-1.98.94-2.25c.24-.27.53-.34.71-.34h.51c.16 0 .39-.06.61.47.22.54.77 1.88.84 2.02.07.13.11.29.02.47-.09.18-.13.29-.27.45l-.4.47c-.13.14-.28.29-.12.57.16.27.72 1.19 1.54 1.93 1.06 1 1.95 1.31 2.23 1.45.28.14.44.12.61-.07.16-.18.7-.81.88-1.09.18-.27.37-.22.62-.13.25.09 1.58.74 1.85.88.27.13.45.2.52.31.07.11.07.64-.17 1.32Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2Z"/></svg>',
    location: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const skillIcons = {
    frontend: "FE",
    backend: "BE",
    cms: "CMS",
    design: "UX",
    tools: "DEV",
    database: "DB"
  };

  const contactIcons = {
    Email: "email",
    WhatsApp: "phone",
    Location: "location"
  };

  function initTheme() {
    document.documentElement.dataset.theme = state.theme;
    const icon = $("#themeToggle .theme-icon");
    if (icon) icon.textContent = state.theme === "dark" ? "☀" : "☾";
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", state.theme);
    initTheme();
  }

  function socialLink(social, extraClass = "") {
    return `<a class="social-btn ${extraClass}" href="${social.url}" target="_blank" rel="noopener noreferrer" aria-label="${social.name}">${icons[social.icon]}</a>`;
  }

  function footerSocialLink(social) {
    return `<a class="footer-social-link" href="${social.url}" target="_blank" rel="noopener noreferrer"><span class="footer-social-icon">${icons[social.icon]}</span>${social.name}</a>`;
  }

  function renderHero() {
    const { profile } = PORTFOLIO_DATA;
    $("#heroName").textContent = profile.name;
    $("#heroDescription").textContent = profile.description;
    $("#heroSocials").innerHTML = PORTFOLIO_DATA.socials.map((social) => socialLink(social)).join("");
    startTyping(profile.roles);
  }

  function startTyping(roles) {
    const target = $("#typingText");
    if (!target || prefersReducedMotion) {
      if (target) target.textContent = roles.join(" | ");
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout;

    function tick() {
      const current = roles[roleIndex];
      target.textContent = current.slice(0, charIndex);

      let delay = deleting ? 38 : 78;
      if (!deleting && charIndex === current.length) delay = 1600;
      if (deleting && charIndex === 0) delay = 420;

      if (!deleting && charIndex === current.length) {
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }

      charIndex += deleting ? -1 : 1;
      timeout = window.setTimeout(tick, delay);
    }

    tick();
    window.addEventListener("beforeunload", () => window.clearTimeout(timeout));
  }

  function renderAbout() {
    const { profile, about } = PORTFOLIO_DATA;
    $("#aboutYears").textContent = profile.yearsExperience;
    $("#aboutLead").textContent = about.lead;
    $("#aboutText").textContent = about.text;
    $("#aboutInfo").innerHTML = about.info
      .map((item) => `<div class="info-item"><span>${item.label}</span><strong>${item.value}</strong></div>`)
      .join("");
    $("#aboutStats").innerHTML = about.stats
      .map((stat) => `<div class="stat-card"><strong>${stat.value}</strong><span>${stat.label}</span></div>`)
      .join("");
  }

  function renderSkills() {
    $("#skillsGrid").innerHTML = PORTFOLIO_DATA.skills
      .map((skill) => `
        <article class="skill-card">
          <div class="skill-head">
            <div class="skill-icon">${skillIcons[skill.icon] || "SK"}</div>
            <h3>${skill.category}</h3>
          </div>
          ${skill.items
            .map(
              (item) => `
                <div class="skill-item">
                  <div class="skill-meta"><span>${item.name}</span><strong>${item.level}%</strong></div>
                  <div class="skill-bar"><div class="skill-fill" data-level="${item.level}"></div></div>
                </div>
              `
            )
            .join("")}
        </article>
      `)
      .join("");
  }

  function categoryLabel(category) {
    return category === "ui-ux" ? "UI/UX Design" : category === "e-commerce" ? "E-Commerce" : "Website";
  }

  function renderFilters() {
    const categories = ["all", "website", "e-commerce", "ui-ux"];
    $("#projectFilters").innerHTML = categories
      .map((category) => {
        const label = category === "all" ? "All" : categoryLabel(category);
        return `<button class="filter-btn ${category === state.activeFilter ? "active" : ""}" data-filter="${category}" type="button">${label}</button>`;
      })
      .join("");

    $$(".filter-btn", $("#projectFilters")).forEach((button) => {
      button.addEventListener("click", () => {
        state.activeFilter = button.dataset.filter;
        $$(".filter-btn", $("#projectFilters")).forEach((item) => item.classList.toggle("active", item === button));
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const projects = PORTFOLIO_DATA.projects.filter((project) => state.activeFilter === "all" || project.category === state.activeFilter);
    $("#projectsGrid").innerHTML = projects
      .map(
        (project, index) => `
          <article class="project-card" data-project-index="${PORTFOLIO_DATA.projects.indexOf(project)}">
            <div class="project-media">
              <img src="${project.image}" alt="${project.title}" loading="lazy" />
              <span class="project-tag">${categoryLabel(project.category)}</span>
            </div>
            <div class="project-body">
              <h3>${project.title}</h3>
              <p>${project.description}</p>
              <div class="tech-list">${project.tech.map((tech) => `<span class="tech-pill">${tech}</span>`).join("")}</div>
              <div class="project-actions">
                <a class="btn btn-primary" href="${project.live}" target="_blank" rel="noopener noreferrer">Live Demo</a>
                <button class="btn btn-ghost" type="button" data-details="${index}">Details</button>
                <a class="btn btn-ghost" href="${project.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository">GitHub</a>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    $$("[data-details]", $("#projectsGrid")).forEach((button) => {
      button.addEventListener("click", () => openProjectModal(Number(button.dataset.details)));
    });
  }

  function renderTimeline() {
    const typeLabels = {
      education: "Education",
      work: "Work Experience",
      organization: "Organization",
      training: "Training"
    };

    $("#timeline").innerHTML = PORTFOLIO_DATA.timeline
      .map(
        (item) => `
          <div class="timeline-item reveal-up">
            <div class="timeline-card">
              <div class="timeline-top">
                <span class="timeline-type">${typeLabels[item.type] || item.type}</span>
                <span class="timeline-period">${item.period}</span>
              </div>
              <h3>${item.title}</h3>
              <div class="timeline-org">${item.organization}</div>
              <p>${item.description}</p>
            </div>
          </div>
        `
      )
      .join("");
  }

  function renderCertificates() {
    $("#certificatesGrid").innerHTML = PORTFOLIO_DATA.certificates
      .map(
        (certificate, index) => `
          <article class="certificate-card">
            <div class="certificate-media">
              <img src="${certificate.image}" alt="${certificate.title}" loading="lazy" />
            </div>
            <div class="certificate-body">
              <h3>${certificate.title}</h3>
              <p>${certificate.provider}</p>
              <span class="year">${certificate.year}</span>
              <div class="project-actions" style="margin-top:1rem">
                <button class="btn btn-ghost" type="button" data-certificate="${index}">View Certificate</button>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    $$("[data-certificate]", $("#certificatesGrid")).forEach((button) => {
      button.addEventListener("click", () => openCertificateModal(Number(button.dataset.certificate)));
    });
  }

  function renderContact() {
    const { profile } = PORTFOLIO_DATA;
    const items = [
      { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
      { label: "WhatsApp", value: profile.whatsapp, href: `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}` },
      { label: "Location", value: profile.location, href: "https://www.google.com/maps/search/?api=1&query=Indonesia" }
    ];

    $("#contactList").innerHTML = items
      .map(
        (item) => `
          <a class="contact-item" href="${item.href}" target="${item.label === "Location" ? "_blank" : "_self"}" rel="${item.label === "Location" ? "noopener noreferrer" : ""}">
            <span class="contact-icon">${icons[contactIcons[item.label]]}</span>
            <span><span>${item.label}</span><br /><strong>${item.value}</strong></span>
          </a>
        `
      )
      .join("");

    $("#contactSocials").innerHTML = PORTFOLIO_DATA.socials.map((social) => socialLink(social)).join("");
    $("#footerSocials").innerHTML = PORTFOLIO_DATA.socials.map((social) => footerSocialLink(social)).join("");
  }

  function openCertificateModal(index) {
    const certificate = PORTFOLIO_DATA.certificates[index];
    if (!certificate) return;
    state.currentCertificate = certificate;
    $("#modalImage").src = certificate.image;
    $("#modalImage").alt = certificate.title;
    $("#modalTitle").textContent = certificate.title;
    $("#modalProvider").textContent = `${certificate.provider} • ${certificate.year}`;
    $("#modalLink").href = certificate.link;
    $("#certificateModal").classList.add("open");
    $("#certificateModal").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function openProjectModal(index) {
    const filtered = PORTFOLIO_DATA.projects.filter((project) => state.activeFilter === "all" || project.category === state.activeFilter);
    const project = filtered[index];
    if (!project) return;
    state.currentProject = project;
    $("#projectModalImage").src = project.image;
    $("#projectModalImage").alt = project.title;
    $("#projectModalTag").textContent = categoryLabel(project.category);
    $("#projectModalTitle").textContent = project.title;
    $("#projectModalDescription").textContent = project.description;
    $("#projectModalTech").innerHTML = project.tech.map((tech) => `<span class="tech-pill">${tech}</span>`).join("");
    $("#projectModalLive").href = project.live;
    $("#projectModalGithub").href = project.github;
    $("#projectModal").classList.add("open");
    $("#projectModal").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModals() {
    $$(".modal-custom").forEach((modal) => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "";
  }

  function toast(message, type = "success") {
    const stack = $("#toastStack");
    const element = document.createElement("div");
    element.className = `toast ${type}`;
    element.textContent = message;
    stack.appendChild(element);
    window.setTimeout(() => {
      element.style.opacity = "0";
      element.style.transform = "translateY(10px)";
      element.style.transition = "all 0.35s ease";
      window.setTimeout(() => element.remove(), 360);
    }, 3600);
  }

  function initParticles() {
    const canvas = $("#particles");
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const mouse = { x: null, y: null };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.floor((width * height) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2 + 0.6
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < -20) particle.x = width + 20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = height + 20;
        if (particle.y > height + 20) particle.y = -20;

        if (mouse.x !== null) {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 120) {
            particle.x += dx / distance * 0.25;
            particle.y += dy / distance * 0.25;
          }
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56,189,248,0.55)";
        ctx.fill();

        for (let j = index + 1; j < particles.length; j++) {
          const other = particles[j];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance < 110) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(139,92,246,${(1 - distance / 110) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("mousemove", (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    resize();
    draw();
  }

  function initCursor() {
    if (isTouchDevice || prefersReducedMotion) return;
    const dot = $("#cursorDot");
    const ring = $("#cursorRing");
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let ringX = x;
    let ringY = y;

    window.addEventListener("mousemove", (event) => {
      x = event.clientX;
      y = event.clientY;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    });

    (function animateRing() {
      ringX += (x - ringX) * 0.16;
      ringY += (y - ringY) * 0.16;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateRing);
    })();

    document.addEventListener("mouseover", (event) => {
      ring.classList.toggle("hovering", Boolean(event.target.closest("a, button, input, textarea, .project-card, .certificate-card")));
    });
  }

  function initMagneticButtons() {
    if (isTouchDevice || prefersReducedMotion) return;
    $$(".magnetic").forEach((button) => {
      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        button.style.transform = `translate(${x * 0.16}px, ${y * 0.22}px)`;
      });
      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });
  }

  function initNavbar() {
    const navbar = $("#navbar");
    const toggle = $("#navToggle");
    const menu = $("#navMenu");
    const progress = $("#scrollProgress");
    const backTop = $("#backTop");

    function updateNavbar() {
      const scrolled = window.scrollY > 30;
      navbar.classList.toggle("scrolled", scrolled);
      backTop.style.opacity = window.scrollY > 500 ? "1" : "0.55";
      backTop.style.pointerEvents = window.scrollY > 500 ? "auto" : "none";

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? window.scrollY / max : 0;
      progress.style.transform = `scaleX(${value})`;
    }

    window.addEventListener("scroll", updateNavbar, { passive: true });
    updateNavbar();

    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });

    $$(".nav-link", menu).forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    $$("[data-scroll]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      });
    });
  }

  function initScrollSpy() {
    const sections = $$("main section[id]");
    const links = $$(".nav-link");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  function initRevealAnimations() {
    const revealElements = $$(".reveal-up, .reveal-left, .reveal-right, .reveal-scale, .timeline-item");
    if (prefersReducedMotion) {
      revealElements.forEach((element) => element.classList.add("visible"));
      $$(".skill-fill").forEach((fill) => (fill.style.width = `${fill.dataset.level}%`));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          $$(".skill-fill", entry.target).forEach((fill) => (fill.style.width = `${fill.dataset.level}%`));
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16 }
    );

    revealElements.forEach((element) => observer.observe(element));

    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          $$(".skill-fill", entry.target).forEach((fill) => (fill.style.width = `${fill.dataset.level}%`));
          skillObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    $$(".skill-card").forEach((card) => skillObserver.observe(card));
  }

  function initGsapEnhancements() {
    if (!window.gsap || !window.ScrollTrigger || prefersReducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-badge, .eyebrow, .hero-name, .typing-title, .hero-description, .hero-actions, .social-row", {
      y: 34,
      opacity: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.15
    });

    gsap.fromTo(
      ".hero-visual",
      { scale: 0.88, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.25
      }
    );

    gsap.to(".hero-grid", {
      yPercent: 18,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.utils.toArray(".section-heading").forEach((heading) => {
      gsap.fromTo(
        heading,
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%"
          }
        }
      );
    });
  }

  function initForm() {
    const form = $("#contactForm");
    const status = $("#formStatus");
    const submitBtn = $("#submitBtn");

    function setInvalid(input, invalid) {
      input.closest(".form-group").classList.toggle("invalid", invalid);
    }

    $$("input, textarea", form).forEach((input) => {
      input.addEventListener("input", () => setInvalid(input, false));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      let valid = true;

      ["name", "subject", "message"].forEach((key) => {
        const invalid = !String(data[key] || "").trim();
        setInvalid(form.elements[key], invalid);
        valid = valid && !invalid;
      });

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || "");
      setInvalid(form.elements.email, !emailValid);
      valid = valid && emailValid;

      if (!valid) {
        status.textContent = "Please complete all required fields correctly.";
        status.className = "form-status error";
        return;
      }

      submitBtn.disabled = true;
      const originalText = submitBtn.querySelector("span").textContent;
      submitBtn.querySelector("span").textContent = "Sending...";
      status.textContent = "";
      status.className = "form-status";

      const subject = encodeURIComponent(data.subject);
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
      window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${subject}&body=${body}`;
      status.textContent = "Email client opened. If it did not open, please email me directly.";
      status.className = "form-status";
      form.reset();

      submitBtn.disabled = false;
      submitBtn.querySelector("span").textContent = originalText;
    });
  }

  function initModals() {
    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-modal]")) closeModals();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModals();
    });
  }

  function initMisc() {
    $("#year").textContent = new Date().getFullYear();
    $("#themeToggle").addEventListener("click", toggleTheme);
  }

  function renderAll() {
    renderHero();
    renderAbout();
    renderSkills();
    renderFilters();
    renderProjects();
    renderTimeline();
    renderCertificates();
    renderContact();
  }

  function hideLoader() {
    const loader = $("#pageLoader");
    loader.classList.add("loaded");
    window.setTimeout(() => loader.remove(), 900);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderAll();
    initParticles();
    initCursor();
    initMagneticButtons();
    initNavbar();
    initScrollSpy();
    initRevealAnimations();
    initGsapEnhancements();
    initForm();
    initModals();
    initMisc();

    if (document.readyState === "complete") hideLoader();
    else window.addEventListener("load", hideLoader, { once: true });
    window.setTimeout(hideLoader, 2200);
  });
})();
