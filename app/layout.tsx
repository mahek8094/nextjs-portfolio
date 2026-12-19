import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mahek Shaikh | Full Stack AI Developer",
  description: "Portfolio and featured projects built with Next.js App Router.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 antialiased">
        <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-semibold tracking-tight text-white">
              Mahek.dev
            </Link>
            <div className="flex items-center gap-6 text-sm text-slate-300">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/projects" className="hover:text-white transition-colors">
                Projects
              </Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
          {children}
        </main>

        <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
          Built with Next.js App Router • Mahek Shaikh
        </footer>
      </body>
    </html>
  );
}