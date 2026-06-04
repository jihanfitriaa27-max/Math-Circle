"use client";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function MateriPage() {
  return (
    <main className="max-w-[1440px] mx-auto px-4 md:px-16 py-12">
      {/* Hero: Definition */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20 items-center">
        <FadeIn delay={0.05}>
        <div className="space-y-6">
          <span className="inline-block px-4 py-1 border-2 border-[var(--on-background)] bg-[var(--secondary-container)] text-white font-['JetBrains_Mono'] text-sm neobrutal-shadow">
            MATERI DASAR
          </span>
          <h2 className="font-['Space_Grotesk'] text-[36px] md:text-[84px] font-bold leading-none tracking-tight">Apa itu Lingkaran?</h2>
          <div className="p-6 border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 graph-paper opacity-5 pointer-events-none"></div>
            <p className="font-['Hanken_Grotesk'] text-xl leading-relaxed relative z-10">
              Lingkaran adalah himpunan semua titik pada bidang datar yang berjarak sama terhadap suatu titik tertentu yang disebut{" "}
              <strong className="text-[var(--secondary)]">titik pusat</strong>. Jarak yang sama tersebut disebut{" "}
              <strong className="text-[var(--primary)]">jari-jari (r)</strong>.
            </p>
          </div>
        </div>
        </FadeIn>

        <FadeIn delay={0.15} direction="left">
        <div className="relative flex justify-center items-center p-8 border-4 border-[var(--on-background)] bg-[var(--tertiary-container)] neobrutal-shadow-lg group">
          <div className="w-64 h-64 md:w-80 md:h-80 border-4 border-[var(--on-background)] rounded-full bg-white flex items-center justify-center relative transition-transform group-hover:rotate-12 duration-500">
            <div className="w-4 h-4 bg-[var(--secondary)] rounded-full border-2 border-[var(--on-background)] z-20"></div>
            <div className="absolute w-1/2 h-1 bg-[var(--primary)] left-1/2 origin-left border-t-2 border-[var(--on-background)]"></div>
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 font-['JetBrains_Mono'] bg-[var(--primary-container)] px-2 border-2 border-[var(--on-background)]">r</div>
            <div className="absolute top-1/2 left-0 w-full h-1 bg-[var(--secondary-fixed)] border-t-2 border-dashed border-[var(--on-background)] -z-10"></div>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 font-['JetBrains_Mono'] bg-[var(--secondary-container)] text-white px-2 border-2 border-[var(--on-background)]">
              d = 2r
            </div>
          </div>
        </div>
        </FadeIn>
      </section>

      {/* Unsur-unsur */}
      <section className="mb-20">
        <FadeIn>
        <div className="flex items-baseline gap-4 mb-8">
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold">Unsur-unsur</h2>
          <div className="h-1 flex-grow bg-[var(--on-background)]"></div>
        </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              svg: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/></svg>,
              color: "bg-[var(--secondary)]", textColor: "text-white", title: "Titik Pusat", desc: "Titik yang terletak tepat di tengah-tengah lingkaran. Biasa disimbolkan dengan huruf kapital seperti O atau P."
            },
            {
              svg: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 9V7h-2V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-2h2v-2h-2v-2h2v-2h-2V9h2zm-4 10H4V5h12v14z"/><path d="M6 13h5v4H6zm6-6h3v3h-3zM6 7h5v5H6zm6 4h3v6h-3z"/></svg>,
              color: "bg-[var(--primary-container)]", textColor: "text-[var(--on-primary-container)]", title: "Jari-jari (r)", desc: "Garis yang menghubungkan titik pusat dengan titik pada keliling lingkaran. Panjangnya selalu tetap."
            },
            {
              svg: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/><path d="M4 11h16v2H4z"/></svg>,
              color: "bg-[var(--tertiary)]", textColor: "text-white", title: "Diameter (d)", desc: "Garis lurus yang menghubungkan dua titik pada keliling lingkaran dan melewati titik pusat. Panjang d = 2r."
            },
            {
              svg: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>,
              color: "bg-[var(--secondary-container)]", textColor: "text-white", code: " ", title: "Busur", desc: "Garis lengkung yang merupakan bagian dari keliling lingkaran. Terbagi menjadi busur kecil dan besar."
            },
          ].map((item, idx) => (
            <FadeIn key={item.title} delay={idx * 0.08} className="bg-white border-4 border-[var(--on-background)] neobrutal-shadow-lg overflow-hidden flex flex-col hover:-translate-x-1 hover:-translate-y-1 transition-transform">
              <div className={`h-12 ${item.color} border-b-4 border-[var(--on-background)] flex items-center px-4 justify-between`}>
                <span className={item.textColor}>{item.svg}</span>
                <span className={`${item.textColor} font-['JetBrains_Mono'] text-sm`}>{item.code}</span>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="font-['Space_Grotesk'] text-2xl font-bold">{item.title}</h3>
                <p className="font-['Hanken_Grotesk'] text-base">{item.desc}</p>
              </div>
            </FadeIn>
          ))}

          {/* Tali Busur - Wide Card */}
          <FadeIn delay={0.32} className="bg-white border-4 border-[var(--on-background)] neobrutal-shadow-lg overflow-hidden flex flex-col lg:col-span-2 hover:-translate-x-1 hover:-translate-y-1 transition-transform">
            <div className="h-12 bg-[var(--on-background)] border-b-4 border-[var(--on-background)] flex items-center px-4 justify-between">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-7-2l-4-4 1.41-1.41L12 14.17l6.59-6.58L20 9l-8 8z"/></svg>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="font-['Space_Grotesk'] text-2xl font-bold">Tali Busur</h3>
                <p className="font-['Hanken_Grotesk'] text-base">Garis lurus yang menghubungkan dua titik pada keliling lingkaran tanpa harus melalui titik pusat.</p>
              </div>
              <div className="bg-[var(--surface-container)] p-4 border-2 border-dashed border-[var(--on-background)] flex justify-center">
                <div className="w-32 h-32 border-4 border-[var(--on-background)] rounded-full relative bg-white">
                  <div className="absolute top-1/4 left-1/4 w-3/4 h-[2px] bg-[var(--secondary)] rotate-45"></div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Formula Section */}
      <section className="mb-20">
        <FadeIn>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-[var(--primary)] flex items-center justify-center border-4 border-[var(--on-background)] neobrutal-shadow">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M18 4H6C4.9 4 4 4.9 4 6v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>
          </div>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold">Rumus Keliling &amp; Luas</h2>
        </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FadeIn delay={0.05}>
          <div className="relative group">
            <div className="absolute -top-4 -left-4 bg-[var(--primary)] text-white font-['JetBrains_Mono'] px-4 py-1 border-4 border-[var(--on-background)] z-10 neobrutal-shadow">
              KELILING (K)
            </div>
            <div className="p-10 border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg flex flex-col items-center justify-center space-y-6 min-h-[300px]">
              <div className="font-['Space_Grotesk'] text-5xl md:text-7xl font-bold">
                K = <span className="text-[var(--primary)]">2 · π · r</span>
              </div>
              <div className="bg-[var(--surface-container-low)] p-4 border-2 border-[var(--on-background)] w-full">
                <p className="font-['JetBrains_Mono'] text-center text-base">Atau: <span className="font-bold">K = π · d</span></p>
              </div>
              <p className="text-center font-['Hanken_Grotesk'] text-base opacity-70 italic">Gunakan π = 3,14 atau 22/7</p>
            </div>
          </div>
          </FadeIn>

          <FadeIn delay={0.1}>
          <div className="relative group">
            <div className="absolute -top-4 -right-4 bg-[var(--secondary)] text-white font-['JetBrains_Mono'] px-4 py-1 border-4 border-[var(--on-background)] z-10 neobrutal-shadow">
              LUAS (L)
            </div>
            <div className="p-10 border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg flex flex-col items-center justify-center space-y-6 min-h-[300px]">
              <div className="font-['Space_Grotesk'] text-5xl md:text-7xl font-bold">
                L = <span className="text-[var(--secondary)]">π · r²</span>
              </div>
              <div className="bg-[var(--surface-container-low)] p-4 border-2 border-[var(--on-background)] w-full">
                <p className="font-['JetBrains_Mono'] text-center text-base">Area di dalam lingkaran</p>
              </div>
              <p className="text-center font-['Hanken_Grotesk'] text-base opacity-70 italic">r² adalah jari-jari pangkat dua</p>
            </div>
          </div>
          </FadeIn>
        </div>
      </section>

      {/* Garis Singgung */}
      <section className="mb-20">
        <FadeIn>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-[var(--secondary)] flex items-center justify-center border-4 border-[var(--on-background)] neobrutal-shadow">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>
          </div>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold">Garis Singgung Persekutuan</h2>
        </div>
        </FadeIn>

        {/* GSPL */}
        <FadeIn delay={0.05}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="space-y-6">
            <span className="inline-block px-4 py-1 border-2 border-[var(--on-background)] bg-[var(--tertiary-container)] text-[var(--on-tertiary-container)] font-['JetBrains_Mono'] text-sm neobrutal-shadow">
              GSPL
            </span>
            <h3 className="font-['Space_Grotesk'] text-3xl font-bold">Garis Singgung Persekutuan Luar</h3>
            <p className="font-['Hanken_Grotesk'] text-xl leading-relaxed">
              GSPL adalah garis yang menyinggung dua buah lingkaran di mana kedua lingkaran tersebut berada pada sisi yang{" "}
              <strong className="text-[var(--primary)] underline decoration-4">sama</strong> terhadap garis singgungnya.
            </p>
            <div className="bg-[var(--primary-container)] p-6 border-4 border-[var(--on-background)] neobrutal-shadow">
              <p className="font-['JetBrains_Mono'] text-xs uppercase mb-2 opacity-70">The Formula</p>
              <div className="font-['Space_Grotesk'] text-2xl font-bold text-center py-4 border-2 border-dashed border-[var(--on-background)] bg-white/50 mb-4">
                l = √ (p² - (R - r)²)
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm font-['JetBrains_Mono']">
                <div><span className="font-bold">l:</span> Panjang GSPL</div>
                <div><span className="font-bold">p:</span> Jarak pusat</div>
                <div><span className="font-bold">R:</span> Jari-jari besar</div>
                <div><span className="font-bold">r:</span> Jari-jari kecil</div>
              </div>
            </div>
          </div>
          <div className="border-4 border-[var(--on-background)] bg-[var(--surface-container)] neobrutal-shadow flex items-center justify-center p-8 min-h-[300px]">
            {/* GSPL SVG Diagram */}
            <svg viewBox="0 0 400 200" className="w-full max-w-sm" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="70" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
              <circle cx="300" cy="100" r="40" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
              <line x1="60" y1="30" x2="280" y2="60" stroke="#626200" strokeWidth="3" strokeDasharray="5,3"/>
              <line x1="60" y1="170" x2="280" y2="140" stroke="#626200" strokeWidth="3" strokeDasharray="5,3"/>
              <circle cx="100" cy="100" r="4" fill="#1b1b1b"/>
              <circle cx="300" cy="100" r="4" fill="#1b1b1b"/>
              <line x1="100" y1="100" x2="300" y2="100" stroke="#a900a9" strokeWidth="2" strokeDasharray="4,2"/>
              <text x="180" y="120" fontFamily="JetBrains Mono" fontSize="12" fill="#a900a9">p</text>
              <text x="85" y="105" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">O₁</text>
              <text x="285" y="105" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">O₂</text>
              <text x="10" y="105" fontFamily="JetBrains Mono" fontSize="10" fill="#626200">R</text>
              <text x="345" y="105" fontFamily="JetBrains Mono" fontSize="10" fill="#626200">r</text>
            </svg>
          </div>
        </div>
        </FadeIn>

        {/* GSPD */}
        <FadeIn delay={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="border-4 border-[var(--on-background)] bg-[var(--surface-container)] neobrutal-shadow flex items-center justify-center p-8 min-h-[300px] order-2 lg:order-1">
            <svg viewBox="0 0 400 200" className="w-full max-w-sm" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="70" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
              <circle cx="300" cy="100" r="40" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
              <line x1="50" y1="30" x2="330" y2="140" stroke="#a900a9" strokeWidth="3" strokeDasharray="5,3"/>
              <line x1="50" y1="170" x2="330" y2="60" stroke="#a900a9" strokeWidth="3" strokeDasharray="5,3"/>
              <circle cx="100" cy="100" r="4" fill="#1b1b1b"/>
              <circle cx="300" cy="100" r="4" fill="#1b1b1b"/>
              <line x1="100" y1="100" x2="300" y2="100" stroke="#626200" strokeWidth="2" strokeDasharray="4,2"/>
              <text x="180" y="120" fontFamily="JetBrains Mono" fontSize="12" fill="#626200">p</text>
              <text x="85" y="105" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">O₁</text>
              <text x="285" y="105" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">O₂</text>
            </svg>
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <span className="inline-block px-4 py-1 border-2 border-[var(--on-background)] bg-[var(--secondary-fixed)] text-[var(--on-secondary-fixed)] font-['JetBrains_Mono'] text-sm neobrutal-shadow">
              GSPD
            </span>
            <h3 className="font-['Space_Grotesk'] text-3xl font-bold">Garis Singgung Persekutuan Dalam</h3>
            <p className="font-['Hanken_Grotesk'] text-xl leading-relaxed">
              GSPD adalah garis yang menyinggung dua buah lingkaran di mana kedua lingkaran tersebut berada pada sisi yang{" "}
              <strong className="text-[var(--secondary)] underline decoration-4">berlawanan</strong> terhadap garis singgungnya.
            </p>
            <div className="bg-[var(--primary-container)] p-6 border-4 border-[var(--on-background)] neobrutal-shadow">
              <p className="font-['JetBrains_Mono'] text-xs uppercase mb-2 opacity-70">The Formula</p>
              <div className="font-['Space_Grotesk'] text-2xl font-bold text-center py-4 border-2 border-dashed border-[var(--on-background)] bg-white/50 mb-4">
                d = √ (p² - (R + r)²)
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm font-['JetBrains_Mono']">
                <div><span className="font-bold">d:</span> Panjang GSPD</div>
                <div><span className="font-bold">p:</span> Jarak pusat</div>
                <div><span className="font-bold">R:</span> Jari-jari besar</div>
                <div><span className="font-bold">r:</span> Jari-jari kecil</div>
              </div>
            </div>
          </div>
        </div>
        </FadeIn>
      </section>

      {/* Panjang Busur & Luas Juring */}
      <section className="mb-20">
        <FadeIn>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-[var(--tertiary)] flex items-center justify-center border-4 border-[var(--on-background)] neobrutal-shadow">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12h2c0-4.42 3.58-8 8-8s8 3.58 8 8-3.58 8-8 8v2c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 4c-3.31 0-6 2.69-6 6h2c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4v2c3.31 0 6-2.69 6-6s-2.69-6-6-6z"/></svg>
          </div>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold">Panjang Busur &amp; Luas Juring</h2>
        </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FadeIn delay={0.05}>
          <div className="relative group">
            <div className="absolute -top-4 -left-4 bg-[var(--tertiary)] text-white font-['JetBrains_Mono'] px-4 py-1 border-4 border-[var(--on-background)] z-10 neobrutal-shadow">
              PANJANG BUSUR (l)
            </div>
            <div className="p-10 border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg flex flex-col items-center justify-center space-y-6 min-h-[300px]">
              <div className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold text-center">
                l = <span className="text-[var(--tertiary)]">α/360°</span> × 2πr
              </div>
              <div className="bg-[var(--surface-container-low)] p-4 border-2 border-[var(--on-background)] w-full">
                <div className="grid grid-cols-2 gap-2 text-sm font-['JetBrains_Mono']">
                  <div><span className="font-bold">l:</span> Panjang busur</div>
                  <div><span className="font-bold">α:</span> Sudut pusat</div>
                  <div><span className="font-bold">r:</span> Jari-jari</div>
                  <div><span className="font-bold">π:</span> 3,14 atau 22/7</div>
                </div>
              </div>
              {/* Diagram busur */}
              <svg viewBox="0 0 200 180" className="w-40" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="70" fill="none" stroke="#e0e0e0" strokeWidth="2"/>
                <path d="M 100 100 L 100 30 A 70 70 0 0 1 162 65 Z" fill="none" stroke="#1b1b1b" strokeWidth="2"/>
                <path d="M 100 30 A 70 70 0 0 1 162 65" fill="none" stroke="#b5a400" strokeWidth="4"/>
                <circle cx="100" cy="100" r="4" fill="#1b1b1b"/>
                <text x="108" y="58" fontFamily="JetBrains Mono" fontSize="11" fill="#b5a400" fontWeight="bold">l</text>
                <text x="115" y="82" fontFamily="JetBrains Mono" fontSize="10" fill="#a900a9">α</text>
                <text x="62" y="78" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">r</text>
              </svg>
            </div>
          </div>
          </FadeIn>

          <FadeIn delay={0.1}>
          <div className="relative group">
            <div className="absolute -top-4 -right-4 bg-[var(--primary)] text-white font-['JetBrains_Mono'] px-4 py-1 border-4 border-[var(--on-background)] z-10 neobrutal-shadow">
              LUAS JURING (L)
            </div>
            <div className="p-10 border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg flex flex-col items-center justify-center space-y-6 min-h-[300px]">
              <div className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold text-center">
                L = <span className="text-[var(--primary)]">α/360°</span> × πr²
              </div>
              <div className="bg-[var(--surface-container-low)] p-4 border-2 border-[var(--on-background)] w-full">
                <p className="font-['JetBrains_Mono'] text-center text-sm">Juring = irisan &quot;kue&quot; lingkaran</p>
              </div>
              {/* Diagram juring */}
              <svg viewBox="0 0 200 180" className="w-40" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="70" fill="none" stroke="#e0e0e0" strokeWidth="2"/>
                <path d="M 100 100 L 100 30 A 70 70 0 0 1 162 65 Z" fill="rgba(6,95,212,0.15)" stroke="#1b1b1b" strokeWidth="2"/>
                <circle cx="100" cy="100" r="4" fill="#1b1b1b"/>
                <text x="115" y="82" fontFamily="JetBrains Mono" fontSize="10" fill="#a900a9">α</text>
                <text x="115" y="65" fontFamily="JetBrains Mono" fontSize="11" fill="#065fd4" fontWeight="bold">L</text>
                <text x="62" y="78" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">r</text>
              </svg>
            </div>
          </div>
          </FadeIn>
        </div>
      </section>

      {/* Sudut Pusat & Sudut Keliling */}
      <section className="mb-20">
        <FadeIn>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-[var(--primary-container)] flex items-center justify-center border-4 border-[var(--on-background)] neobrutal-shadow">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#1b1b1b"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/><path d="M12 12l-3-5 3 0z"/></svg>
          </div>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold">Sudut Pusat &amp; Sudut Keliling</h2>
        </div>
        </FadeIn>

        <FadeIn delay={0.05}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="p-8 border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg space-y-6">
              <div>
                <span className="inline-block px-3 py-1 border-2 border-[var(--on-background)] bg-[var(--primary-container)] font-['JetBrains_Mono'] text-xs mb-3">SUDUT PUSAT</span>
                <p className="font-['Hanken_Grotesk'] text-lg leading-relaxed">Sudut yang titik sudutnya berada di <strong className="text-[var(--primary)]">titik pusat</strong> lingkaran, dibentuk oleh dua jari-jari. Besarnya sudut pusat sama dengan besar busur yang diapit.</p>
              </div>
              <div>
                <span className="inline-block px-3 py-1 border-2 border-[var(--on-background)] bg-[var(--secondary-container)] text-white font-['JetBrains_Mono'] text-xs mb-3">SUDUT KELILING</span>
                <p className="font-['Hanken_Grotesk'] text-lg leading-relaxed">Sudut yang titik sudutnya berada di <strong className="text-[var(--secondary)]">keliling</strong> lingkaran dan menghadap busur yang sama. Besarnya <strong>setengah</strong> dari sudut pusat.</p>
              </div>
              <div className="bg-[var(--primary-container)] p-6 border-4 border-[var(--on-background)] neobrutal-shadow">
                <p className="font-['JetBrains_Mono'] text-xs uppercase mb-2 opacity-70">Hubungan Keduanya</p>
                <div className="font-['Space_Grotesk'] text-2xl font-bold text-center py-4 border-2 border-dashed border-[var(--on-background)] bg-white/50">
                  ∠ keliling = ½ × ∠ pusat
                </div>
              </div>
            </div>
          </div>

          <div className="border-4 border-[var(--on-background)] bg-[var(--surface-container)] neobrutal-shadow flex items-center justify-center p-8 min-h-[300px]">
            {/* Diagram sudut pusat & keliling */}
            <svg viewBox="0 0 300 280" className="w-full max-w-xs" xmlns="http://www.w3.org/2000/svg">
              <circle cx="150" cy="150" r="110" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
              {/* Busur AB */}
              <path d="M 150 150 L 60 90 A 110 110 0 0 1 240 90 Z" fill="rgba(169,0,169,0.08)" stroke="none"/>
              {/* Sudut pusat O */}
              <line x1="150" y1="150" x2="60" y2="90" stroke="#a900a9" strokeWidth="2.5"/>
              <line x1="150" y1="150" x2="240" y2="90" stroke="#a900a9" strokeWidth="2.5"/>
              {/* Sudut keliling C */}
              <line x1="150" y1="260" x2="60" y2="90" stroke="#065fd4" strokeWidth="2.5"/>
              <line x1="150" y1="260" x2="240" y2="90" stroke="#065fd4" strokeWidth="2.5"/>
              {/* Points */}
              <circle cx="60" cy="90" r="5" fill="#1b1b1b"/>
              <circle cx="240" cy="90" r="5" fill="#1b1b1b"/>
              <circle cx="150" cy="150" r="5" fill="#a900a9"/>
              <circle cx="150" cy="260" r="5" fill="#065fd4"/>
              {/* Labels */}
              <text x="40" y="82" fontFamily="JetBrains Mono" fontSize="13" fill="#1b1b1b" fontWeight="bold">A</text>
              <text x="247" y="82" fontFamily="JetBrains Mono" fontSize="13" fill="#1b1b1b" fontWeight="bold">B</text>
              <text x="155" y="148" fontFamily="JetBrains Mono" fontSize="13" fill="#a900a9" fontWeight="bold">O</text>
              <text x="155" y="272" fontFamily="JetBrains Mono" fontSize="13" fill="#065fd4" fontWeight="bold">C</text>
              {/* Angle labels */}
              <text x="130" y="130" fontFamily="JetBrains Mono" fontSize="11" fill="#a900a9">2α</text>
              <text x="128" y="248" fontFamily="JetBrains Mono" fontSize="11" fill="#065fd4">α</text>
            </svg>
          </div>
        </div>
        </FadeIn>
      </section>

      {/* Persamaan Lingkaran */}
      <section className="mb-20">
        <FadeIn>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-[var(--on-background)] flex items-center justify-center border-4 border-[var(--on-background)] neobrutal-shadow">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2v-4H8v-2h4V7h2v4h4v2h-4v4z"/></svg>
          </div>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold">Persamaan Lingkaran</h2>
        </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <FadeIn delay={0.05}>
          <div className="p-8 border-4 border-[var(--on-background)] bg-[var(--on-background)] text-white neobrutal-shadow-lg flex flex-col space-y-6">
            <div>
              <span className="inline-block px-3 py-1 border-2 border-white bg-[var(--secondary)] font-['JetBrains_Mono'] text-xs mb-4">BENTUK STANDAR (pusat di O)</span>
              <div className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold text-center py-6 border-2 border-dashed border-white/40 bg-white/5 mb-4">
                x² + y² = r²
              </div>
              <p className="font-['Hanken_Grotesk'] text-base opacity-80">Lingkaran berpusat di titik asal O(0,0) dengan jari-jari r.</p>
            </div>
          </div>
          </FadeIn>

          <FadeIn delay={0.1}>
          <div className="p-8 border-4 border-[var(--on-background)] bg-[var(--on-background)] text-white neobrutal-shadow-lg flex flex-col space-y-6">
            <div>
              <span className="inline-block px-3 py-1 border-2 border-white bg-[var(--primary)] font-['JetBrains_Mono'] text-xs mb-4">BENTUK BAKU (pusat di (a,b))</span>
              <div className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-center py-6 border-2 border-dashed border-white/40 bg-white/5 mb-4">
                (x-a)² + (y-b)² = r²
              </div>
              <p className="font-['Hanken_Grotesk'] text-base opacity-80">Lingkaran berpusat di titik (a, b) dengan jari-jari r.</p>
            </div>
          </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.15}>
        <div className="p-8 border-4 border-[var(--on-background)] bg-[var(--on-background)] text-white neobrutal-shadow-lg">
          <span className="inline-block px-3 py-1 border-2 border-white bg-[var(--tertiary)] font-['JetBrains_Mono'] text-xs mb-6">BENTUK UMUM</span>
          <div className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-center py-6 border-2 border-dashed border-white/40 bg-white/5 mb-6">
            x² + y² + Dx + Ey + F = 0
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-['JetBrains_Mono'] text-sm">
            <div className="border-2 border-white/30 p-4 bg-white/10">
              <p className="text-white/60 text-xs mb-1">PUSAT</p>
              <p className="font-bold text-lg">(-D/2 , -E/2)</p>
            </div>
            <div className="border-2 border-white/30 p-4 bg-white/10">
              <p className="text-white/60 text-xs mb-1">JARI-JARI</p>
              <p className="font-bold text-lg">r = √((D/2)² + (E/2)² - F)</p>
            </div>
            <div className="border-2 border-white/30 p-4 bg-white/10">
              <p className="text-white/60 text-xs mb-1">SYARAT</p>
              <p className="font-bold text-lg">(D/2)² + (E/2)² &gt; F</p>
            </div>
          </div>
        </div>
        </FadeIn>
      </section>

      {/* Kedudukan Titik & Garis terhadap Lingkaran */}
      <section className="mb-20">
        <FadeIn>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-[var(--secondary-container)] flex items-center justify-center border-4 border-[var(--on-background)] neobrutal-shadow">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          </div>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold">Kedudukan Titik &amp; Garis</h2>
        </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FadeIn delay={0.05}>
          <div className="border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg overflow-hidden">
            <div className="h-12 bg-[var(--secondary-container)] border-b-4 border-[var(--on-background)] flex items-center px-4">
              <span className="text-white font-['JetBrains_Mono'] text-sm font-bold">KEDUDUKAN TITIK</span>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-4 p-4 border-2 border-[var(--tertiary)] bg-[var(--tertiary-container)]">
                <span className="w-8 h-8 bg-[var(--tertiary)] text-white flex items-center justify-center font-bold text-sm shrink-0 border-2 border-[var(--on-background)]">&lt;</span>
                <div>
                  <p className="font-['Space_Grotesk'] font-bold">Di Dalam Lingkaran</p>
                  <p className="font-['JetBrains_Mono'] text-sm mt-1">d &lt; r &nbsp;→&nbsp; x² + y² &lt; r²</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 border-2 border-[var(--primary)] bg-[var(--primary-container)]">
                <span className="w-8 h-8 bg-[var(--primary)] text-white flex items-center justify-center font-bold text-sm shrink-0 border-2 border-[var(--on-background)]">=</span>
                <div>
                  <p className="font-['Space_Grotesk'] font-bold">Pada Lingkaran</p>
                  <p className="font-['JetBrains_Mono'] text-sm mt-1">d = r &nbsp;→&nbsp; x² + y² = r²</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 border-2 border-[var(--error)] bg-[var(--error-container)]">
                <span className="w-8 h-8 bg-[var(--error)] text-white flex items-center justify-center font-bold text-sm shrink-0 border-2 border-[var(--on-background)]">&gt;</span>
                <div>
                  <p className="font-['Space_Grotesk'] font-bold">Di Luar Lingkaran</p>
                  <p className="font-['JetBrains_Mono'] text-sm mt-1">d &gt; r &nbsp;→&nbsp; x² + y² &gt; r²</p>
                </div>
              </div>
            </div>
          </div>
          </FadeIn>

          <FadeIn delay={0.1}>
          <div className="border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg overflow-hidden">
            <div className="h-12 bg-[var(--primary-container)] border-b-4 border-[var(--on-background)] flex items-center px-4">
              <span className="font-['JetBrains_Mono'] text-sm font-bold">KEDUDUKAN GARIS (cek diskriminan)</span>
            </div>
            <div className="p-6 space-y-4">
              <p className="font-['Hanken_Grotesk'] text-base">Substitusikan garis ke persamaan lingkaran, bentuk persamaan kuadrat, lalu hitung diskriminan <strong>D = b² - 4ac</strong>:</p>
              <div className="space-y-3 font-['JetBrains_Mono'] text-sm">
                <div className="flex items-center gap-3 p-3 border-2 border-[var(--on-background)] bg-[var(--tertiary-container)]">
                  <span className="font-bold text-[var(--tertiary)] w-16 shrink-0">D &gt; 0</span>
                  <span>Garis <strong>memotong</strong> lingkaran di 2 titik</span>
                </div>
                <div className="flex items-center gap-3 p-3 border-2 border-[var(--on-background)] bg-[var(--primary-container)]">
                  <span className="font-bold text-[var(--primary)] w-16 shrink-0">D = 0</span>
                  <span>Garis <strong>menyinggung</strong> lingkaran (1 titik)</span>
                </div>
                <div className="flex items-center gap-3 p-3 border-2 border-[var(--on-background)] bg-[var(--error-container)]">
                  <span className="font-bold text-[var(--error)] w-16 shrink-0">D &lt; 0</span>
                  <span>Garis <strong>tidak memotong</strong> lingkaran</span>
                </div>
              </div>
            </div>
          </div>
          </FadeIn>
        </div>
      </section>

      {/* Persamaan Garis Singgung Lingkaran */}
      <section className="mb-20">
        <FadeIn>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-[var(--tertiary-container)] flex items-center justify-center border-4 border-[var(--on-background)] neobrutal-shadow">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#1b1b1b"><path d="M3.5 18.5l6-6 4 4L22 6.92 20.59 5.5l-7.09 8.58-4-4L2 17l1.5 1.5z"/></svg>
          </div>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold">Persamaan Garis Singgung</h2>
        </div>
        </FadeIn>

        <div className="space-y-6">
          <FadeIn delay={0.05}>
          <div className="border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg overflow-hidden">
            <div className="h-12 bg-[var(--tertiary-container)] border-b-4 border-[var(--on-background)] flex items-center px-4 justify-between">
              <span className="font-['JetBrains_Mono'] text-sm font-bold">DI TITIK (x₁, y₁) PADA x² + y² = r²</span>
            </div>
            <div className="p-8 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-center py-6 border-4 border-[var(--on-background)] bg-[var(--tertiary-container)]">
                  x·x₁ + y·y₁ = r²
                </div>
              </div>
              <div className="flex-1">
                <p className="font-['Hanken_Grotesk'] text-base leading-relaxed">Garis singgung di titik <strong>(x₁, y₁)</strong> yang terletak pada lingkaran <strong>x² + y² = r²</strong>. Titik tersebut harus memenuhi persamaan lingkaran.</p>
              </div>
            </div>
          </div>
          </FadeIn>

          <FadeIn delay={0.08}>
          <div className="border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg overflow-hidden">
            <div className="h-12 bg-[var(--primary-container)] border-b-4 border-[var(--on-background)] flex items-center px-4">
              <span className="font-['JetBrains_Mono'] text-sm font-bold">DI TITIK (x₁, y₁) PADA (x-a)² + (y-b)² = r²</span>
            </div>
            <div className="p-8 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="font-['Space_Grotesk'] text-2xl md:text-3xl font-bold text-center py-6 border-4 border-[var(--on-background)] bg-[var(--primary-container)]">
                  (x₁-a)(x-a) + (y₁-b)(y-b) = r²
                </div>
              </div>
              <div className="flex-1">
                <p className="font-['Hanken_Grotesk'] text-base leading-relaxed">Garis singgung di titik <strong>(x₁, y₁)</strong> pada lingkaran dengan pusat <strong>(a, b)</strong> dan jari-jari r.</p>
              </div>
            </div>
          </div>
          </FadeIn>

          <FadeIn delay={0.12}>
          <div className="border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg overflow-hidden">
            <div className="h-12 bg-[var(--secondary-container)] border-b-4 border-[var(--on-background)] flex items-center px-4">
              <span className="text-white font-['JetBrains_Mono'] text-sm font-bold">DENGAN GRADIEN m PADA x² + y² = r²</span>
            </div>
            <div className="p-8 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-center py-6 border-4 border-[var(--on-background)] bg-[var(--secondary-container)]">
                  <span className="text-white">y = mx ± r√(1+m²)</span>
                </div>
              </div>
              <div className="flex-1">
                <p className="font-['Hanken_Grotesk'] text-base leading-relaxed">Terdapat <strong>dua</strong> garis singgung dengan gradien m. Tanda ± menunjukkan garis singgung dari atas dan bawah lingkaran.</p>
              </div>
            </div>
          </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <FadeIn>
      <section className="bg-[var(--primary-container)] border-4 border-[var(--on-background)] p-8 md:p-12 neobrutal-shadow-lg text-center space-y-8 relative overflow-hidden mb-12">
        <div className="absolute top-0 left-0 w-24 h-24 bg-[var(--secondary)] opacity-20 -translate-x-12 -translate-y-12 rounded-full border-4 border-[var(--on-background)]"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-[var(--tertiary)] opacity-20 translate-x-16 translate-y-16 rounded-full border-4 border-[var(--on-background)]"></div>
        <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl font-bold relative z-10">Siap Uji Kemampuanmu?</h2>
        <p className="font-['Hanken_Grotesk'] text-xl max-w-2xl mx-auto relative z-10">
          Kerjakan 15 soal pilihan ganda — sesuai materi lingkaran yang dipelajari
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
          <Link href="/latihan-soal" className="bg-[var(--on-background)] text-white font-['Space_Grotesk'] text-xl font-bold px-10 py-4 border-4 border-[var(--on-background)] neobrutal-shadow active-press hover:-translate-x-1 hover:-translate-y-1 transition-all">
            Mulai Latihan Soal
          </Link>
          <Link href="/kalkulator" className="bg-white text-[var(--on-background)] font-['Space_Grotesk'] text-xl font-bold px-10 py-4 border-4 border-[var(--on-background)] neobrutal-shadow active-press hover:-translate-x-1 hover:-translate-y-1 transition-all">
            Buka Kalkulator
          </Link>
        </div>
      </section>
      </FadeIn>
    </main>
  );
}
