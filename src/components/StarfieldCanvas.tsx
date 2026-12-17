import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  r: number;
  p: number;
  ts: number;
  vx: number;
  vy: number;
  n: boolean;
  g: boolean;
  c: string;
  px: number;
  py: number;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  l: number;
}

const NEBULAE = [
  { x: 0.2, y: 0.25, r: 0.55, c: "59,130,255", a: 0.14, s: 0.00012, p: 0, z: 1 },
  { x: 0.8, y: 0.7, r: 0.5, c: "139,92,246", a: 0.12, s: 0.0001, p: 2, z: 0.7 },
  { x: 0.5, y: 0.55, r: 0.45, c: "53,224,255", a: 0.07, s: 0.00016, p: 4, z: 0.5 },
  { x: 0.1, y: 0.85, r: 0.4, c: "59,130,255", a: 0.1, s: 0.00014, p: 1, z: 0.8 },
  { x: 0.9, y: 0.1, r: 0.4, c: "139,92,246", a: 0.09, s: 0.00008, p: 3, z: 0.6 },
] as const;

const STAR_COLORS = ["#dbe6f7", "#dbe6f7", "#bcd4ff", "#ffe9c9"] as const;

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const cx = cv.getContext("2d");
    if (!cx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rnd = Math.random;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    const shoot: Meteor[] = [];
    let mx = -999;
    let my = -999;
    let raf = 0;
    let sy = window.scrollY;
    let svel = 0;
    let lastY = window.scrollY;
    let tl = 0;
    let sh = 3;
    let ga = 0;

    const nc = document.createElement("canvas");
    const nx = nc.getContext("2d");
    const gc = document.createElement("canvas");
    const gx = gc.getContext("2d");

    if (gx) {
      const size = 512;
      gc.width = size;
      gc.height = size;
      gx.translate(size / 2, size / 2);
      const grad = gx.createRadialGradient(0, 0, 0, 0, 0, size / 2);
      grad.addColorStop(0, "rgba(255,240,220,.6)");
      grad.addColorStop(0.12, "rgba(140,180,255,.24)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      gx.fillStyle = grad;
      gx.fillRect(-size / 2, -size / 2, size, size);

      for (let i = 0; i < 3400; i++) {
        const r = Math.pow(rnd(), 0.7) * size * 0.46;
        const a = r * 0.022 + (i % 2) * Math.PI + (rnd() - 0.5) * (0.5 + (r / size) * 1.2);
        gx.fillStyle = `hsla(${210 + rnd() * 50},80%,${70 + rnd() * 25}%,${0.15 + rnd() * 0.5})`;
        gx.beginPath();
        gx.arc(Math.cos(a) * r, Math.sin(a) * r, 0.5 + rnd() * 0.9, 0, Math.PI * 2);
        gx.fill();
      }
    }

    const resize = () => {
      const rebuild = window.innerWidth !== width || stars.length === 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      cv.width = width * dpr;
      cv.height = height * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nc.width = Math.max(1, (width / 4) | 0);
      nc.height = Math.max(1, (height / 4) | 0);
      if (nx) nx.setTransform(0.25, 0, 0, 0.25, 0, 0);

      if (rebuild) {
        const count = Math.min(360, ((width * height) / 5200) | 0);
        stars = Array.from({ length: count }, () => {
          const z = rnd() * 0.8 + 0.2;
          const n = rnd() < 0.1;
          const colorPick = STAR_COLORS[(rnd() * STAR_COLORS.length) | 0] ?? "#dbe6f7";
          return {
            x: rnd() * width,
            y: rnd() * height,
            z,
            r: rnd() * 1.1 + 0.25,
            p: rnd() * 6.3,
            ts: 0.0008 + rnd() * 0.0022,
            vx: 3 + 7 * z,
            vy: 5 + 14 * z,
            n,
            g: z > 0.85 && rnd() < 0.5,
            c: n ? "#35e0ff" : colorPick,
            px: 0,
            py: 0,
          };
        });
      }
      if (still) frame(0);
    };

    const frame = (now: number) => {
      if (document.hidden) {
        raf = 0;
        tl = 0;
        return;
      }
      const dt = tl && !still ? Math.min(0.05, (now - tl) / 1000) : 0;
      tl = now;
      const dy = sy - lastY;
      lastY = sy;
      svel += (dy - svel) * 0.12;
      const px = mx > -900 ? width / 2 - mx : 0;
      const py = my > -900 ? height / 2 - my : 0;

      if (nx) {
        nx.clearRect(0, 0, width, height);
        nx.globalCompositeOperation = "lighter";
        for (const n of NEBULAE) {
          const x = n.x * width + Math.sin(now * n.s + n.p) * width * 0.08 + px * 0.012 * n.z;
          const y = n.y * height + Math.cos(now * n.s * 0.8 + n.p) * height * 0.07 - sy * 0.04 * n.z;
          const r = n.r * Math.max(width, height);
          const g = nx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, `rgba(${n.c},${n.a})`);
          g.addColorStop(1, `rgba(${n.c},0)`);
          nx.fillStyle = g;
          nx.fillRect(x - r, y - r, 2 * r, 2 * r);
        }
      }

      cx.clearRect(0, 0, width, height);
      cx.globalAlpha = 1;
      cx.imageSmoothingEnabled = true;
      cx.drawImage(nc, 0, 0, width, height);

      ga += dt * 0.02;
      const gs = Math.min(width, 1000) * 0.85;
      cx.save();
      cx.globalCompositeOperation = "lighter";
      cx.globalAlpha = 0.55;
      cx.translate(width * 0.8 + px * 0.015, height * 0.26 - sy * 0.05);
      cx.scale(1, 0.5);
      cx.rotate(ga);
      cx.drawImage(gc, -gs / 2, -gs / 2, gs, gs);
      cx.restore();

      for (const s of stars) {
        if (dt) {
          s.y -= s.vy * dt;
          s.x += s.vx * dt;
          if (s.x > width + 5) s.x = -5;
          if (s.y < -5) s.y = height + 5;
        }
        const x = s.x + px * 0.03 * s.z;
        const y = (((s.y - sy * 0.18 * s.z - py * 0.02 * s.z) % height) + height) % height;
        const rr = s.r * (0.5 + s.z);
        const alpha = (0.3 + 0.55 * s.z) * (0.6 + 0.4 * Math.sin(now * s.ts + s.p));
        s.px = x;
        s.py = y;

        cx.globalAlpha = alpha;
        cx.fillStyle = s.c;
        const streak = Math.min(40, Math.abs(svel) * s.z * 1.3);
        if (streak > 2) {
          cx.strokeStyle = s.c;
          cx.lineWidth = rr;
          cx.beginPath();
          cx.moveTo(x, y);
          cx.lineTo(x, y + (svel > 0 ? streak : -streak));
          cx.stroke();
        }
        cx.beginPath();
        cx.arc(x, y, rr, 0, Math.PI * 2);
        cx.fill();
        if (s.g) {
          cx.globalAlpha = alpha * 0.18;
          cx.beginPath();
          cx.arc(x, y, rr * 3.2, 0, Math.PI * 2);
          cx.fill();
        }
      }
      cx.globalAlpha = 1;

      if (dt) {
        sh -= dt;
        if (sh <= 0) {
          sh = 4 + rnd() * 6;
          shoot.push({
            x: rnd() * width * 0.8,
            y: rnd() * height * 0.4,
            vx: 700 + rnd() * 300,
            vy: 300 + rnd() * 200,
            l: 0,
          });
        }
        for (let i = shoot.length - 1; i >= 0; i--) {
          const m = shoot[i];
          if (!m) continue;
          m.l += dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          const k = 1 - m.l / 0.9;
          if (k <= 0) {
            shoot.splice(i, 1);
            continue;
          }
          const tx = m.x - m.vx * 0.12;
          const ty = m.y - m.vy * 0.12;
          const g = cx.createLinearGradient(m.x, m.y, tx, ty);
          g.addColorStop(0, `rgba(220,240,255,${k})`);
          g.addColorStop(1, "rgba(53,224,255,0)");
          cx.strokeStyle = g;
          cx.lineWidth = 1.6;
          cx.beginPath();
          cx.moveTo(m.x, m.y);
          cx.lineTo(tx, ty);
          cx.stroke();
        }
      }

      const near = stars.filter((s) => s.n && Math.hypot(s.px - mx, s.py - my) < 190);
      for (let i = 0; i < near.length; i++) {
        const a = near[i];
        if (!a) continue;
        for (let j = i + 1; j < near.length; j++) {
          const b = near[j];
          if (!b) continue;
          if (Math.hypot(a.px - b.px, a.py - b.py) < 190) {
            cx.strokeStyle = "#35e0ff55";
            cx.lineWidth = 1;
            cx.beginPath();
            cx.moveTo(a.px, a.py);
            cx.lineTo(b.px, b.py);
            cx.stroke();
          }
        }
      }

      if (!still) raf = requestAnimationFrame(frame);
      else raf = 0;
    };

    const kick = () => {
      if (!raf && !still && !document.hidden) {
        tl = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onScroll = () => {
      sy = window.scrollY;
    };
    const onVisibility = () => {
      if (!document.hidden && !still) kick();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    if (still) frame(0);
    else kick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} id="sky" aria-hidden="true" />;
}
