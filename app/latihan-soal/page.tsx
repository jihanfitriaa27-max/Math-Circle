"use client";
import { useState } from "react";
import Link from "next/link";

interface Question {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  diagram?: "circle_r" | "circle_d" | "two_circles" | "sector";
  diagramLabel?: string;
}

const questions: Question[] = [
  {
    id: 1,
    topic: "KELILING LINGKARAN",
    question: "Hitunglah keliling lingkaran yang memiliki jari-jari 7 cm! (Gunakan π = 22/7)",
    options: ["22 cm", "44 cm", "88 cm", "154 cm"],
    correctIndex: 1,
    explanation: "K = 2 × π × r = 2 × (22/7) × 7 = 2 × 22 = 44 cm",
    diagram: "circle_r",
    diagramLabel: "r = 7 cm",
  },
  {
    id: 2,
    topic: "LUAS LINGKARAN",
    question: "Hitunglah luas lingkaran yang memiliki jari-jari 14 cm! (Gunakan π = 22/7)",
    options: ["88 cm²", "176 cm²", "616 cm²", "1232 cm²"],
    correctIndex: 2,
    explanation: "L = π × r² = (22/7) × 14² = (22/7) × 196 = 22 × 28 = 616 cm²",
    diagram: "circle_r",
    diagramLabel: "r = 14 cm",
  },
  {
    id: 3,
    topic: "DIAMETER & JARI-JARI",
    question: "Sebuah lingkaran memiliki diameter 20 cm. Berapakah jari-jari lingkaran tersebut?",
    options: ["5 cm", "10 cm", "20 cm", "40 cm"],
    correctIndex: 1,
    explanation: "r = d / 2 = 20 / 2 = 10 cm",
    diagram: "circle_d",
    diagramLabel: "d = 20 cm",
  },
  {
    id: 4,
    topic: "KELILING DARI DIAMETER",
    question: "Hitunglah keliling lingkaran yang memiliki diameter 10 cm! (Gunakan π = 3,14)",
    options: ["15,7 cm", "31,4 cm", "62,8 cm", "78,5 cm"],
    correctIndex: 1,
    explanation: "K = π × d = 3,14 × 10 = 31,4 cm",
    diagram: "circle_d",
    diagramLabel: "d = 10 cm",
  },
  {
    id: 5,
    topic: "UNSUR LINGKARAN",
    question: "Garis yang menghubungkan dua titik pada keliling lingkaran tanpa melewati titik pusat disebut...",
    options: ["Jari-jari", "Diameter", "Tali Busur", "Apotema"],
    correctIndex: 2,
    explanation: "Tali busur (chord) adalah ruas garis yang menghubungkan dua titik pada keliling lingkaran tanpa harus melewati titik pusat.",
  },
  {
    id: 6,
    topic: "JARI-JARI DARI LUAS",
    question: "Diketahui luas lingkaran adalah 154 cm². Berapakah jari-jari lingkaran tersebut? (Gunakan π = 22/7)",
    options: ["5 cm", "7 cm", "11 cm", "14 cm"],
    correctIndex: 1,
    explanation: "L = π × r² → 154 = (22/7) × r² → r² = 154 × 7/22 = 49 → r = 7 cm",
    diagram: "circle_r",
    diagramLabel: "L = 154 cm²",
  },
  {
    id: 7,
    topic: "PANJANG BUSUR",
    question: "Sebuah lingkaran memiliki jari-jari 14 cm dan sudut pusat 90°. Hitunglah panjang busurnya! (Gunakan π = 22/7)",
    options: ["11 cm", "22 cm", "44 cm", "88 cm"],
    correctIndex: 1,
    explanation: "l = (α/360°) × 2πr = (90/360) × 2 × (22/7) × 14 = (1/4) × 88 = 22 cm",
    diagram: "sector",
    diagramLabel: "r=14 cm, α=90°",
  },
  {
    id: 8,
    topic: "LUAS JURING",
    question: "Sebuah lingkaran memiliki jari-jari 21 cm dan sudut pusat 60°. Hitunglah luas juringnya! (Gunakan π = 22/7)",
    options: ["77 cm²", "154 cm²", "231 cm²", "462 cm²"],
    correctIndex: 2,
    explanation: "L = (α/360°) × πr² = (60/360) × (22/7) × 441 = (1/6) × 1386 = 231 cm²",
    diagram: "sector",
    diagramLabel: "r=21 cm, α=60°",
  },
  {
    id: 9,
    topic: "SUDUT PUSAT & KELILING",
    question: "Diketahui sudut pusat AOB = 80°. Berapakah besar sudut keliling ACB yang menghadap busur AB yang sama?",
    options: ["20°", "40°", "80°", "160°"],
    correctIndex: 1,
    explanation: "Sudut keliling = ½ × sudut pusat = ½ × 80° = 40°",
  },
  {
    id: 10,
    topic: "GSPL",
    question: "Dua lingkaran memiliki jari-jari R = 5 cm dan r = 2 cm, jarak antar pusatnya 10 cm. Berapakah panjang GSPL?",
    options: ["√75 cm", "9 cm", "√91 cm", "10 cm"],
    correctIndex: 2,
    explanation: "l = √(p² - (R-r)²) = √(10² - (5-2)²) = √(100 - 9) = √91 cm",
    diagram: "two_circles",
    diagramLabel: "R=5, r=2, p=10",
  },
  {
    id: 11,
    topic: "GSPD",
    question: "Dua lingkaran dengan R = 6 cm, r = 2 cm, dan jarak antar pusat p = 10 cm. Hitunglah panjang GSPD!",
    options: ["6 cm", "8 cm", "10 cm", "√164 cm"],
    correctIndex: 0,
    explanation: "d = √(p² - (R+r)²) = √(10² - (6+2)²) = √(100 - 64) = √36 = 6 cm",
    diagram: "two_circles",
    diagramLabel: "R=6, r=2, p=10",
  },
  {
    id: 12,
    topic: "PERSAMAAN LINGKARAN",
    question: "Lingkaran berpusat di titik (3, -2) dengan jari-jari 5. Persamaan lingkaran tersebut adalah...",
    options: ["(x-3)² + (y+2)² = 25", "(x+3)² + (y-2)² = 25", "(x-3)² + (y-2)² = 25", "(x+3)² + (y+2)² = 25"],
    correctIndex: 0,
    explanation: "Pusat (a,b) = (3,-2), r = 5. Persamaan: (x-a)² + (y-b)² = r² → (x-3)² + (y-(-2))² = 25 → (x-3)² + (y+2)² = 25",
  },
  {
    id: 13,
    topic: "PERSAMAAN LINGKARAN",
    question: "Persamaan lingkaran x² + y² = 25 memiliki jari-jari...",
    options: ["5", "10", "25", "√25 = 5"],
    correctIndex: 0,
    explanation: "Dari x² + y² = r², maka r² = 25, sehingga r = √25 = 5",
  },
  {
    id: 14,
    topic: "KEDUDUKAN TITIK",
    question: "Tentukan kedudukan titik A(4, 3) terhadap lingkaran x² + y² = 20!",
    options: ["Di dalam lingkaran", "Pada lingkaran", "Di luar lingkaran", "Pusat lingkaran"],
    correctIndex: 2,
    explanation: "Substitusi: 4² + 3² = 16 + 9 = 25. Karena 25 > 20 (nilai r²), maka titik A(4,3) berada di luar lingkaran.",
  },
  {
    id: 15,
    topic: "PERSAMAAN GARIS SINGGUNG",
    question: "Persamaan garis singgung lingkaran x² + y² = 25 di titik (3, 4) adalah...",
    options: ["3x + 4y = 25", "4x + 3y = 25", "3x - 4y = 25", "x + y = 25"],
    correctIndex: 0,
    explanation: "Garis singgung di titik (x₁,y₁) pada x²+y²=r² adalah x₁x + y₁y = r². Substitusi (3,4): 3x + 4y = 25",
  },
];

