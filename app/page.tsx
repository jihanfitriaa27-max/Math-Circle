"use client";
import Link from "next/link";
import { useState } from "react";
import FadeIn from "@/components/FadeIn";

const facts = [
  {
    label: "Tahukah Kamu?",
    value: "360° — Bukan Kebetulan",
    desc: "Orang Babilonia kuno memilih 360° untuk satu putaran lingkaran karena 360 habis dibagi oleh 24 angka berbeda, membuatnya sangat praktis untuk astronomi dan kalender.",
  },
  {
    label: "Fakta Unik",
    value: "Lingkaran = Bentuk Paling Efisien",
    desc: "Di antara semua bangun datar dengan keliling yang sama, lingkaran memiliki luas terbesar. Inilah mengapa sel-sel biologis, gelembung sabun, dan tetesan air berbentuk bulat.",
  },
  {
    label: "Sejarah π",
    value: "π Dihitung Sejak 4.000 Tahun Lalu",
    desc: "Orang Mesir Kuno (1650 SM) sudah memperkirakan π ≈ 3,16. Archimedes (~250 SM) adalah orang pertama yang menghitung π secara matematis dengan presisi menggunakan poligon 96 sisi.",
  },
  {
    label: "Misteri Abadi",
    value: "π Tidak Pernah Berulang",
    desc: "Digit π tidak pernah berulang dan tidak berpola — sampai saat ini supercomputer sudah menghitung 100 triliun digit π dan belum menemukan pola pengulangan.",
  },
  {
    label: "Rekor Dunia",
    value: "Roda = Penemuan Terbesar",
    desc: "Lingkaran adalah dasar dari roda yang ditemukan sekitar 3500 SM di Mesopotamia. Tanpa konsep lingkaran, hampir seluruh mesin modern — mulai dari jam hingga mesin jet — tidak akan ada.",
  },
];

