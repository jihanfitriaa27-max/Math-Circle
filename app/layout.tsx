import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "MATH | Lingkaran",
  description: "Platform pembelajaran geometri lingkaran yang interaktif",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <PageTransition>
          {children}
        </PageTransition>
        <footer className="w-full mt-auto py-12 px-4 md:px-16 border-t-4 border-[var(--on-background)] bg-[var(--background)]">
          <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div className="flex flex-col gap-4">
              <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[var(--secondary)]">MATH</h2>
              <p className="font-['JetBrains_Mono'] text-sm text-[var(--on-surface-variant)] max-w-xs leading-loose">
                Platform Pembelajaran Lingkaran<br />
                Matematika — Kelas XI
              </p>
            </div>
            <div className="flex flex-wrap gap-12">
              <div className="flex flex-col gap-4">
                <span className="font-['Space_Grotesk'] text-base font-bold uppercase">Navigasi</span>
                <div className="flex flex-col gap-2 font-['JetBrains_Mono'] text-sm">
                  <a className="text-[var(--on-surface-variant)] hover:text-[var(--secondary)] transition-all" href="/">Beranda</a>
                  <a className="text-[var(--on-surface-variant)] hover:text-[var(--secondary)] transition-all" href="/materi">Materi</a>
                  <a className="text-[var(--on-surface-variant)] hover:text-[var(--secondary)] transition-all" href="/latihan-soal">Latihan Soal</a>
                  <a className="text-[var(--on-surface-variant)] hover:text-[var(--secondary)] transition-all" href="/kalkulator">Kalkulator</a>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <span className="font-['Space_Grotesk'] text-base font-bold uppercase">Identitas</span>
                <div className="flex flex-col gap-2 font-['JetBrains_Mono'] text-sm text-[var(--on-surface-variant)]">
                  <span>Jihan Fitria Sardjono</span>
                  <span>XI SIJA 1/21</span>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-[1440px] mx-auto mt-8 pt-6 border-t-2 border-[var(--outline-variant)]">
            <p className="font-['JetBrains_Mono'] text-xs text-[var(--on-surface-variant)]">
              © 2026 MATH — Tugas Project Matematika Lingkaran
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
