"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { profile } from "@/lib/content";

/** Màn đầu: tên, giới thiệu, chân dung có vành quỹ đạo và Trái Đất trôi theo cuộn. */
export default function Hero() {
  const { dict } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ringRef.current?.pauseAnimations();
      return;
    }
    const onScroll = () =>
      hero.style.setProperty("--ey", `${Math.min(window.scrollY * 0.16, 140)}px`);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="hero" ref={heroRef}>
      <Image
        className="earth"
        src="/space/earth.webp"
        alt=""
        width={2400}
        height={900}
        loading="eager"
        fetchPriority="high"
        unoptimized
      />
      <div className="w">
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{dict.hero.role}</p>
          <p className="lead">{dict.hero.lead}</p>
          <div className="links">
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>
        <div className="me">
          <Image
            src="/space/me.webp"
            alt={dict.hero.portraitAlt}
            width={560}
            height={560}
            loading="eager"
            unoptimized
          />
          <svg className="ring" ref={ringRef} viewBox="0 0 302 302" aria-hidden="true">
            <circle cx="151" cy="151" r="150" stroke="rgba(156,196,255,.35)" />
            <g>
              <circle cx="151" cy="1" r="5" style={{ fill: "#ffc785" }} />
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="40 151 151"
                to="400 151 151"
                dur="40s"
                repeatCount="indefinite"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
