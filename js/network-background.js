(() => {
  const canvas = document.getElementById("network-bg");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  const LINK_DIST = 130;
  const POINTER_DIST = 170;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  let nodes = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let raf = 0;
  let running = false;
  let primary = [0, 191, 255];
  let accent = [255, 101, 0];
  let light = false;
  const pointer = { x: 0, y: 0, active: false };

  const parseColor = (value) => {
    const v = (value || "").trim();
    if (!v) return null;
    if (v[0] === "#") {
      const hex = v.length === 4
        ? v.slice(1).split("").map((c) => c + c).join("")
        : v.slice(1, 7);
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16)
      ];
    }
    const rgb = v.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
    if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
    return null;
  };

  const readColors = () => {
    const styles = getComputedStyle(document.documentElement);
    primary = parseColor(styles.getPropertyValue("--primary"))
      || parseColor(styles.getPropertyValue("--electric"))
      || [0, 191, 255];
    accent = parseColor(styles.getPropertyValue("--accent"))
      || parseColor(styles.getPropertyValue("--brand"))
      || [255, 101, 0];
    light = document.documentElement.getAttribute("data-theme") === "light";
  };

  const rgba = (rgb, alpha) => `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;

  const spawn = () => {
    const count = Math.min(90, Math.floor((width * height) / 12000) || 24);
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 1.1 + 1.15
    }));
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    readColors();
    spawn();
    if (prefersReduced.matches) draw();
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const { active, x: px, y: py } = pointer;

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist >= LINK_DIST) continue;
        ctx.strokeStyle = rgba(primary, (1 - dist / LINK_DIST) * (light ? 0.55 : 0.42));
        ctx.lineWidth = light ? 1.05 : 0.85;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    for (let i = 0; i < nodes.length; i += 1) {
      const n = nodes[i];
      let near = false;
      let pdist = 0;
      if (active) {
        pdist = Math.hypot(n.x - px, n.y - py);
        near = pdist < POINTER_DIST;
      }
      if (near) {
        ctx.strokeStyle = rgba(accent, (1 - pdist / POINTER_DIST) * (light ? 0.72 : 0.85));
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(px, py);
        ctx.stroke();
      }
      const color = near ? accent : primary;
      ctx.fillStyle = rgba(color, near ? (light ? 0.95 : 0.95) : (light ? 0.82 : 0.72));
      ctx.beginPath();
      ctx.arc(n.x, n.y, near ? n.r * 1.85 : n.r * (light ? 1.35 : 1), 0, Math.PI * 2);
      ctx.fill();
      if (light) {
        ctx.strokeStyle = rgba(color, 0.55);
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    if (active) {
      ctx.fillStyle = rgba(accent, 0.92);
      ctx.beginPath();
      ctx.arc(px, py, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const step = () => {
    if (!running) return;
    for (let i = 0; i < nodes.length; i += 1) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x <= 0 || n.x >= width) {
        n.vx *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
      }
      if (n.y <= 0 || n.y >= height) {
        n.vy *= -1;
        n.y = Math.max(0, Math.min(height, n.y));
      }
    }
    draw();
    raf = requestAnimationFrame(step);
  };

  const start = () => {
    if (prefersReduced.matches || document.hidden || running) {
      if (prefersReduced.matches) draw();
      return;
    }
    running = true;
    raf = requestAnimationFrame(step);
  };

  const stop = () => {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const setPointer = (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  };

  const clearPointer = () => {
    pointer.active = false;
  };

  window.addEventListener("pointermove", setPointer, { passive: true });
  window.addEventListener("pointerdown", setPointer, { passive: true });
  window.addEventListener("pointerleave", clearPointer);
  document.documentElement.addEventListener("pointerleave", clearPointer);
  window.addEventListener("blur", clearPointer);

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  prefersReduced.addEventListener("change", () => {
    stop();
    resize();
    start();
  });

  const themeWatcher = new MutationObserver(() => {
    readColors();
    if (!running) draw();
  });
  themeWatcher.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "class"]
  });

  resize();
  start();
})();
