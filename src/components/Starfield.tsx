"use client";

import { useEffect, useRef } from "react";

const TINTS = ["#ffffff", "#cfe0ff", "#a9c8ff", "#ffe2b8", "#ffc58a"];

type Star = { x: number; y: number; c: number; big: boolean; r: number; d: number; z: number; t: number };

/** Ảnh quầng sáng có tia chữ thập cho các sao lớn, vẽ sẵn một lần theo màu. */
function sprite(color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 96;
  const x = canvas.getContext("2d")!;
  let q: CanvasGradient = x.createRadialGradient(48, 48, 0, 48, 48, 46);
  q.addColorStop(0, "#fff");
  q.addColorStop(0.06, color);
  q.addColorStop(0.13, color + "40");
  q.addColorStop(0.36, color + "12");
  q.addColorStop(1, color + "00");
  x.fillStyle = q;
  x.fillRect(0, 0, 96, 96);
  for (const r of [0, 1]) {
    x.save();
    x.translate(48, 48);
    x.rotate((r * Math.PI) / 2);
    q = x.createLinearGradient(-48, 0, 48, 0);
    q.addColorStop(0, color + "00");
    q.addColorStop(0.5, "#fff");
    q.addColorStop(1, color + "00");
    x.fillStyle = q;
    x.beginPath();
    x.moveTo(-48, 0);
    x.lineTo(0, -1.1);
    x.lineTo(48, 0);
    x.lineTo(0, 1.1);
    x.fill();
    x.restore();
  }
  return canvas;
}

/** Gán vị trí, màu, cỡ và chu kỳ mới cho một ngôi sao. */
function place(s: Star) {
  const R = Math.random;
  s.x = R();
  s.y = R();
  s.c = R() < 0.7 ? (R() * 3) | 0 : 3 + ((R() * 2) | 0);
  s.big = R() < 0.17;
  s.r = s.big ? 13 + R() * R() * 30 : 0.5 + R() * 1.05;
  s.d = 2600 + R() * 5200;
  s.z = 0.02 + R() * 0.09;
}

/** Nền trời: ảnh bầu trời (tối dần khi cuộn) và canvas sao nhấp nháy, sao băng. */
export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;

    const R = Math.random;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprites = TINTS.map(sprite);
    const stars: Star[] = [];
    let W = 0;
    let H = 0;
    let shoot: { x: number; y: number; t: number } | null = null;
    let next = 2500;
    let frame = 0;

    const size = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * ratio;
      canvas.height = H * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      const n = Math.min(420, (W * H) / 3600) | 0;
      while (stars.length < n) {
        const s = {} as Star;
        place(s);
        s.t = R() * s.d;
        stars.push(s);
      }
      stars.length = n;
    };

    const draw = (dt: number) => {
      g.clearRect(0, 0, W, H);
      const scrolled = window.scrollY;
      const dim = Math.min(scrolled / H, 1);
      const k = 1 - 0.3 * dim;
      // Sao sau cột chữ được làm mờ để không tranh với nội dung.
      const x0 = W < 960 ? 0 : Math.max(0, W / 2 - 600) + 320;
      const x1 = W < 960 ? W : x0 + 800;

      for (const s of stars) {
        s.t += dt;
        if (s.t > s.d) {
          s.t = 0;
          place(s);
        }
        const alpha = Math.pow(Math.sin((Math.PI * s.t) / s.d), 1.7) * k;
        if (alpha < 0.02) continue;
        const x = s.x * W;
        const fade = x > x0 && x < x1 ? 1 - (s.big ? 0.82 : 0.5) * dim : 1;
        const y = (((s.y * H - scrolled * s.z) % H) + H) % H;
        g.globalAlpha = alpha * fade;
        if (s.big) {
          const q = s.r * (0.75 + 0.25 * alpha);
          g.drawImage(sprites[s.c], x - q, y - q, q * 2, q * 2);
        } else {
          g.fillStyle = TINTS[s.c];
          g.beginPath();
          g.arc(x, y, s.r, 0, 7);
          g.fill();
        }
      }

      if (!calm) {
        next -= dt;
        if (next < 0 && !shoot) {
          shoot = { x: W * (0.25 + R() * 0.7), y: H * R() * 0.3, t: 0 };
          next = 6000 + R() * 8000;
        }
        if (shoot) {
          shoot.t += dt;
          const p = shoot.t / 900;
          if (p > 1) {
            shoot = null;
          } else {
            const x = shoot.x - p * 420;
            const y = shoot.y + p * 190;
            const l = 150 * Math.sin(Math.PI * p);
            const q = g.createLinearGradient(x, y, x + l * 0.91, y - l * 0.41);
            q.addColorStop(0, "#fff");
            q.addColorStop(1, "rgba(160,200,255,0)");
            g.globalAlpha = Math.sin(Math.PI * p) * k;
            g.strokeStyle = q;
            g.lineWidth = 1.6;
            g.beginPath();
            g.moveTo(x, y);
            g.lineTo(x + l * 0.91, y - l * 0.41);
            g.stroke();
          }
        }
      }
      g.globalAlpha = 1;
    };

    const onScroll = () => {
      const dim = Math.min(window.scrollY / window.innerHeight, 1) * 0.6;
      document.documentElement.style.setProperty("--dim", String(dim));
      if (calm) draw(0);
    };
    const onResize = () => {
      size();
      if (calm) draw(0);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    size();
    onScroll();
    draw(0);

    if (!calm) {
      let previous = performance.now();
      const loop = (now: number) => {
        const dt = Math.max(0, Math.min(now - previous, 60));
        previous = now;
        draw(dt);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.documentElement.style.removeProperty("--dim");
    };
  }, []);

  return (
    <>
      <div className="sky" />
      <canvas id="stars" ref={canvasRef} aria-hidden="true" />
    </>
  );
}
