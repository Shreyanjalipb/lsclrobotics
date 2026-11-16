(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typeof SmoothScroll === "function") {
    if (prefersReduced && SmoothScroll.destroy) {
      SmoothScroll.destroy();
    } else if (!prefersReduced) {
      SmoothScroll({
        frameRate: 150,
        animationTime: 900,
        stepSize: 80,
        pulseAlgorithm: true,
        pulseScale: 4,
        pulseNormalize: 1,
        accelerationDelta: 50,
        accelerationMax: 3,
        keyboardSupport: true,
        arrowScroll: 50,
        fixedBackground: true
      });
    }
  }
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll("[data-nav]");
  const sections = ["home", "solution", "programs", "schools", "gallery", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  document.getElementById("year").textContent = new Date().getFullYear();

  const themeToggle = document.getElementById("theme-toggle");
  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ws-theme", theme);
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    const meta = document.getElementById("theme-color");
    if (meta) meta.setAttribute("content", theme === "dark" ? "#050608" : "#ffffff");
  };
  applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  const setHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };
  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    menuToggle.classList.toggle("is-open", !open);
    mobileMenu.hidden = open;
    menuToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
      if (!mobileMenu.hidden) {
        menuToggle.click();
      }
    });
  });

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === id);
    });
  };

  const onScrollSpy = () => {
    let current = "home";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top - 120 <= 0) {
        current = section.id;
      }
    });
    setActive(current);
  };
  window.addEventListener("scroll", onScrollSpy, { passive: true });
  onScrollSpy();

  const heroCopy = document.querySelector("[data-hero-intro]");
  if (heroCopy) {
    const lines = [...heroCopy.querySelectorAll(".type-line")];
    const kicker = heroCopy.querySelector(".hero-kicker");
    const lead = heroCopy.querySelector(".hero-lead");
    const cta = heroCopy.querySelector(".hero-cta");

    if (prefersReduced) {
      if (kicker) kicker.classList.add("is-in");
      if (lead) lead.classList.add("is-in");
      if (cta) cta.classList.add("is-in");
    } else {
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      const typeLine = (el, text, speed) =>
        new Promise((resolve) => {
          el.textContent = "";
          el.classList.add("is-typing");
          let i = 0;
          const tick = () => {
            i += 1;
            el.textContent = text.slice(0, i);
            if (i < text.length) setTimeout(tick, speed);
            else {
              el.classList.remove("is-typing");
              el.classList.add("is-typed");
              resolve();
            }
          };
          tick();
        });

      lines.forEach((el) => {
        el.textContent = "";
      });

      (async () => {
        if (kicker) kicker.classList.add("is-in");
        await wait(280);
        for (const el of lines) {
          await typeLine(el, el.dataset.type || "", 32);
          await wait(90);
        }
        if (lead) lead.classList.add("is-in");
        await wait(120);
        if (cta) cta.classList.add("is-in");
      })();
    }
  }

  if (!prefersReduced && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  const stats = document.querySelectorAll(".stat-value[data-count]");
  const animateCount = (el) => {
    const end = Number(el.dataset.count);
    if (!Number.isFinite(end) || end < 0) return;
    const suffix = el.dataset.suffix || "";
    const useComma = el.dataset.format === "comma";
    const duration = 1400;
    const start = performance.now();
    const format = (n) => `${useComma ? Math.round(n).toLocaleString("en-IN") : Math.round(n)}${suffix}`;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = end * (1 - Math.pow(1 - progress, 3));
      el.textContent = format(Math.max(0, value));
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = format(end);
    };
    requestAnimationFrame(tick);
  };
  if (!prefersReduced && stats.length) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll(".stat-value[data-count]").forEach(animateCount);
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.4 });
    const strip = document.querySelector("[data-stats]");
    if (strip) statsObserver.observe(strip);
  }

  if (!prefersReduced) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${y * -10}deg) translateY(-6px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });

    const orbit = document.querySelector(".hero-orbit");
    if (orbit) {
      window.addEventListener("pointermove", (event) => {
        const x = (event.clientX / window.innerWidth - 0.5) * 8;
        const y = (event.clientY / window.innerHeight - 0.5) * 6;
        orbit.style.transform = `translate(${x}px, ${y}px)`;
      }, { passive: true });
    }
  }

  const videoModal = document.getElementById("video-modal");
  const programVideo = document.getElementById("program-video");
  const heroVideo = document.getElementById("hero-video");

  const syncVideoOverlay = (video) => {
    if (!video) return;
    const overlay = document.querySelector(`[data-play-video="${video.id}"]`);
    if (!overlay) return;
    const idle = video.paused && (video.ended || video.currentTime < 0.25);
    overlay.hidden = !idle;
    video.controls = !idle;
  };

  const pauseVideo = (video) => {
    if (!video) return;
    video.pause();
    syncVideoOverlay(video);
  };

  document.querySelectorAll("[data-play-video]").forEach((btn) => {
    const video = document.getElementById(btn.getAttribute("data-play-video"));
    if (!video) return;
    btn.addEventListener("click", () => {
      if (video === programVideo) pauseVideo(heroVideo);
      if (video === heroVideo) pauseVideo(programVideo);
      video.play();
    });
    video.addEventListener("play", () => {
      if (video === programVideo) pauseVideo(heroVideo);
      if (video === heroVideo) pauseVideo(programVideo);
      syncVideoOverlay(video);
    });
    video.addEventListener("pause", () => syncVideoOverlay(video));
    video.addEventListener("ended", () => {
      video.currentTime = 0;
      syncVideoOverlay(video);
    });
  });

  if (programVideo && "IntersectionObserver" in window) {
    const videoWatch = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) pauseVideo(programVideo);
      });
    }, { threshold: 0.2 });
    videoWatch.observe(programVideo);
  }

  document.getElementById("watch-video-btn").addEventListener("click", () => {
    pauseVideo(programVideo);
    videoModal.showModal();
  });
  videoModal.querySelectorAll("[data-close-video]").forEach((btn) => {
    btn.addEventListener("click", () => videoModal.close());
  });
  videoModal.addEventListener("close", () => pauseVideo(heroVideo));

  const galleryItems = [...document.querySelectorAll("[data-gallery-index]")];
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let galleryIndex = 0;

  const openLightbox = (index) => {
    galleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[galleryIndex];
    const img = item.querySelector("img");
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = item.querySelector(".gallery-caption")?.textContent || img.alt;
    if (!lightbox.open) lightbox.showModal();
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(Number(item.dataset.galleryIndex)));
  });
  document.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());
  document.querySelector("[data-lightbox-prev]").addEventListener("click", () => openLightbox(galleryIndex - 1));
  document.querySelector("[data-lightbox-next]").addEventListener("click", () => openLightbox(galleryIndex + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  window.addEventListener("keydown", (event) => {
    if (!lightbox.open) return;
    if (event.key === "ArrowRight") openLightbox(galleryIndex + 1);
    if (event.key === "ArrowLeft") openLightbox(galleryIndex - 1);
    if (event.key === "Escape") lightbox.close();
  });

  document.querySelectorAll(".social-btn[href='#']").forEach((link) => {
    link.addEventListener("click", (event) => event.preventDefault());
  });

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[+\d][\d\s()-]{7,16}$/;

  const bindEnquiryForm = (form) => {
    if (!form) return;
    const status = form.querySelector("[data-form-status]");

    const setError = (name, message) => {
      const node = form.querySelector(`[data-error-for="${name}"]`);
      if (node) node.textContent = message;
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      ["fullName", "institution", "email", "phone", "city", "message"].forEach((name) => setError(name, ""));
      if (status) {
        status.textContent = "";
        status.className = "form-status";
      }

      const data = Object.fromEntries(new FormData(form).entries());
      let valid = true;

      if (!data.fullName.trim()) { setError("fullName", "Please enter your full name."); valid = false; }
      if (!data.institution.trim()) { setError("institution", "Please enter your school or institution name."); valid = false; }
      if (!emailPattern.test(data.email.trim())) { setError("email", "Please enter a valid email address."); valid = false; }
      if (!phonePattern.test(data.phone.trim())) { setError("phone", "Please enter a valid phone number."); valid = false; }
      if (!data.city.trim()) { setError("city", "Please enter your city."); valid = false; }
      if (!data.message.trim() || data.message.trim().length < 10) {
        setError("message", "Please share a short message (at least 10 characters).");
        valid = false;
      }

      if (!valid) {
        if (status) {
          status.textContent = "Please correct the highlighted fields and try again.";
          status.classList.add("is-error");
        }
        return;
      }

      if (status) {
        status.textContent = "Your enquiry looks complete, but it has not been sent. Email or backend integration is not connected yet. Please save this form for later integration.";
        status.classList.add("is-success");
      }
    });
  };

  bindEnquiryForm(document.getElementById("enquiry-form"));
  bindEnquiryForm(document.getElementById("popup-enquiry-form"));

  const enquiryPopup = document.getElementById("enquiry-popup");

  const openEnquiryPopup = (event) => {
    if (event) event.preventDefault();
    if (enquiryPopup && !enquiryPopup.open) enquiryPopup.showModal();
  };

  const closeEnquiryPopup = () => {
    if (enquiryPopup?.open) enquiryPopup.close();
  };

  if (enquiryPopup) {
    document.querySelectorAll("[data-open-enquiry]").forEach((btn) => {
      btn.addEventListener("click", openEnquiryPopup);
    });
    enquiryPopup.querySelectorAll("[data-close-enquiry]").forEach((btn) => {
      btn.addEventListener("click", closeEnquiryPopup);
    });
    enquiryPopup.addEventListener("click", (event) => {
      if (event.target === enquiryPopup) closeEnquiryPopup();
    });

    try {
      sessionStorage.removeItem("ws-enquiry-popup");
    } catch {
      /* storage may be blocked */
    }

    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 400;
    window.setTimeout(() => {
      if (!enquiryPopup.open) enquiryPopup.showModal();
    }, delay);
  }
})();