export default function Home() {
  const [factIndex, setFactIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [animating, setAnimating] = useState(false);

  function goTo(idx: number, dir: "left" | "right") {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setFactIndex(idx);
      setAnimating(false);
    }, 250);
  }

  function prev() {
    const idx = (factIndex - 1 + facts.length) % facts.length;
    goTo(idx, "left");
  }

  function next() {
    const idx = (factIndex + 1) % facts.length;
    goTo(idx, "right");
  }

  function scrollToAkses() {
    document.getElementById("akses-cepat")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="max-w-[1440px] mx-auto">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col md:flex-row items-center justify-center px-4 md:px-16 py-12 gap-12 overflow-hidden">
        <div className="absolute inset-0 bg-[var(--primary-container)] -z-10 graph-paper opacity-30"></div>

        <div className="w-full md:w-1/2 flex flex-col gap-6 relative z-10">
          <FadeIn delay={0.05}>
          <h2 className="font-['Space_Grotesk'] text-[40px] md:text-[68px] font-bold uppercase leading-tight tracking-tight">
            Eksplorasi Dunia <br />
            <span className="bg-[var(--secondary-fixed)] text-[var(--on-secondary-fixed)] px-2">Lingkaran</span>
          </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
          <p className="font-['Hanken_Grotesk'] text-xl max-w-lg leading-relaxed border-l-8 border-[var(--on-background)] pl-6">
            Pelajari konsep lingkaran dari unsur-unsur dasar, rumus keliling &amp; luas, hingga garis singgung persekutuan — lengkap hingga materi lingkaran tingkat SMK, dengan visual yang interaktif.
          </p>
          </FadeIn>
          <FadeIn delay={0.25}>
          <div className="flex flex-wrap gap-4 mt-4">
            <Link
              href="/materi"
              className="px-8 py-4 bg-[var(--secondary)] text-white border-4 border-[var(--on-background)] font-['Space_Grotesk'] text-xl font-bold neobrutal-shadow hover-lift active-press transition-all flex items-center gap-3"
            >
              Mulai Belajar
              <span className="font-bold text-2xl leading-none">→</span>
            </Link>
            <button
              onClick={scrollToAkses}
              className="px-8 py-4 bg-[var(--surface)] text-[var(--on-surface)] border-4 border-[var(--on-background)] font-['Space_Grotesk'] text-xl font-bold neobrutal-shadow hover-lift active-press transition-all"
            >
              Explore
            </button>
          </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1} direction="left" className="w-full md:w-1/2 relative flex justify-center items-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96 border-4 border-[var(--on-background)] rounded-full bg-white flex items-center justify-center neobrutal-shadow-lg">
            <div className="absolute inset-0 border-[12px] border-[var(--secondary)] opacity-10 rounded-full animate-pulse"></div>
            <div className="w-[85%] h-[85%] border-2 border-dashed border-[var(--on-surface-variant)] rounded-full flex items-center justify-center">
              <div className="w-1/2 h-1 bg-[var(--on-background)] relative -left-[25%]"></div>
              <div className="absolute w-4 h-4 bg-[var(--on-background)] rounded-full"></div>
            </div>
            <div className="absolute -top-4 -right-4 bg-[var(--tertiary-fixed)] text-[var(--on-background)] border-2 border-[var(--on-background)] px-4 py-2 font-['JetBrains_Mono'] text-sm neobrutal-shadow rotate-12">
              Area = πr²
            </div>
            <div className="absolute -bottom-8 -left-4 bg-[var(--secondary-fixed)] text-[var(--on-secondary-fixed)] border-2 border-[var(--on-background)] px-4 py-2 font-['JetBrains_Mono'] text-sm neobrutal-shadow -rotate-6">
              Circ = 2πr
            </div>
          </div>
          <div className="absolute top-0 left-0 w-12 h-12 bg-[var(--primary-container)] border-4 border-[var(--on-background)] neobrutal-shadow animate-bounce"></div>
          <div className="absolute bottom-10 right-0 w-20 h-20 border-4 border-[var(--on-background)] bg-[var(--tertiary)] neobrutal-shadow transform rotate-45"></div>
        </FadeIn>
      </section>

      {/* Quick Access Bento Grid */}
      <section id="akses-cepat" className="px-4 md:px-16 py-20 bg-[var(--surface)]">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <FadeIn>
          <div className="max-w-xl">
            <h3 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold uppercase mb-4">Akses Cepat</h3>
            <p className="font-['Hanken_Grotesk'] text-base">Pilih modul pembelajaran yang ingin kamu dalami hari ini. Semua materi disajikan secara visual dan interaktif.</p>
          </div>
          </FadeIn>
          <div className="flex gap-2">
            <span className="w-4 h-4 bg-[var(--primary)] border-2 border-[var(--on-background)]"></span>
            <span className="w-4 h-4 bg-[var(--secondary)] border-2 border-[var(--on-background)]"></span>
            <span className="w-4 h-4 bg-[var(--tertiary)] border-2 border-[var(--on-background)]"></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Card Materi */}
          <FadeIn delay={0.05} className="md:col-span-2 group block">
          <Link href="/materi" className="block h-full">
            <div className="h-full border-4 border-[var(--on-background)] bg-[var(--tertiary-container)] p-8 neobrutal-shadow hover-lift active-press transition-all flex flex-col gap-6 min-h-[280px]">
              <div className="w-16 h-16 bg-[var(--tertiary)] text-white border-4 border-[var(--on-background)] flex items-center justify-center neobrutal-shadow">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/></svg>
              </div>
              <div className="flex-1">
                <h4 className="font-['Space_Grotesk'] text-3xl font-bold uppercase mb-2">Materi</h4>
                <p className="font-['Hanken_Grotesk'] text-base">Pelajari unsur-unsur lingkaran, rumus keliling &amp; luas, serta lingkaran tingkat lanjutan secara lengkap dan visual.</p>
              </div>
              <div className="mt-auto pt-6 border-t-2 border-dashed border-[var(--primary)]">
                <span className="font-['Space_Grotesk'] text-base font-bold uppercase flex items-center gap-2">
                  Mulai Belajar <span className="font-bold">→</span>
                </span>
              </div>
            </div>
          </Link>
          </FadeIn>

          {/* Card Latihan Soal */}
          <FadeIn delay={0.1} className="md:col-span-2 group block">
          <Link href="/latihan-soal" className="block h-full">
            <div className="h-full border-4 border-[var(--on-background)] bg-[var(--on-background)] p-8 neobrutal-shadow hover-lift active-press transition-all flex flex-col gap-6 text-white min-h-[280px]">
              <div className="w-16 h-16 bg-[var(--primary-container)] text-[var(--on-background)] border-4 border-white flex items-center justify-center neobrutal-shadow">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z"/></svg>
              </div>
              <div>
                <h4 className="font-['Space_Grotesk'] text-3xl font-bold uppercase mb-2 text-[var(--primary-fixed)]">Latihan Soal</h4>
                <p className="font-['Hanken_Grotesk'] text-base opacity-80">Kerjakan 15 soal pilihan ganda — untuk mengasah pemahamanmu mengenai materi lingkaran yang telah dipelajari</p>
              </div>
              <div className="mt-auto pt-6 border-t-2 border-dashed border-[var(--primary)]">
                <span className="font-['Space_Grotesk'] text-base font-bold uppercase flex items-center gap-2">
                  Mulai Latihan <span className="font-bold">→</span>
                </span>
              </div>
            </div>
          </Link>
          </FadeIn>

          {/* Card Kalkulator */}
          <FadeIn delay={0.15} className="md:col-span-2 group block">
          <Link href="/kalkulator" className="block h-full">
            <div className="h-full border-4 border-[var(--on-background)] bg-[var(--secondary-fixed)] p-8 neobrutal-shadow hover-lift active-press transition-all flex flex-col gap-6 min-h-[280px]">
              <div className="w-16 h-16 bg-[var(--secondary)] text-white border-4 border-[var(--on-background)] flex items-center justify-center neobrutal-shadow">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
              </div>
              <div className="flex-1">
                <h4 className="font-['Space_Grotesk'] text-3xl font-bold uppercase mb-2">Kalkulator</h4>
                <p className="font-['Hanken_Grotesk'] text-base">Hitung keliling, luas, diameter, jari-jari, hingga panjang garis singgung persekutuan (GSPL &amp; GSPD) secara instan.</p>
              </div>
              <div className="mt-auto pt-6 border-t-2 border-dashed border-[var(--primary)]">
                <span className="font-['Space_Grotesk'] text-base font-bold uppercase flex items-center gap-2">
                  Buka Kalkulator <span className="font-bold">→</span>
                </span>
              </div>
            </div>
          </Link>
          </FadeIn>

          {/* Card Fakta Menarik — Carousel */}
          <FadeIn delay={0.2} className="md:col-span-2">
          <div className="border-4 border-[var(--on-background)] bg-[var(--primary-container)] neobrutal-shadow min-h-[280px] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-8 pt-6 pb-2">
              <span className="font-['JetBrains_Mono'] text-sm uppercase tracking-widest text-[var(--on-primary-container)]">
                Fakta Menarik
              </span>
              <span className="font-['JetBrains_Mono'] text-xs text-[var(--on-primary-container)] opacity-60">
                {factIndex + 1} / {facts.length}
              </span>
            </div>

            {/* Card content with slide animation */}
            <div className="flex-1 px-8 py-4 overflow-hidden relative" style={{ minHeight: 160 }}>
              <div
                key={factIndex}
                style={{
                  animation: animating
                    ? direction === "right"
                      ? "slideOutLeft 0.25s ease forwards"
                      : "slideOutRight 0.25s ease forwards"
                    : direction === "right"
                    ? "slideInRight 0.25s ease forwards"
                    : "slideInLeft 0.25s ease forwards",
                }}
              >
                <p className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold mb-3">
                  {facts[factIndex].value}
                </p>
                <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-wider opacity-60 mb-2">
                  {facts[factIndex].label}
                </p>
                <p className="font-['Hanken_Grotesk'] text-base opacity-70 leading-relaxed">
                  {facts[factIndex].desc}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between px-8 pb-6 pt-2">
              {/* Dot indicators */}
              <div className="flex gap-2">
                {facts.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i, i > factIndex ? "right" : "left")}
                    className={`h-2 border border-[var(--on-background)] transition-all duration-300 ${
                      i === factIndex
                        ? "w-6 bg-[var(--on-background)]"
                        : "w-2 bg-[var(--on-background)] opacity-30"
                    }`}
                  />
                ))}
              </div>
              {/* Prev / Next */}
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="w-8 h-8 border-2 border-[var(--on-background)] bg-white flex items-center justify-center font-bold hover-lift active-press transition-all neobrutal-shadow-sm"
                >
                  ←
                </button>
                <button
                  onClick={next}
                  className="w-8 h-8 border-2 border-[var(--on-background)] bg-[var(--on-background)] text-white flex items-center justify-center font-bold hover-lift active-press transition-all neobrutal-shadow-sm"
                >
                  →
                </button>
              </div>
            </div>
          </div>
          </FadeIn>
        </div>
      </section>

      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideOutLeft {
          from { opacity: 1; transform: translateX(0); }
          to   { opacity: 0; transform: translateX(-40px); }
        }
        @keyframes slideOutRight {
          from { opacity: 1; transform: translateX(0); }
          to   { opacity: 0; transform: translateX(40px); }
        }
      `}</style>
    </main>
  );
}
