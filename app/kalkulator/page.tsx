"use client";
import { useState } from "react";

type Mode = "lingkaran" | "gspl" | "gspd";
type InputType = "r" | "d" | "K" | "L";

interface Result {
  r: number;
  d: number;
  K: number;
  L: number;
}

interface GSResult {
  p: number;
  R: number;
  r: number;
  l: number;
}

export default function KalkulatorPage() {
  const [mode, setMode] = useState<Mode>("lingkaran");

  // --- Lingkaran state ---
  const [inputType, setInputType] = useState<InputType>("r");
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState(false);
  const [circleSize, setCircleSize] = useState(192);

  // --- GSPL/GSPD state ---
  const [gsP, setGsP] = useState("");
  const [gsR, setGsR] = useState("");
  const [gsR2, setGsR2] = useState("");
  const [gsResult, setGsResult] = useState<GSResult | null>(null);
  const [gsError, setGsError] = useState<string>("");

  const inputOptions: { type: InputType; label: string; desc: string }[] = [
    { type: "r", label: "Jari-jari (r)", desc: "Jarak dari pusat ke tepi lingkaran" },
    { type: "d", label: "Diameter (d)", desc: "Garis yang melewati titik pusat, d = 2r" },
    { type: "K", label: "Keliling (K)", desc: "Panjang garis tepi lingkaran, K = 2πr" },
    { type: "L", label: "Luas (L)", desc: "Daerah di dalam lingkaran, L = πr²" },
  ];

  function calculate() {
    const val = parseFloat(inputValue);
    if (isNaN(val) || val <= 0) {
      setError(true);
      setTimeout(() => setError(false), 600);
      return;
    }
    let r = 0;
    if (inputType === "r") r = val;
    else if (inputType === "d") r = val / 2;
    else if (inputType === "K") r = val / (2 * Math.PI);
    else if (inputType === "L") r = Math.sqrt(val / Math.PI);
    setResult({ r, d: 2 * r, K: 2 * Math.PI * r, L: Math.PI * r * r });
    setCircleSize(Math.min(Math.max(r * 10, 80), 280));
  }

  function calculateGS() {
    const p = parseFloat(gsP);
    const R = parseFloat(gsR);
    const r = parseFloat(gsR2);
    setGsError("");
    if (isNaN(p) || isNaN(R) || isNaN(r) || p <= 0 || R <= 0 || r <= 0) {
      setGsError("Semua nilai harus lebih dari 0.");
      return;
    }
    if (R < r) {
      setGsError("R harus lebih besar atau sama dengan r.");
      return;
    }
    if (mode === "gspl") {
      const inside = p * p - (R - r) * (R - r);
      if (inside < 0) { setGsError("Nilai tidak valid: p terlalu kecil."); return; }
      setGsResult({ p, R, r, l: Math.sqrt(inside) });
    } else {
      const inside = p * p - (R + r) * (R + r);
      if (inside < 0) { setGsError("Nilai tidak valid: p terlalu kecil untuk GSPD."); return; }
      setGsResult({ p, R, r, l: Math.sqrt(inside) });
    }
  }

  function resetGS() {
    setGsP(""); setGsR(""); setGsR2(""); setGsResult(null); setGsError("");
  }

  function fmt(n: number): string { return n.toFixed(2); }

  const modes: { id: Mode; label: string; sub: string }[] = [
    { id: "lingkaran", label: "Lingkaran", sub: "r, d, K, L" },
    { id: "gspl", label: "GSPL", sub: "Garis Singgung Luar" },
    { id: "gspd", label: "GSPD", sub: "Garis Singgung Dalam" },
  ];

  return (
    <main className="max-w-[1440px] mx-auto px-4 md:px-16 py-12">
      {/* Header */}
      <section className="mb-12">
        <div className="inline-block bg-[var(--tertiary-container)] border-2 border-[var(--on-background)] px-4 py-1 mb-6 neobrutal-shadow-sm">
          <span className="font-['JetBrains_Mono'] text-sm text-[var(--on-tertiary-container)] tracking-widest uppercase">kalkulator lingkaran</span>
        </div>
        <h2 className="font-['Space_Grotesk'] text-[36px] md:text-[84px] font-bold leading-none tracking-tight mb-4">Lingkaran.</h2>
        <p className="font-['Hanken_Grotesk'] text-xl max-w-2xl opacity-80">
          Hitung keliling, luas, diameter, jari-jari, maupun panjang garis singgung persekutuan secara instan!
        </p>
      </section>

      {/* Mode Selector */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id); setResult(null); setGsResult(null); setGsError(""); }}
            className={`px-6 py-3 border-4 font-['Space_Grotesk'] font-bold text-sm transition-all text-left ${
              mode === m.id
                ? "bg-[var(--on-background)] text-white border-[var(--on-background)] shadow-none translate-x-1 translate-y-1"
                : "bg-white border-[var(--on-background)] neobrutal-shadow-sm hover-lift"
            }`}
          >
            <div className="text-base">{m.label}</div>
            <div className={`text-xs font-normal font-['Hanken_Grotesk'] mt-0.5 ${mode === m.id ? "opacity-80" : "opacity-60"}`}>{m.sub}</div>
          </button>
        ))}
      </div>

      {/* ===== MODE: LINGKARAN ===== */}
      {mode === "lingkaran" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg p-6">
              <h3 className="font-['Space_Grotesk'] text-lg font-bold uppercase mb-4 text-[var(--on-surface-variant)]">Pilih Jenis Input</h3>
              <div className="grid grid-cols-2 gap-3">
                {inputOptions.map((opt) => (
                  <button
                    key={opt.type}
                    onClick={() => { setInputType(opt.type); setResult(null); setInputValue(""); }}
                    className={`p-3 border-4 font-['Space_Grotesk'] font-bold text-sm transition-all text-left ${
                      inputType === opt.type
                        ? "bg-[var(--on-background)] text-white border-[var(--on-background)] shadow-none translate-x-1 translate-y-1"
                        : "bg-white border-[var(--on-background)] neobrutal-shadow-sm hover-lift"
                    }`}
                  >
                    <div className="text-lg">{opt.type}</div>
                    <div className={`text-xs font-normal font-['Hanken_Grotesk'] mt-1 ${inputType === opt.type ? "opacity-80" : "opacity-60"}`}>{opt.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border-4 border-[var(--on-background)] neobrutal-shadow-lg p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-[var(--primary)]"></div>
              <label className="block font-['Space_Grotesk'] text-2xl font-bold mb-6" htmlFor="val-input">
                {inputOptions.find(o => o.type === inputType)?.label}
              </label>
              <div className={`relative mb-6 ${error ? "shake" : ""}`}>
                <input
                  id="val-input"
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && calculate()}
                  placeholder="0.00"
                  className={`w-full p-6 text-4xl font-['JetBrains_Mono'] border-4 focus:outline-none transition-colors ${
                    error ? "border-[var(--error)] bg-[var(--error-container)]" : "border-[var(--on-background)] focus:bg-[var(--primary-container)]"
                  }`}
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 font-['Space_Grotesk'] text-[var(--on-surface-variant)] opacity-50">cm</span>
              </div>
              <button onClick={calculate} className="w-full py-5 bg-[var(--primary-container)] border-4 border-[var(--on-background)] neobrutal-shadow font-['Space_Grotesk'] text-xl font-bold uppercase tracking-tight active-press hover-lift transition-all">
                Hitung Sekarang
              </button>
            </div>

            <div className="border-4 border-dashed border-[var(--on-background)] p-6 bg-[var(--surface-container)]">
              <h3 className="font-['Space_Grotesk'] text-base font-bold mb-4 text-[var(--secondary)] uppercase">Rumus Dasar</h3>
              <div className="space-y-3 font-['JetBrains_Mono'] text-[var(--on-surface-variant)]">
                {[
                  { label: "Keliling (K)", formula: "2 × π × r" },
                  { label: "Luas (L)", formula: "π × r²" },
                  { label: "Diameter (d)", formula: "2 × r" },
                  { label: "Konstanta (π)", formula: "3.14159..." },
                ].map((f) => (
                  <div key={f.label} className="flex justify-between items-center border-b-2 border-[var(--outline-variant)] pb-2">
                    <span className="text-sm">{f.label}</span>
                    <span className="font-bold text-sm">{f.formula}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border-4 border-[var(--on-background)] neobrutal-shadow-lg min-h-[360px] flex items-center justify-center p-8 relative overflow-hidden">
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <div className="bg-[var(--secondary-container)] text-white border-2 border-[var(--on-background)] px-3 py-1 font-['JetBrains_Mono'] text-xs font-bold neobrutal-shadow-sm">INTERACTIVE</div>
              </div>
              {!result && (
                <div className="text-center">
                  <div className="w-48 h-48 rounded-full border-4 border-dashed border-[var(--outline)] flex items-center justify-center">
                    <p className="font-['JetBrains_Mono'] text-sm text-[var(--on-surface-variant)] text-center">Masukkan nilai<br/>untuk melihat<br/>lingkaran</p>
                  </div>
                </div>
              )}
              {result && (
                <div
                  className="rounded-full border-4 border-[var(--on-background)] bg-[var(--secondary)] bg-opacity-20 flex items-center justify-center transition-all duration-500 ease-out relative"
                  style={{ width: circleSize, height: circleSize, boxShadow: "8px 8px 0px 0px rgba(0,0,0,0.1)" }}
                >
                  <div className="absolute w-0.5 h-1/2 bg-[var(--on-background)] top-0 left-1/2 origin-bottom rotate-90 transform">
                    <div className="absolute top-0 -left-3 text-xs font-['JetBrains_Mono'] font-bold bg-[var(--on-background)] text-white px-1">r</div>
                  </div>
                  <div className="w-3 h-3 bg-[var(--on-background)] rounded-full"></div>
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 font-['JetBrains_Mono'] text-xs bg-[var(--primary-container)] border-2 border-[var(--on-background)] px-2 py-1 neobrutal-shadow-sm whitespace-nowrap">
                    r = {fmt(result.r)} cm
                  </div>
                </div>
              )}
            </div>

            {result && (
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Jari-jari", symbol: "r", value: fmt(result.r), unit: "cm", color: "bg-[var(--primary-container)]",
                    svg: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/></svg> },
                  { label: "Diameter", symbol: "d", value: fmt(result.d), unit: "cm", color: "bg-[var(--tertiary-container)]",
                    svg: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/><path d="M4 11h16v2H4z"/></svg> },
                  { label: "Keliling", symbol: "K", value: fmt(result.K), unit: "cm", color: "bg-[var(--secondary-fixed)]",
                    svg: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/></svg> },
                  { label: "Luas", symbol: "L", value: fmt(result.L), unit: "cm²", color: "bg-[var(--on-background)] text-white",
                    svg: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg> },
                ].map((item) => (
                  <div key={item.symbol} className={`${item.color} border-4 border-[var(--on-background)] neobrutal-shadow p-5 flex flex-col gap-2`}>
                    <div className="flex justify-between items-center">
                      <span className={`font-['JetBrains_Mono'] text-xs uppercase tracking-wider ${item.symbol === "L" ? "opacity-70" : "text-[var(--on-surface-variant)]"}`}>{item.label}</span>
                      {item.svg}
                    </div>
                    <div className="font-['Space_Grotesk'] text-3xl font-bold">{item.value}</div>
                    <div className="font-['JetBrains_Mono'] text-sm opacity-70">{item.symbol} = {item.value} {item.unit}</div>
                  </div>
                ))}
              </div>
            )}

            {result && (
              <div className="border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg p-6">
                <h3 className="font-['Space_Grotesk'] text-xl font-bold uppercase mb-4 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
                  Langkah-langkah
                </h3>
                <div className="space-y-3 font-['JetBrains_Mono'] text-sm">
                  {[
                    { step: 1, text: <>Diketahui r = <strong>{fmt(result.r)}</strong> cm</> },
                    { step: 2, text: <>Keliling K = 2 × π × r = 2 × 3,14159 × {fmt(result.r)} = <strong>{fmt(result.K)} cm</strong></> },
                    { step: 3, text: <>Luas L = π × r² = 3,14159 × {fmt(result.r)}² = <strong>{fmt(result.L)} cm²</strong></> },
                    { step: 4, text: <>Diameter d = 2 × r = 2 × {fmt(result.r)} = <strong>{fmt(result.d)} cm</strong></> },
                  ].map(({ step, text }) => (
                    <div key={step} className="flex gap-3 items-start">
                      <span className="w-6 h-6 bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold shrink-0">{step}</span>
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===== MODE: GSPL / GSPD ===== */}
      {(mode === "gspl" || mode === "gspd") && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Input Card */}
            <div className="bg-white border-4 border-[var(--on-background)] neobrutal-shadow-lg p-8 relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-full h-2 ${mode === "gspl" ? "bg-[var(--tertiary)]" : "bg-[var(--secondary)]"}`}></div>
              <h3 className="font-['Space_Grotesk'] text-2xl font-bold mb-6">
                {mode === "gspl" ? "Garis Singgung Persekutuan Luar" : "Garis Singgung Persekutuan Dalam"}
              </h3>

              <div className="flex flex-col gap-4">
                {[
                  { id: "gsP", label: "Jarak Antar Pusat (P)", val: gsP, set: setGsP, placeholder: "0.00" },
                  { id: "gsR", label: "Jari-jari Besar", val: gsR, set: setGsR, placeholder: "0.00" },
                  { id: "gsR2", label: "Jari-jari Kecil", val: gsR2, set: setGsR2, placeholder: "0.00" },
                ].map((field) => (
                  <div key={field.id}>
                    <label className="block font-['Space_Grotesk'] text-sm font-bold mb-2 uppercase text-[var(--on-surface-variant)]">{field.label}</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={field.val}
                        onChange={(e) => { field.set(e.target.value); setGsResult(null); setGsError(""); }}
                        onKeyDown={(e) => e.key === "Enter" && calculateGS()}
                        placeholder={field.placeholder}
                        className="w-full p-4 text-2xl font-['JetBrains_Mono'] border-4 border-[var(--on-background)] focus:outline-none focus:bg-[var(--primary-container)] transition-colors"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 font-['Space_Grotesk'] text-[var(--on-surface-variant)] opacity-50 text-sm">cm</span>
                    </div>
                  </div>
                ))}

                {gsError && (
                  <div className="border-4 border-[var(--error)] bg-[var(--error-container)] p-3 font-['JetBrains_Mono'] text-sm text-[var(--error)]">
                    {gsError}
                  </div>
                )}

                <button onClick={calculateGS} className="w-full py-5 bg-[var(--primary-container)] border-4 border-[var(--on-background)] neobrutal-shadow font-['Space_Grotesk'] text-xl font-bold uppercase tracking-tight active-press hover-lift transition-all mt-2">
                  Hitung Sekarang
                </button>
                {gsResult && (
                  <button onClick={resetGS} className="w-full py-3 bg-white border-4 border-[var(--on-background)] neobrutal-shadow-sm font-['Space_Grotesk'] text-base font-bold uppercase active-press hover-lift transition-all">
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Rumus */}
            <div className="border-4 border-dashed border-[var(--on-background)] p-6 bg-[var(--surface-container)]">
              <h3 className="font-['Space_Grotesk'] text-base font-bold mb-4 text-[var(--secondary)] uppercase">Rumus</h3>
              <div className="space-y-3 font-['JetBrains_Mono'] text-[var(--on-surface-variant)]">
                {(mode === "gspl" ? [
                  { label: "Panjang GSPL (l)", formula: "√(p² − (R − r)²)" },
                  { label: "p", formula: "Jarak antar pusat" },
                  { label: "R", formula: "Jari-jari lingkaran besar" },
                  { label: "r", formula: "Jari-jari lingkaran kecil" },
                ] : [
                  { label: "Panjang GSPD (d)", formula: "√(p² − (R + r)²)" },
                  { label: "p", formula: "Jarak antar pusat" },
                  { label: "R", formula: "Jari-jari lingkaran besar" },
                  { label: "r", formula: "Jari-jari lingkaran kecil" },
                ]).map((f) => (
                  <div key={f.label} className="flex justify-between items-center border-b-2 border-[var(--outline-variant)] pb-2">
                    <span className="text-sm">{f.label}</span>
                    <span className="font-bold text-sm">{f.formula}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-7 space-y-6">
            {/* Visualisasi SVG */}
            <div className="bg-white border-4 border-[var(--on-background)] neobrutal-shadow-lg min-h-[360px] flex items-center justify-center p-8 relative overflow-hidden">
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <div className={`${mode === "gspl" ? "bg-[var(--tertiary-container)] text-[var(--on-tertiary-container)]" : "bg-[var(--secondary-container)] text-white"} border-2 border-[var(--on-background)] px-3 py-1 font-['JetBrains_Mono'] text-xs font-bold neobrutal-shadow-sm`}>
                  {mode === "gspl" ? "GSPL" : "GSPD"}
                </div>
              </div>

              {mode === "gspl" ? (
                <svg viewBox="0 0 400 220" className="w-full max-w-sm" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="110" cy="110" r="75" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
                  <circle cx="300" cy="110" r="42" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
                  {/* GSPL lines */}
                  <line x1="65" y1="35" x2="295" y2="68" stroke="#626200" strokeWidth="2.5" strokeDasharray="6,3"/>
                  <line x1="65" y1="185" x2="295" y2="152" stroke="#626200" strokeWidth="2.5" strokeDasharray="6,3"/>
                  {/* center line */}
                  <line x1="110" y1="110" x2="300" y2="110" stroke="#a900a9" strokeWidth="2" strokeDasharray="4,2"/>
                  <circle cx="110" cy="110" r="4" fill="#1b1b1b"/>
                  <circle cx="300" cy="110" r="4" fill="#1b1b1b"/>
                  <text x="185" y="103" fontFamily="JetBrains Mono" fontSize="12" fill="#a900a9">p</text>
                  <text x="90" y="114" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">O₁</text>
                  <text x="282" y="114" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">O₂</text>
                  <text x="30" y="114" fontFamily="JetBrains Mono" fontSize="10" fill="#626200">R</text>
                  <text x="346" y="114" fontFamily="JetBrains Mono" fontSize="10" fill="#626200">r</text>
                  <text x="155" y="58" fontFamily="JetBrains Mono" fontSize="10" fill="#626200">l</text>
                </svg>
              ) : (
                <svg viewBox="0 0 400 220" className="w-full max-w-sm" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="110" cy="110" r="75" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
                  <circle cx="300" cy="110" r="42" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
                  {/* GSPD lines (crossing) */}
                  <line x1="55" y1="40" x2="340" y2="170" stroke="#a900a9" strokeWidth="2.5" strokeDasharray="6,3"/>
                  <line x1="55" y1="180" x2="340" y2="50" stroke="#a900a9" strokeWidth="2.5" strokeDasharray="6,3"/>
                  {/* center line */}
                  <line x1="110" y1="110" x2="300" y2="110" stroke="#626200" strokeWidth="2" strokeDasharray="4,2"/>
                  <circle cx="110" cy="110" r="4" fill="#1b1b1b"/>
                  <circle cx="300" cy="110" r="4" fill="#1b1b1b"/>
                  <text x="185" y="103" fontFamily="JetBrains Mono" fontSize="12" fill="#626200">p</text>
                  <text x="90" y="114" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">O₁</text>
                  <text x="282" y="114" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">O₂</text>
                  <text x="30" y="114" fontFamily="JetBrains Mono" fontSize="10" fill="#626200">R</text>
                  <text x="346" y="114" fontFamily="JetBrains Mono" fontSize="10" fill="#626200">r</text>
                  <text x="175" y="148" fontFamily="JetBrains Mono" fontSize="10" fill="#a900a9">d</text>
                </svg>
              )}
            </div>

            {/* Result */}
            {gsResult && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Jarak Pusat", symbol: "p", value: fmt(gsResult.p), unit: "cm", color: "bg-[var(--primary-container)]" },
                    { label: "Jari-jari Besar", symbol: "R", value: fmt(gsResult.R), unit: "cm", color: "bg-[var(--tertiary-container)]" },
                    { label: "Jari-jari Kecil", symbol: "r", value: fmt(gsResult.r), unit: "cm", color: "bg-[var(--secondary-fixed)]" },
                    {
                      label: mode === "gspl" ? "Panjang GSPL" : "Panjang GSPD",
                      symbol: mode === "gspl" ? "l" : "d",
                      value: fmt(gsResult.l),
                      unit: "cm",
                      color: "bg-[var(--on-background)] text-white"
                    },
                  ].map((item) => (
                    <div key={item.symbol} className={`${item.color} border-4 border-[var(--on-background)] neobrutal-shadow p-5 flex flex-col gap-2`}>
                      <span className={`font-['JetBrains_Mono'] text-xs uppercase tracking-wider ${item.symbol === "l" || item.symbol === "d" ? "opacity-70" : "text-[var(--on-surface-variant)]"}`}>{item.label}</span>
                      <div className="font-['Space_Grotesk'] text-3xl font-bold">{item.value}</div>
                      <div className="font-['JetBrains_Mono'] text-sm opacity-70">{item.symbol} = {item.value} {item.unit}</div>
                    </div>
                  ))}
                </div>

                {/* Langkah-langkah */}
                <div className="border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg p-6">
                  <h3 className="font-['Space_Grotesk'] text-xl font-bold uppercase mb-4 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
                    Langkah-langkah
                  </h3>
                  <div className="space-y-3 font-['JetBrains_Mono'] text-sm">
                    {mode === "gspl" ? <>
                      <div className="flex gap-3 items-start">
                        <span className="w-6 h-6 bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold shrink-0">1</span>
                        <p>Diketahui p = <strong>{fmt(gsResult.p)}</strong> cm, R = <strong>{fmt(gsResult.R)}</strong> cm, r = <strong>{fmt(gsResult.r)}</strong> cm</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <span className="w-6 h-6 bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold shrink-0">2</span>
                        <p>Gunakan rumus GSPL: l = √(p² − (R − r)²)</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <span className="w-6 h-6 bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold shrink-0">3</span>
                        <p>l = √({fmt(gsResult.p)}² − ({fmt(gsResult.R)} − {fmt(gsResult.r)})²) = √({fmt(gsResult.p * gsResult.p)} − {fmt((gsResult.R - gsResult.r) ** 2)})</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <span className="w-6 h-6 bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold shrink-0">4</span>
                        <p>l = √{fmt(gsResult.p * gsResult.p - (gsResult.R - gsResult.r) ** 2)} = <strong>{fmt(gsResult.l)} cm</strong></p>
                      </div>
                    </> : <>
                      <div className="flex gap-3 items-start">
                        <span className="w-6 h-6 bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold shrink-0">1</span>
                        <p>Diketahui p = <strong>{fmt(gsResult.p)}</strong> cm, R = <strong>{fmt(gsResult.R)}</strong> cm, r = <strong>{fmt(gsResult.r)}</strong> cm</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <span className="w-6 h-6 bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold shrink-0">2</span>
                        <p>Gunakan rumus GSPD: d = √(p² − (R + r)²)</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <span className="w-6 h-6 bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold shrink-0">3</span>
                        <p>d = √({fmt(gsResult.p)}² − ({fmt(gsResult.R)} + {fmt(gsResult.r)})²) = √({fmt(gsResult.p * gsResult.p)} − {fmt((gsResult.R + gsResult.r) ** 2)})</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <span className="w-6 h-6 bg-[var(--primary)] text-white flex items-center justify-center text-xs font-bold shrink-0">4</span>
                        <p>d = √{fmt(gsResult.p * gsResult.p - (gsResult.R + gsResult.r) ** 2)} = <strong>{fmt(gsResult.l)} cm</strong></p>
                      </div>
                    </>}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
