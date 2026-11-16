(() => {
  const root = document.getElementById("ws-chat");
  const panel = document.getElementById("ws-chat-panel");
  const launch = document.getElementById("ws-chat-launch");
  const log = document.getElementById("ws-chat-log");
  const actions = document.getElementById("ws-chat-actions");
  const form = document.getElementById("ws-chat-form");
  const formError = document.getElementById("ws-chat-form-error");
  if (!root || !panel || !log || !actions) return;

  const CONTACT = {
    tel: "+918041602211",
    whatsapp: "918041602211",
    message: "Hello WONDER STEM Team, I would like to know more about your robotics and STEM programmes."
  };

  const whatsappUrl = () =>
    `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(CONTACT.message)}`;

  const nodes = {
    home: {
      text: "Hello! Welcome to WONDER STEM by LSCL Robotics.\n\nI'm Wonder AI, your virtual assistant. I can help you explore our robotics programmes, STEM learning solutions, school partnerships and more.\n\nHow can I help you today?",
      buttons: [
        { id: "about", label: "About WONDER STEM" },
        { id: "programmes", label: "Our Robotics Programmes" },
        { id: "stem", label: "STEM Education" },
        { id: "ai", label: "AI & Coding" },
        { id: "kits", label: "Robotics Kits" },
        { id: "partnership", label: "School Partnership" },
        { id: "contact", label: "Contact Us", variant: "accent" }
      ]
    },
    about: {
      text: "WONDER STEM is an educational robotics and STEM learning initiative by LSCL ROBOTICS PVT. LTD., focused on helping students explore technology through practical and activity-based learning.",
      buttons: [
        { id: "what_is_robotics", label: "What is Robotics?" },
        { id: "what_is_stem", label: "What is STEM Education?" },
        { id: "what_students_learn", label: "What do students learn?" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    what_is_robotics: {
      text: "Robotics brings together building, electronics and programming so that a machine can sense, decide and act. In class, students assemble models, add sensors and motors, then configure behaviours — learning by making something that moves and responds.",
      buttons: [
        { id: "what_students_learn", label: "What do students learn?" },
        { id: "kits", label: "Robotics Kits" },
        { id: "about", label: "Back to About" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    what_is_stem: {
      text: "STEM stands for Science, Technology, Engineering and Mathematics. It encourages students to learn through creativity, experimentation, problem-solving and practical activities.",
      buttons: [
        { id: "stem_benefits", label: "Benefits of STEM" },
        { id: "stem", label: "STEM Education" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    what_students_learn: {
      text: "Students learn by building. They assemble models, integrate sensors and motors, then program behaviours. The project path is: state the problem, generate ideas, choose a solution, design, build, evaluate and present.\n\nThis approach is grounded in constructionism — when students construct something tangible, science and mathematics become working tools.",
      buttons: [
        { id: "programmes", label: "Our Robotics Programmes" },
        { id: "kits", label: "Robotics Kits" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    programmes: {
      text: "Explore robotics learning programmes designed to introduce students to robotics, electronics, programming and practical project development.",
      buttons: [
        { id: "junior", label: "Junior Robotics" },
        { id: "advanced", label: "Advanced Robotics" },
        { id: "projects", label: "Robotics Projects" },
        { id: "programme_schools", label: "Programme for Schools" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    junior: {
      text: "Junior Robotics introduces learners to building, simple electronics and first programming steps through guided, activity-based projects. Students start with practical making rather than theory alone.",
      buttons: [
        { id: "advanced", label: "Advanced Robotics" },
        { id: "kits_beginners", label: "Robotics for Beginners" },
        { id: "programmes", label: "Our Robotics Programmes" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    advanced: {
      text: "Advanced Robotics builds on core skills with richer use of sensors, motors and programming. Students work on more open-ended challenges — designing, testing and refining how a robot behaves.",
      buttons: [
        { id: "projects", label: "Robotics Projects" },
        { id: "programme_schools", label: "Programme for Schools" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    projects: {
      text: "Robotics projects ask students to take a problem from idea to a working model: plan, build, program, evaluate and present. The emphasis is on investigation and iteration, not a single fixed answer.",
      buttons: [
        { id: "what_students_learn", label: "What do students learn?" },
        { id: "programmes", label: "Our Robotics Programmes" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    programme_schools: {
      text: "Wonder STEM is offered as an on-campus programme. LSCL provides robotic kits, trained teachers and the curriculum. The school provides a timetable period, a suitable room, and computers or a projector.\n\nFor partnership details, contact the team — we do not list fees or schedules here.",
      buttons: [
        { id: "partnership", label: "School Partnership" },
        { id: "contact", label: "Contact Us", variant: "accent" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    stem: {
      text: "STEM stands for Science, Technology, Engineering and Mathematics. It encourages students to learn through creativity, experimentation, problem-solving and practical activities.",
      buttons: [
        { id: "stem_benefits", label: "Benefits of STEM" },
        { id: "stem_activities", label: "STEM Activities" },
        { id: "stem_schools", label: "STEM for Schools" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    stem_benefits: {
      text: "STEM learning helps students practise curiosity, collaboration, design thinking and confident use of tools. Working on real tasks — building, testing, explaining — makes science and mathematics easier to apply.",
      buttons: [
        { id: "stem_activities", label: "STEM Activities" },
        { id: "stem_schools", label: "STEM for Schools" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    stem_activities: {
      text: "Typical STEM activities include hands-on building, using sensors and motors, writing simple programs, testing ideas and presenting results. Students learn by doing, then reflecting on what worked.",
      buttons: [
        { id: "kits", label: "Robotics Kits" },
        { id: "stem", label: "STEM Education" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    stem_schools: {
      text: "Schools can bring STEM into the year as a structured, activity-based programme alongside the existing curriculum. Wonder STEM is designed to run on campus with kits, trainers and a year-long teaching path.\n\nTo discuss fit for your school, use Contact Us.",
      buttons: [
        { id: "partnership", label: "School Partnership" },
        { id: "contact", label: "Contact Us", variant: "accent" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    ai: {
      text: "Students can explore the fundamentals of coding, logical thinking, programming and artificial intelligence through practical learning activities.",
      buttons: [
        { id: "what_is_coding", label: "What is Coding?" },
        { id: "what_is_ai", label: "What is Artificial Intelligence?" },
        { id: "how_ai_helps", label: "How does AI help students?" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    what_is_coding: {
      text: "Coding is giving a machine clear instructions. Students learn to break a task into steps, sequence actions and debug when the result is not what they expected — skills they also use when programming a robot.",
      buttons: [
        { id: "what_is_ai", label: "What is Artificial Intelligence?" },
        { id: "ai", label: "AI & Coding" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    what_is_ai: {
      text: "Artificial intelligence is a way for software to find patterns and support decisions. In a school setting it is introduced as an idea — how machines can learn from examples — alongside coding and robotics, not as a replacement for teachers.",
      buttons: [
        { id: "how_ai_helps", label: "How does AI help students?" },
        { id: "ai", label: "AI & Coding" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    how_ai_helps: {
      text: "Exploring AI and coding helps students practise logic, ask better questions and understand the technology they already meet every day. It sits alongside robotics so that ‘smart’ behaviour is something they can build and explain, not only consume.",
      buttons: [
        { id: "what_is_coding", label: "What is Coding?" },
        { id: "programmes", label: "Our Robotics Programmes" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    kits: {
      text: "Robotics kits help students understand how electronics, sensors, motors and programming work together to create interactive projects.",
      buttons: [
        { id: "kit_included", label: "What is included in a robotics kit?" },
        { id: "what_students_build", label: "What can students build?" },
        { id: "kits_beginners", label: "Robotics for Beginners" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    kit_included: {
      text: "A robotics kit is a set of parts for building and programming — typically structural pieces, motors, sensors and a way to connect to a computer. Exact contents vary by programme, so we do not list a catalogue or prices here. The team can describe what is used in class.",
      buttons: [
        { id: "what_students_build", label: "What can students build?" },
        { id: "contact", label: "Contact Us", variant: "accent" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    what_students_build: {
      text: "Students build interactive models that can sense and move — then they program how those models respond. Projects grow with the learner, from first assemblies to more complete robots they can present.",
      buttons: [
        { id: "projects", label: "Robotics Projects" },
        { id: "kits", label: "Robotics Kits" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    kits_beginners: {
      text: "Beginners start with guided building and simple programs so that each part — a motor, a sensor, a block of code — has a clear job. No prior robotics experience is assumed. For how this is taught in your school, contact the team.",
      buttons: [
        { id: "junior", label: "Junior Robotics" },
        { id: "kits", label: "Robotics Kits" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    partnership: {
      text: "WONDER STEM works with schools to explore robotics and STEM learning opportunities for students.",
      buttons: [
        { id: "how_collaborate", label: "How can our school collaborate?" },
        { id: "lab_setup", label: "Robotics Lab Setup" },
        { id: "request_demo", label: "Request a School Demo" },
        { id: "contact", label: "Contact Us", variant: "accent" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    how_collaborate: {
      text: "Schools typically provide a period in the timetable, a room, and computers or a projector. LSCL provides kits, trained teachers and the curriculum for the academic year. Enrolment is arranged with the school. Use Contact Us to start a conversation.",
      buttons: [
        { id: "lab_setup", label: "Robotics Lab Setup" },
        { id: "contact", label: "Contact Us", variant: "accent" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    lab_setup: {
      text: "A robotics lab on campus is a dedicated space where students build and program with the kits used in the programme. Layout and equipment are discussed with each school. For a suitable setup, contact the team rather than relying on a generic list.",
      buttons: [
        { id: "request_demo", label: "Request a School Demo" },
        { id: "contact", label: "Contact Us", variant: "accent" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    request_demo: {
      text: "Interested in introducing robotics and STEM learning at your school? Contact our team to discuss a suitable demonstration.",
      buttons: [
        { id: "contact", label: "Contact Us", variant: "accent" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    },
    contact: {
      text: "Great! Our team would be happy to help you. Please choose how you would like to connect with us.",
      buttons: [
        { action: "whatsapp", label: "WhatsApp Us", variant: "whatsapp" },
        { action: "call", label: "Call Now", variant: "call" },
        { action: "enquire", label: "Enquire Now", variant: "enquire" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ]
    }
  };

  const navRow = (currentId) => {
    const row = [];
    if (history.length > 1) row.push({ action: "back", label: "Back", variant: "nav" });
    if (currentId !== "home") row.push({ id: "home", label: "Main Menu", variant: "nav" });
    if (currentId !== "contact") row.push({ id: "contact", label: "Contact Us", variant: "accent" });
    return row;
  };

  let history = ["home"];
  let busy = false;
  let lastRender = "";

  const scrollLog = () => {
    log.scrollTo({ top: log.scrollHeight, behavior: "smooth" });
  };

  const addMessage = (text, who) => {
    const bubble = document.createElement("div");
    bubble.className = `ws-chat-msg is-${who}`;
    String(text)
      .split("\n\n")
      .forEach((para) => {
        const p = document.createElement("p");
        p.textContent = para;
        bubble.appendChild(p);
      });
    log.appendChild(bubble);
    scrollLog();
    return bubble;
  };

  const showTyping = () => {
    const el = document.createElement("div");
    el.className = "ws-chat-msg is-bot is-typing";
    el.setAttribute("aria-label", "Wonder AI is typing");
    el.innerHTML = "<span></span><span></span><span></span>";
    log.appendChild(el);
    scrollLog();
    return el;
  };

  const iconFor = (variant) => {
    if (variant === "whatsapp") {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2c-5.46 0-9.91 4.44-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.44 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.18c-.24.68-1.4 1.26-1.94 1.34-.5.07-1.12.1-1.81-.11-.42-.13-.95-.31-1.64-.6-2.89-1.25-4.77-4.16-4.92-4.35-.14-.19-1.18-1.57-1.18-3 0-1.42.74-2.12 1.01-2.41.24-.26.64-.38.86-.38h.62c.2 0 .46-.04.7.54.26.63.87 2.17.95 2.33.07.16.12.35.02.56-.1.22-.15.35-.3.54-.14.18-.3.4-.43.54-.14.14-.29.3-.12.58.16.28.73 1.2 1.56 1.94 1.08.96 1.98 1.26 2.26 1.4.28.14.44.12.61-.07.18-.2.73-.85.93-1.14.2-.28.4-.24.66-.14.26.1 1.66.78 1.95.93.28.14.47.21.54.33.07.12.07.7-.17 1.38z"/></svg>';
    }
    if (variant === "call") {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.5 0 1 .4 1 1V20c0 .6-.5 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.5 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1.1L6.6 10.8z"/></svg>';
    }
    if (variant === "enquire") {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 4h14a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 5v2h8V9H8zm0 4v2h5v-2H8z"/></svg>';
    }
    return "";
  };

  const hideForm = () => {
    if (!form) return;
    form.hidden = true;
    form.reset();
    if (formError) {
      formError.hidden = true;
      formError.textContent = "";
    }
  };

  const showForm = () => {
    if (!form) return;
    form.hidden = false;
    form.querySelector("input, select, textarea")?.focus();
    scrollLog();
    form.scrollIntoView({ block: "nearest" });
  };

  const renderButtons = (items, currentId) => {
    const seen = new Set();
    const merged = [...items, ...navRow(currentId)].filter((item) => {
      const key = `${item.action || ""}:${item.id || ""}:${item.label}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    const signature = merged.map((item) => item.label).join("|");
    if (signature === lastRender && actions.childElementCount) return;
    lastRender = signature;
    actions.innerHTML = "";

    const connect = merged.filter((item) => ["whatsapp", "call", "enquire"].includes(item.variant));
    const rest = merged.filter((item) => !["whatsapp", "call", "enquire"].includes(item.variant));

    if (connect.length) {
      const wrap = document.createElement("div");
      wrap.className = "ws-chat-connect";
      connect.forEach((item) => wrap.appendChild(makeButton(item, true)));
      actions.appendChild(wrap);
    }
    rest.forEach((item) => actions.appendChild(makeButton(item, false)));
  };

  const makeButton = (item, large) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const variant = item.variant || "default";
    btn.className = large
      ? `ws-chat-connect-btn is-${variant}`
      : `ws-chat-btn is-${variant}`;
    const icon = iconFor(variant);
    btn.innerHTML = `${icon}<span></span>`;
    btn.querySelector("span").textContent = item.label;
    btn.addEventListener("click", () => handleChoice(item));
    return btn;
  };

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const speak = (nodeId) => {
    const node = nodes[nodeId] || nodes.home;
    const typing = prefersReduced ? null : showTyping();
    const delay = prefersReduced ? 0 : 520 + Math.min(node.text.length, 180);
    window.setTimeout(() => {
      typing?.remove();
      addMessage(node.text, "bot");
      renderButtons(node.buttons, nodeId);
      if (nodeId === "contact") hideForm();
      busy = false;
    }, delay);
  };

  const goTo = (nodeId, { userLabel, skipHistory } = {}) => {
    if (busy) return;
    const node = nodes[nodeId];
    if (!node) return;
    if (userLabel) addMessage(userLabel, "user");
    busy = true;
    hideForm();
    if (!skipHistory) {
      if (history[history.length - 1] !== nodeId) history.push(nodeId);
    }
    speak(nodeId);
  };

  const handleChoice = (item) => {
    if (item.action === "back") {
      if (history.length > 1) history.pop();
      const prev = history[history.length - 1] || "home";
      goTo(prev, { skipHistory: true });
      return;
    }
    if (item.action === "whatsapp") {
      addMessage(item.label, "user");
      addMessage("Opening WhatsApp with a message to the WONDER STEM team. If it does not open, use Call Now or Enquire Now.", "bot");
      window.open(whatsappUrl(), "_blank", "noopener");
      renderButtons(nodes.contact.buttons, "contact");
      return;
    }
    if (item.action === "call") {
      addMessage(item.label, "user");
      addMessage("Opening the phone dialler for LSCL Robotics. You can also use WhatsApp or Enquire Now.", "bot");
      window.location.href = `tel:${CONTACT.tel}`;
      renderButtons(nodes.contact.buttons, "contact");
      return;
    }
    if (item.action === "enquire") {
      addMessage(item.label, "user");
      addMessage("Fill in this enquiry form inside the chat. Nothing is sent or stored from this page — after you review it, please use WhatsApp or Call to share your details with the team.", "bot");
      showForm();
      renderButtons(
        [
          { action: "whatsapp", label: "WhatsApp Us", variant: "whatsapp" },
          { action: "call", label: "Call Now", variant: "call" },
          { id: "home", label: "Main Menu", variant: "nav" }
        ],
        "contact"
      );
      return;
    }
    if (item.id) goTo(item.id, { userLabel: item.label });
  };

  const startChat = () => {
    log.innerHTML = "";
    history = ["home"];
    lastRender = "";
    busy = true;
    hideForm();
    speak("home");
  };

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const required = ["fullName", "organisation", "mobile", "email", "city", "interest", "message"];
    const missing = required.some((name) => !String(data.get(name) || "").trim());
    const email = String(data.get("email") || "");
    const mobile = String(data.get("mobile") || "");
    let error = "";
    if (missing) error = "Please complete every field before continuing.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) error = "Please enter a valid email address.";
    else if (!/^[+\d][\d\s()-]{7,16}$/.test(mobile)) error = "Please enter a valid mobile number.";
    if (error) {
      if (formError) {
        formError.hidden = false;
        formError.textContent = error;
      }
      return;
    }
    hideForm();
    addMessage(
      "Thank you for your interest in WONDER STEM! Your enquiry form is ready. Please contact our team through WhatsApp or Call to submit your details.",
      "bot"
    );
    renderButtons(
      [
        { action: "whatsapp", label: "WhatsApp Us", variant: "whatsapp" },
        { action: "call", label: "Call Now", variant: "call" },
        { id: "home", label: "Main Menu", variant: "nav" }
      ],
      "contact"
    );
  });

  root.querySelector("[data-chat-clear]")?.addEventListener("click", () => {
    if (busy) return;
    startChat();
  });

  let closeTimer = 0;

  const setOpen = (open) => {
    window.clearTimeout(closeTimer);
    launch?.setAttribute("aria-expanded", String(open));
    launch?.setAttribute("aria-label", open ? "Close WONDER AI" : "Open WONDER AI");

    if (open) {
      panel.hidden = false;
      panel.setAttribute("aria-hidden", "false");
      root.classList.remove("is-closing");
      window.requestAnimationFrame(() => root.classList.add("is-open"));
      if (!log.childElementCount) startChat();
      return;
    }

    root.classList.remove("is-open");
    root.classList.add("is-closing");
    panel.setAttribute("aria-hidden", "true");
    closeTimer = window.setTimeout(() => {
      panel.hidden = true;
      root.classList.remove("is-closing");
    }, prefersReduced ? 0 : 420);
  };

  launch?.addEventListener("click", () => setOpen(!!panel.hidden));
  root.querySelector("[data-chat-close]")?.addEventListener("click", () => setOpen(false));
})();
