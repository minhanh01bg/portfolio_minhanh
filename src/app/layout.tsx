import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import Starfield from "@/components/Starfield";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { profile } from "@/lib/content";
import { vi } from "@/locales/vi";

/** Subset dùng ở màn đầu, tải trước để chữ tiếng Việt không nhảy font. */
const preloadFonts = [
  "Archivo-500-700-latin",
  "Archivo-500-700-vietnamese",
  "BeVietnamPro-400-latin",
  "BeVietnamPro-400-vietnamese",
  "BeVietnamPro-500-latin",
  "BeVietnamPro-500-vietnamese",
];

const title = `${profile.name}, AI Engineer`;
const description = vi.hero.lead;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "vi_VN", alternateLocale: "en_US" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="dark">
      <body className="antialiased">
        {preloadFonts.map((name) => (
          <link
            key={name}
            rel="preload"
            href={`/fonts/${name}.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
        <Starfield />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
