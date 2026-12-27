import "@/app/globals.css";
import { code, japanese } from "@/components/fonts";
import { landingMetadata } from "@/components/metadata";

export const metadata = landingMetadata("ja");
export const viewport = { themeColor: "#b5541c" };

export default function JaLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${japanese.variable} ${code.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
