"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { profile } from "@/lib/content";

const links = [
  { id: "kn", key: "experience" },
  { id: "da", key: "projects" },
  { id: "ky", key: "skills" },
  { id: "hv", key: "education" },
  { id: "lh", key: "contact" },
] as const;

export default function Header() {
  const { lang, toggle, dict } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    // Gọi một lần qua khung hình kế tiếp: trang có thể mở sẵn ở giữa (neo #).
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className={scrolled ? "on" : undefined}>
      <div className="w">
        <b>{profile.name}</b>
        <nav aria-label={dict.header.navLabel}>
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {dict.header.nav[link.key]}
            </a>
          ))}
        </nav>
        <button type="button" onClick={toggle} aria-label={dict.header.switchLabel}>
          {lang === "en" ? "VI" : "EN"}
        </button>
      </div>
    </header>
  );
}
