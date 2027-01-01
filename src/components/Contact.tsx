"use client";

import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { phone, profile } from "@/lib/content";

/** Phần cuối trang: liên hệ trên nền Trái Đất, kèm chân trang. */
export default function Contact() {
  const { dict } = useLanguage();

  return (
    <section id="lh" className="end">
      <Image className="earth" alt="" src="/space/earth.webp" width={2400} height={900} unoptimized />
      <div className="w">
        <h2>{dict.contact.title}</h2>
        <a className="mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="links">
          <a href={phone.href}>{phone.label}</a>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
        </div>
      </div>
      <footer>
        <div className="w">© 2027 {profile.name}</div>
      </footer>
    </section>
  );
}
