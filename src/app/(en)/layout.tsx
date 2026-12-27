import "@/app/globals.css";
import { code, latin } from "@/components/fonts";
import { landingMetadata } from "@/components/metadata";

export const metadata = landingMetadata("en");
export const viewport = { themeColor: "#b5541c" };

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${latin.variable} ${code.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
