"use client";

import { CSSProperties, useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { toolGroups } from "@/lib/content";

/** Sơ đồ 1Assistant: agent ở giữa, các nhóm công cụ quay quanh, dừng khi rê chuột. */
export default function ToolSystem() {
  const { dict } = useLanguage();
  const copy = dict.experience.tools;
  const systemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const system = systemRef.current;
    if (!system) return;
    const orbitPath = system.querySelector("ellipse")!;
    const satellites = [...system.querySelectorAll<HTMLElement>(".sat")];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0.5;
    let hold = false;
    let frame = 0;

    const orbit = (dt: number) => {
      if (!hold) angle += dt * 0.00009;
      const w = system.clientWidth;
      const narrow = w < 520;
      const a = narrow ? w / 2 - 62 : Math.min(w / 2 - 90, 330);
      const b = narrow ? 150 : 125;
      const cx = w / 2;
      const cy = system.clientHeight / 2 - 8;
      orbitPath.setAttribute("cx", String(cx));
      orbitPath.setAttribute("cy", String(cy + 8));
      orbitPath.setAttribute("rx", String(a));
      orbitPath.setAttribute("ry", String(b));
      satellites.forEach((satellite, i) => {
        const t = angle + (i * Math.PI * 2) / satellites.length;
        const c = Math.cos(t);
        const n = Math.sin(t);
        const style = satellite.style;
        style.transform = `translate(${cx + a * c}px,${cy + 8 + b * n}px) scale(${0.97 + 0.05 * n})`;
        style.zIndex = n > 0 ? "60" : "40";
        style.opacity = String(0.86 + 0.14 * n);
        style.setProperty("--lx", `${50 - 38 * c}%`);
        style.setProperty("--ly", `${50 - 38 * n}%`);
      });
    };

    const enter = () => (hold = true);
    const leave = () => (hold = false);
    system.addEventListener("mouseenter", enter);
    system.addEventListener("mouseleave", leave);
    const observer = new ResizeObserver(() => orbit(0));
    observer.observe(system);
    orbit(0);

    if (!calm) {
      let previous = performance.now();
      const loop = (now: number) => {
        const dt = Math.max(0, Math.min(now - previous, 60));
        previous = now;
        const r = system.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) orbit(dt);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      system.removeEventListener("mouseenter", enter);
      system.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <div className="sys" ref={systemRef} role="img" aria-label={copy.label}>
        <svg aria-hidden="true">
          <ellipse />
        </svg>
        <div className="core">
          ReAct
          <br />
          agent
        </div>
        {toolGroups.map((group) => (
          <div key={group.id} className="sat" style={{ "--c": group.color } as CSSProperties}>
            <i />
            <span>
              {group.name}
              <small>{copy.notes[group.id]}</small>
            </span>
          </div>
        ))}
      </div>
      <p className="cap">{copy.caption}</p>
    </>
  );
}