function CircleDiagram({ type, label }: { type?: string; label?: string }) {
  if (!type) return null;

  if (type === "circle_r") {
    return (
      <div className="w-full h-48 bg-white border-2 border-dashed border-[var(--on-background)] flex items-center justify-center relative">
        <div className="w-36 h-36 rounded-full border-4 border-[var(--on-background)] bg-[var(--secondary-container)] bg-opacity-20 flex items-center justify-center relative">
          <div className="absolute w-18 h-0.5 bg-[var(--on-background)] left-1/2 top-1/2 -translate-y-1/2" style={{ width: "50%" }}></div>
          <div className="w-3 h-3 bg-[var(--on-background)] rounded-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          {label && (
            <div className="absolute top-1/3 left-2/3 font-['JetBrains_Mono'] text-xs bg-[var(--primary-container)] border border-[var(--on-background)] px-1">
              {label}
            </div>
          )}
        </div>
        <div className="absolute bottom-2 right-2 bg-[var(--primary-container)] border-2 border-[var(--on-background)] px-2 py-1 font-['JetBrains_Mono'] text-xs">
          DIAGRAM
        </div>
      </div>
    );
  }

  if (type === "circle_d") {
    return (
      <div className="w-full h-48 bg-white border-2 border-dashed border-[var(--on-background)] flex items-center justify-center relative">
        <div className="w-36 h-36 rounded-full border-4 border-[var(--on-background)] bg-[var(--tertiary-container)] flex items-center justify-center relative">
          <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-[var(--secondary)] -translate-y-1/2"></div>
          <div className="w-3 h-3 bg-[var(--on-background)] rounded-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          {label && (
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-['JetBrains_Mono'] text-xs bg-[var(--secondary-container)] text-white border border-[var(--on-background)] px-2 py-0.5 whitespace-nowrap">
              {label}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (type === "two_circles") {
    return (
      <div className="w-full h-48 bg-white border-2 border-dashed border-[var(--on-background)] flex items-center justify-center relative">
        <svg viewBox="0 0 300 150" className="w-full max-w-xs" xmlns="http://www.w3.org/2000/svg">
          <circle cx="80" cy="75" r="45" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
          <circle cx="220" cy="75" r="25" fill="none" stroke="#1b1b1b" strokeWidth="3"/>
          <line x1="80" y1="75" x2="220" y2="75" stroke="#a900a9" strokeWidth="2" strokeDasharray="4,2"/>
          <circle cx="80" cy="75" r="3" fill="#1b1b1b"/>
          <circle cx="220" cy="75" r="3" fill="#1b1b1b"/>
          <text x="148" y="68" fontFamily="JetBrains Mono" fontSize="10" fill="#a900a9">p</text>
          <text x="60" y="78" fontFamily="JetBrains Mono" fontSize="9" fill="#626200">O₁</text>
          <text x="205" y="78" fontFamily="JetBrains Mono" fontSize="9" fill="#626200">O₂</text>
        </svg>
        {label && (
          <div className="absolute bottom-2 right-2 font-['JetBrains_Mono'] text-xs bg-[var(--primary-container)] border border-[var(--on-background)] px-2 py-0.5">
            {label}
          </div>
        )}
      </div>
    );
  }

  if (type === "sector") {
    return (
      <div className="w-full h-48 bg-white border-2 border-dashed border-[var(--on-background)] flex items-center justify-center relative">
        <svg viewBox="0 0 200 180" className="w-full max-w-xs" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="70" fill="none" stroke="#e0e0e0" strokeWidth="2"/>
          <path d="M 100 100 L 100 30 A 70 70 0 0 1 162 65 Z" fill="rgba(6,95,212,0.15)" stroke="#1b1b1b" strokeWidth="2"/>
          <circle cx="100" cy="100" r="4" fill="#1b1b1b"/>
          <path d="M 100 30 A 70 70 0 0 1 162 65" fill="none" stroke="#b5a400" strokeWidth="4"/>
          <text x="108" y="56" fontFamily="JetBrains Mono" fontSize="11" fill="#b5a400" fontWeight="bold">l</text>
          <text x="115" y="84" fontFamily="JetBrains Mono" fontSize="10" fill="#a900a9">α</text>
          <text x="62" y="78" fontFamily="JetBrains Mono" fontSize="10" fill="#1b1b1b">r</text>
        </svg>
        {label && (
          <div className="absolute bottom-2 right-2 font-['JetBrains_Mono'] text-xs bg-[var(--primary-container)] border border-[var(--on-background)] px-2 py-0.5">
            {label}
          </div>
        )}
      </div>
    );
  }

  return null;
}

type QuizState = "quiz" | "finished";

export default function LatihanSoalPage() {
  const [state, setState] = useState<QuizState>("quiz");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [showExplanation, setShowExplanation] = useState(false);

  const q = questions[current];
  const totalQ = questions.length;
  const progress = ((current) / totalQ) * 100;

  function selectAnswer(idx: number) {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const newAnswers = [...answers];
    newAnswers[current] = idx;
    setAnswers(newAnswers);
  }

  function next() {
    if (current < totalQ - 1) {
      setCurrent(current + 1);
      setSelected(null);
      setAnswered(false);
      setShowExplanation(false);
    } else {
      setState("finished");
    }
  }

  function prev() {
    if (current > 0) {
      setCurrent(current - 1);
      setSelected(answers[current - 1]);
      setAnswered(answers[current - 1] !== null);
      setShowExplanation(false);
    }
  }

  function restart() {
    setState("quiz");
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setAnswers(Array(questions.length).fill(null));
    setShowExplanation(false);
  }

  const score = answers.filter((a, i) => a === questions[i].correctIndex).length;
  const percentage = Math.round((score / totalQ) * 100);

  function getGrade(): { label: string; color: string; message: string } {
    if (percentage >= 90) return { label: String(percentage), color: "bg-[var(--tertiary-fixed)]", message: "Luar biasa! Kamu sudah menguasai materi lingkaran dengan sangat baik." };
    if (percentage >= 80) return { label: String(percentage), color: "bg-[var(--primary-container)]", message: "Hebat! Penguasaanmu terhadap materi lingkaran sangat baik." };
    if (percentage >= 70) return { label: String(percentage), color: "bg-[var(--secondary-fixed)]", message: "Bagus! Terus tingkatkan pemahamanmu tentang lingkaran." };
    if (percentage >= 60) return { label: String(percentage), color: "bg-[var(--tertiary-container)]", message: "Cukup. Pelajari kembali materi yang belum kamu kuasai." };
    return { label: String(percentage), color: "bg-[var(--error-container)]", message: "Jangan menyerah. Pelajari kembali seluruh materi lingkaran." };
  }

  if (state === "finished") {
    const grade = getGrade();
    return (
      <main className="max-w-[1440px] mx-auto px-4 md:px-16 py-12">
        <div className="max-w-2xl mx-auto">
          <div className={`${grade.color} border-4 border-[var(--on-background)] neobrutal-shadow-lg p-12 text-center mb-8`}>
            <h2 className="font-['Space_Grotesk'] text-5xl font-bold mb-2">Nilai Kamu</h2>
            <div className="font-['Space_Grotesk'] text-[100px] font-bold leading-none">{grade.label}<span className="text-5xl font-normal opacity-60">%</span></div>
            <div className="font-['JetBrains_Mono'] text-2xl mb-4 mt-2">{score} / {totalQ} soal benar</div>
            <p className="font-['Hanken_Grotesk'] text-xl">{grade.message}</p>
          </div>

          {/* Answer Summary */}
          <div className="border-4 border-[var(--on-background)] bg-white neobrutal-shadow-lg p-6 mb-8">
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold uppercase mb-6">Ringkasan Jawaban</h3>
            <div className="space-y-3">
              {questions.map((q, i) => {
                const userAns = answers[i];
                const isCorrect = userAns === q.correctIndex;
                return (
                  <div key={q.id} className={`flex items-start gap-4 p-4 border-2 ${isCorrect ? "border-[var(--tertiary)] bg-[var(--tertiary-container)]" : "border-[var(--error)] bg-[var(--error-container)]"}`}>
                    <span className={`w-8 h-8 flex items-center justify-center font-bold text-sm shrink-0 ${isCorrect ? "bg-[var(--tertiary)] text-white" : "bg-[var(--error)] text-white"}`}>
                      {isCorrect ? "✓" : "✗"}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-['Space_Grotesk'] font-bold text-sm mb-1">Soal {q.id}: {q.topic}</p>
                      <p className="font-['Hanken_Grotesk'] text-sm opacity-80 truncate">{q.question}</p>
                      {!isCorrect && (
                        <p className="font-['JetBrains_Mono'] text-xs mt-1 text-[var(--error)]">
                          Jawaban benar: {q.options[q.correctIndex]}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={restart}
              className="flex-1 py-5 bg-[var(--on-background)] text-white border-4 border-[var(--on-background)] neobrutal-shadow font-['Space_Grotesk'] text-xl font-bold uppercase active-press hover-lift transition-all"
            >
              Ulangi Latihan
            </button>
            <Link
              href="/materi"
              className="flex-1 py-5 bg-[var(--primary-container)] border-4 border-[var(--on-background)] neobrutal-shadow font-['Space_Grotesk'] text-xl font-bold uppercase active-press hover-lift transition-all text-center"
            >
              Pelajari Materi
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-[1440px] mx-auto px-4 md:px-16 py-12">
      <div className="flex flex-col gap-6">
        {/* Progress Header */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-end">
            <h2 className="font-['Space_Grotesk'] text-2xl font-bold">Latihan Soal Lingkaran</h2>
            <span className="font-['JetBrains_Mono'] text-sm bg-[var(--primary-container)] border-2 border-[var(--on-background)] px-3 py-1">
              Soal {current + 1} dari {totalQ}
            </span>
          </div>
          <div className="w-full h-5 bg-[var(--surface)] border-4 border-[var(--on-background)] neobrutal-shadow-sm overflow-hidden p-0.5">
            <div
              className="h-full bg-[var(--secondary)] border-r-2 border-[var(--on-background)] transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          {/* Dot indicators */}
          <div className="flex gap-2">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`h-2 flex-1 border border-[var(--on-background)] transition-all ${
                  answers[i] !== null
                    ? answers[i] === questions[i].correctIndex
                      ? "bg-[var(--tertiary)]"
                      : "bg-[var(--error)]"
                    : i === current
                    ? "bg-[var(--secondary)]"
                    : "bg-[var(--surface-container)]"
                }`}
              ></div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Left: Question */}
          <div className="w-full md:w-2/3 flex flex-col gap-6">
            <div className="bg-[var(--surface)] border-4 border-[var(--on-background)] neobrutal-shadow-lg overflow-hidden">
              <div className="bg-[var(--tertiary)] text-white p-4 border-b-4 border-[var(--on-background)] flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>
                <span className="font-['JetBrains_Mono'] text-sm">TOPIK: {q.topic}</span>
              </div>
              <div className="p-8 flex flex-col gap-6">
                <p className="font-['Space_Grotesk'] text-2xl md:text-3xl font-bold leading-snug">{q.question}</p>
                {q.diagram && <CircleDiagram type={q.diagram} label={q.diagramLabel} />}
              </div>
            </div>

            {/* Explanation */}
            {answered && (
              <div className={`border-4 border-[var(--on-background)] p-6 neobrutal-shadow ${selected === q.correctIndex ? "bg-[var(--tertiary-container)]" : "bg-[var(--error-container)]"}`}>
                <div className="flex items-center gap-2 mb-3">
                  {selected === q.correctIndex
                    ? <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="#006a6a"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14l-4-4 1.41-1.41L10 13.17l6.59-6.58L18 8l-8 8z"/></svg>
                    : <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="#ba1a1a"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/></svg>
                  }
                  <h4 className="font-['Space_Grotesk'] font-bold text-lg">{selected === q.correctIndex ? "Benar!" : "Salah"}</h4>
                </div>
                {selected !== q.correctIndex && (
                  <p className="font-['JetBrains_Mono'] text-sm mb-2">Jawaban benar: <strong>{q.options[q.correctIndex]}</strong></p>
                )}
                <p className="font-['Hanken_Grotesk'] text-base">
                  <strong>Penjelasan:</strong> {q.explanation}
                </p>
              </div>
            )}
          </div>

          {/* Right: Options */}
          <div className="w-full md:w-1/3 flex flex-col gap-4">
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold uppercase">Pilih Jawaban:</h3>
            {q.options.map((opt, i) => {
              let btnClass = "bg-white border-[var(--on-background)]";
              if (answered) {
                if (i === q.correctIndex) btnClass = "bg-[var(--tertiary-container)] border-[var(--tertiary)]";
                else if (i === selected && selected !== q.correctIndex) btnClass = "bg-[var(--error-container)] border-[var(--error)]";
              }

              return (
                <button
                  key={i}
                  onClick={() => selectAnswer(i)}
                  disabled={answered}
                  className={`group w-full ${btnClass} border-4 p-4 text-left neobrutal-shadow-sm ${!answered ? "hover-lift active-press" : ""} flex items-center gap-4 transition-all`}
                >
                  <span className={`w-10 h-10 border-2 border-[var(--on-background)] flex items-center justify-center font-['Space_Grotesk'] text-xl font-bold shrink-0 ${!answered ? "bg-[var(--surface-variant)] group-hover:bg-[var(--primary-container)]" : ""}`}>
                    {["A", "B", "C", "D"][i]}
                  </span>
                  <span className="font-['Hanken_Grotesk'] text-lg">{opt}</span>
                  {answered && i === q.correctIndex && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="ml-auto shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="#006a6a"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14l-4-4 1.41-1.41L10 13.17l6.59-6.58L18 8l-8 8z"/></svg>
                  )}
                  {answered && i === selected && selected !== q.correctIndex && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="ml-auto shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="#ba1a1a"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/></svg>
                  )}
                </button>
              );
            })}

            {/* Navigation */}
            <div className="mt-auto pt-6 flex gap-4">
              <button
                onClick={prev}
                disabled={current === 0}
                className={`flex-1 p-4 font-['Space_Grotesk'] text-lg font-bold border-4 border-[var(--on-background)] flex items-center justify-center gap-2 transition-all ${current === 0 ? "opacity-30 cursor-not-allowed bg-[var(--surface)]" : "bg-[var(--surface)] neobrutal-shadow-sm hover-lift active-press"}`}
              >
                <span className="font-bold">←</span>
                KEMBALI
              </button>
              <button
                onClick={next}
                disabled={!answered}
                className={`flex-1 p-4 font-['Space_Grotesk'] text-lg font-bold border-4 border-[var(--on-background)] flex items-center justify-center gap-2 transition-all ${!answered ? "opacity-30 cursor-not-allowed bg-[var(--surface)]" : "bg-[var(--primary-container)] neobrutal-shadow-sm hover-lift active-press"}`}
              >
                {current === totalQ - 1 ? "SELESAI" : "LANJUT"}
                <span className="font-bold">→</span>
              </button>
            </div>

            {/* Score so far */}
            <div className="border-4 border-[var(--on-background)] bg-[var(--surface-container)] p-4 neobrutal-shadow-sm">
              <p className="font-['JetBrains_Mono'] text-xs uppercase mb-2 text-[var(--on-surface-variant)]">Skor Sementara</p>
              <p className="font-['Space_Grotesk'] text-2xl font-bold">
                {answers.filter((a, i) => a === questions[i].correctIndex).length}
                <span className="text-[var(--on-surface-variant)] font-normal text-lg"> / {current + (answered ? 1 : 0)} dijawab</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
