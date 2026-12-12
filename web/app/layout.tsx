import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import Chrome from "./_ui/Chrome";
import Footer from "./_ui/Footer";
import Navbar from "./_ui/Navbar";
import "./styles/tokens.css";
import "./globals.css";
import "./_ui/auth.css";

// Polices auto-hébergées via Fontsource : le build ne dépend plus de fonts.googleapis.com.
// Une police d'interface (Inter) et une police monospace (JetBrains Mono).
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

// Base des URL absolues des images de partage (opengraph-image.png, twitter-image.png).
export const metadata: Metadata = {
  metadataBase: new URL("https://ezshell.vercel.app"),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/apple-icon.png",
  },
};

// Thème posé avant le premier rendu (préférence enregistrée, sinon prefers-color-scheme) : pas de flash.
const THEME_SCRIPT = `(function(){var d=document.documentElement;d.classList.add("js");try{var t=localStorage.getItem("ezshell-theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}d.dataset.theme=t}catch(e){d.dataset.theme="dark"}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Chrome navbar={<Navbar />} footer={<Footer />}>
          {children}
        </Chrome>
      </body>
    </html>
  );
}
