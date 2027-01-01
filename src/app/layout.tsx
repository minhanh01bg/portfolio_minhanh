import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import Starfield from "@/components/Starfield";
import { LanguageProvider } from "@/contexts/LanguageContext";

/** Subset dùng ở màn đầu, tải trước để chữ tiếng Việt không nhảy font. */
const preloadFonts = [
  "Archivo-500-700-latin",
  "Archivo-500-700-vietnamese",
  "BeVietnamPro-400-latin",
  "BeVietnamPro-400-vietnamese",
  "BeVietnamPro-500-latin",
  "BeVietnamPro-500-vietnamese",
];

export const metadata: Metadata = {
  title: "Minh Anh | AI Engineer Portfolio",
  description:
    "AI Engineer building LLM apps, automations, and data products.",
  openGraph: {
    title: "Minh Anh | AI Engineer Portfolio",
    description:
      "AI Engineer building LLM apps, automations, and data products.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Minh Anh | AI Engineer Portfolio",
    description:
      "AI Engineer building LLM apps, automations, and data products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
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
