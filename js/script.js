(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finishIntro = () => {
    document.documentElement.classList.remove("is-loading");
    const loader = document.getElementById("site-loader");
    if (loader) loader.style.display = "none";
    try {
      sessionStorage.removeItem("ws-intro-shown");
    } catch {
      /* storage may be blocked */
    }
    window.dispatchEvent(new Event("ws-intro-complete"));
  };

  const flipTo = (el, target, duration) => {
    if (!el || !target) return;
    const start = el.getBoundingClientRect();
    const dest = target.getBoundingClientRect();
    el.style.position = "fixed";
    el.style.zIndex = "12020";
    el.style.left = `${dest.left}px`;
    el.style.top = `${dest.top}px`;
    el.style.right = "auto";
    el.style.bottom = "auto";
    el.style.margin = "0";
    el.style.width = `${dest.width}px`;
    el.style.height = `${dest.height}px`;
    el.style.transform = "none";
    el.style.transformOrigin = "top left";
    const end = el.getBoundingClientRect();
    const dx = start.left - end.left;
    const dy = start.top - end.top;
    const sx = start.width / Math.max(end.width, 1);
    const sy = start.height / Math.max(end.height, 1);
    el.style.transition = "none";
    el.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    el.offsetHeight;
    el.style.transition = `transform ${duration}ms cubic-bezier(0.77, 0, 0.175, 1)`;
    el.style.transform = "none";
  };

  const runIntro = () => {
    const loader = document.getElementById("site-loader");
    const flying = document.getElementById("loader-logo");
    const robot = document.getElementById("loader-robot");
    const logoFinal = document.querySelector(".logo-link");
    const dollFinal = document.querySelector(".logo-doll");
    const video = document.getElementById("intro-video");
    const videoWrap = document.getElementById("loader-video-wrap");

    if (!loader || !flying || !logoFinal) {
      finishIntro();
      return;
    }

    document.documentElement.classList.add("is-loading");
    loader.style.display = "";

    const revealHeader = () => {
      logoFinal.style.opacity = "1";
      if (dollFinal) dollFinal.style.opacity = "1";
    };

    const flyOut = () => {
      loader.classList.add("is-fly");
      flipTo(flying, logoFinal, 1450);
      if (robot && dollFinal && !loader.classList.contains("is-video")) flipTo(robot, dollFinal, 1450);
      window.setTimeout(() => {
        loader.classList.add("is-exiting");
        revealHeader();
        window.setTimeout(finishIntro, 720);
      }, 1480);
    };

    const setProgress = (value) => {
      const bar = document.getElementById("loader-bar");
      const pct = document.getElementById("loader-pct");
      const arc = document.getElementById("loader-arc");
      if (bar) bar.style.width = `${value}%`;
      if (pct) pct.textContent = `${value}%`;
      if (arc) arc.style.strokeDashoffset = String(628 * (1 - value / 100));
    };

    const cycleStatus = (duration) => {
      const status = document.getElementById("loader-status");
      if (!status) return;
      const lines = [
        "Initializing STEM lab",
        "Loading robotic kits",
        "Calibrating sensors",
        "Ready to learn"
      ];
      let i = 0;
      status.textContent = lines[0];
      const step = Math.max(420, duration / lines.length);
      const timer = window.setInterval(() => {
        i += 1;
        if (i >= lines.length) {
          window.clearInterval(timer);
          status.textContent = lines[lines.length - 1];
          return;
        }
        status.textContent = lines[i];
      }, step);
    };

    const fillMeter = (duration = 2200) => {
      const began = performance.now();
      cycleStatus(duration);
      const tick = (now) => {
        const t = Math.min(1, (now - began) / duration);
        setProgress(Math.round(t * 100));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const startRobotIntro = () => {
      if (videoWrap) videoWrap.hidden = true;
      loader.classList.remove("is-video");
      loader.classList.add("is-drop");

      window.setTimeout(() => {
        loader.classList.add("is-show");
        fillMeter(2200);
      }, 900);

      window.setTimeout(() => {
        loader.classList.add("is-wave");
      }, 2800);

      window.setTimeout(flyOut, 3400);
    };

    const startVideoIntro = () => {
      if (!video || !videoWrap) {
        startRobotIntro();
        return;
      }
      videoWrap.hidden = false;
      loader.classList.add("is-video", "is-show");
      video.muted = true;
      video.currentTime = 0;
      let closed = false;
      const closeVideo = () => {
        if (closed) return;
        closed = true;
        setProgress(100);
        const status = document.getElementById("loader-status");
        if (status) status.textContent = "Ready to learn";
        flyOut();
      };
      const play = video.play();
      if (play && typeof play.catch === "function") {
        play.catch(() => startRobotIntro());
      }
      video.addEventListener("ended", closeVideo, { once: true });
      video.addEventListener("loadedmetadata", () => {
        const ms = Math.min(Math.max((video.duration || 6) * 1000, 1600), 18000);
        fillMeter(ms);
        window.setTimeout(closeVideo, ms + 280);
      }, { once: true });
    };

    if (prefersReduced) {
      loader.classList.add("is-show");
      window.setTimeout(() => {
        revealHeader();
        finishIntro();
      }, 700);
      return;
    }

    fetch("assets/video/intro.mp4?v=2", { method: "HEAD" })
      .then((res) => {
        if (res.ok) startVideoIntro();
        else startRobotIntro();
      })
      .catch(startRobotIntro);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runIntro, { once: true });
  } else {
    runIntro();
  }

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
  const sections = ["home", "solution", "benefits", "competitions", "implement", "gallery", "about", "howto", "contact"]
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
    const staggerRoots = document.querySelectorAll(
      ".philosophy-grid, .gallery-grid, .provide-grid, .about-timeline, .contact-grid, .competition-grid, .benefits-scores, .howto-steps, .contact-people"
    );
    staggerRoots.forEach((root) => {
      [...root.children]
        .filter((el) => el.classList.contains("reveal"))
        .forEach((el, index) => {
          el.style.setProperty("--reveal-delay", `${index * 0.12}s`);
        });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -48px 0px" }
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
      video.play();
    });
    video.addEventListener("play", () => syncVideoOverlay(video));
    video.addEventListener("pause", () => syncVideoOverlay(video));
    video.addEventListener("ended", () => {
      video.currentTime = 0;
      syncVideoOverlay(video);
    });
  });

  document.getElementById("watch-video-btn").addEventListener("click", () => {
    videoModal.showModal();
    const play = heroVideo.play();
    if (play && typeof play.catch === "function") play.catch(() => syncVideoOverlay(heroVideo));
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

    window.setTimeout(() => {
      if (enquiryPopup.open) return;
      try {
        if (sessionStorage.getItem("ws-enquiry-auto")) return;
      } catch {
        /* storage may be blocked */
      }
      enquiryPopup.showModal();
      try {
        sessionStorage.setItem("ws-enquiry-auto", "1");
      } catch {
        /* storage may be blocked */
      }
    }, 3 * 60 * 1000);

    enquiryPopup.addEventListener("close", () => {
      try {
        sessionStorage.setItem("ws-enquiry-auto", "1");
      } catch {
        /* storage may be blocked */
      }
    });
  }

})();
