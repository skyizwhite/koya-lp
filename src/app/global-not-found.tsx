import "./globals.css";
import type { Metadata } from "next";
import { latin } from "@/components/fonts";

export const metadata: Metadata = { title: "Page not found | koya" };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={latin.variable}>
      <body className="grid min-h-svh place-items-center bg-accent font-sans text-white antialiased">
        <main className="px-6 text-center">
          <h1 className="text-3xl font-bold">There is nothing at this address.</h1>
          <p className="mt-4">
            {/* The 404 has no root layout to navigate within. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="underline underline-offset-4" href="/">
              Go to the koya home page
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
