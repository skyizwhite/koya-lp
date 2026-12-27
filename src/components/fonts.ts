import { Schibsted_Grotesk, Spline_Sans_Mono, Zen_Kaku_Gothic_New } from "next/font/google";

export const latin = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-text" });

export const japanese = Zen_Kaku_Gothic_New({
  weight: ["400", "700"],
  subsets: ["latin"],
  preload: false,
  variable: "--font-text",
});

export const code = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-code" });
