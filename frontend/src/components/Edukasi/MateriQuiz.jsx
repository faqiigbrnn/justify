
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const quizData = {
  "pengertian-perikatan": [
    {
      question: "Apa yang dimaksud dengan hukum perikatan?",
      options: [
        "Hubungan hukum yang melahirkan hak dan kewajiban",
        "Hubungan sosial tanpa akibat hukum",
        "Aturan mengenai tindak pidana",
        "Hubungan antara pemerintah dan masyarakat",
      ],
      answer: 0,
    },
    {
      question: "Dalam perikatan, pihak yang berhak menuntut prestasi disebut ...",
      options: ["Debitur", "Kreditur", "Saksi", "Notaris"],
      answer: 1,
    },
    {
      question: "Apa yang menjadi dasar hubungan dalam hukum perikatan?",
      options: [
        "Hubungan pertemanan",
        "Kebiasaan masyarakat saja",
        "Hak dan kewajiban para pihak",
        "Keputusan sepihak",
      ],
      answer: 2,
    },
  ],

  "sumber-perikatan": [
    {
      question: "Menurut Pasal 1233 KUH Perdata, perikatan lahir karena ...",
      options: [
        "Persetujuan atau undang-undang",
        "Kebiasaan atau adat saja",
        "Keputusan pengadilan saja",
        "Hubungan keluarga",
      ],
      answer: 0,
    },
    {
      question: "Berapa sumber utama lahirnya perikatan?",
      options: ["Satu", "Dua", "Tiga", "Empat"],
      answer: 1,
    },
    {
      question: "Contoh perikatan yang lahir karena persetujuan adalah ...",
      options: [
        "Kewajiban mengganti kerugian akibat perbuatan melawan hukum",
        "Kewajiban membayar pajak",
        "Kesepakatan sewa rumah",
        "Kewajiban menaati peraturan lalu lintas",
      ],
      answer: 2,
    },
  ],

  "subjek-perikatan": [
    {
      question: "Apa yang dimaksud dengan subjek perikatan?",
      options: [
        "Objek yang diperjualbelikan",
        "Pihak-pihak yang terlibat dalam hubungan hukum",
        "Tempat terjadinya perjanjian",
        "Aturan yang mengatur perikatan",
      ],
      answer: 1,
    },
    {
      question: "Pihak yang berhak menuntut prestasi disebut ...",
      options: ["Debitur", "Kreditur", "Penjamin", "Saksi"],
      answer: 1,
    },
    {
      question: "Pihak yang wajib memenuhi prestasi disebut ...",
      options: ["Kreditur", "Notaris", "Debitur", "Mediator"],
      answer: 2,
    },
  ],

  "pengertian-prestasi": [
    {
      question: "Apa yang dimaksud dengan prestasi dalam perikatan?",
      options: [
        "Sesuatu yang wajib dipenuhi oleh debitur",
        "Keuntungan yang diperoleh kreditur",
        "Sanksi atas pelanggaran hukum",
        "Bukti tertulis suatu perjanjian",
      ],
      answer: 0,
    },
    {
      question: "Menurut Pasal 1234 KUH Perdata, prestasi dapat berupa ...",
      options: [
        "Memberikan sesuatu saja",
        "Melakukan sesuatu saja",
        "Tidak melakukan sesuatu saja",
        "Memberikan, melakukan, atau tidak melakukan sesuatu",
      ],
      answer: 3,
    },
    {
      question: "Contoh prestasi berupa melakukan sesuatu adalah ...",
      options: [
        "Membayar utang",
        "Penjahit membuat seragam sesuai kesepakatan",
        "Tidak membangun bangunan di area tertentu",
        "Menerima pembayaran",
      ],
      answer: 1,
    },
  ],
};

export default function MateriQuiz({ materi, onFinish }) {
  const questions = quizData[materi.id] || [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  if (questions.length === 0) {
    return (
      <div className="flex min-h-[calc(100vh-104px)] items-center justify-center bg-[#c4e6f2] p-8 text-center">
        <div className="rounded-xl bg-white p-8 text-slate-700 shadow">
          Soal kuis untuk materi ini belum tersedia.
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];
  const isLastQuestion = currentQuestion === questions.length - 1;

  const handleFinish = () => {
    const correctAnswers = questions.filter(
      (item, index) => selectedAnswers[index] === item.answer
    ).length;

    const topicsToReview = questions
      .filter((item, index) => selectedAnswers[index] !== item.answer)
      .map((item) => item.question);

    onFinish({
      totalQuestions: questions.length,
      correctAnswers,
      topicsToReview,
    });
  };

  return (
    <section className="flex min-h-[calc(100vh-104px)] flex-col items-center bg-[#c4e6f2] px-4 py-10">
      <div className="w-full max-w-2xl rounded-xl border-2 border-[#075b91] bg-white px-5 py-7 shadow-[0_5px_5px_rgba(0,0,0,0.25)] md:px-8 md:py-9">

        {/* JUDUL */}
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#075b91]">
            Materi Quiz
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Uji pemahamanmu setelah mempelajari materi.
          </p>
        </div>

        {/* PROGRESS */}
        <div className="mt-8">
          <div className="mb-2 flex justify-between text-xs font-semibold text-slate-600">
            <span>
              Pertanyaan {currentQuestion + 1} dari {questions.length}
            </span>

            <span>
              {Math.round(
                ((currentQuestion + 1) / questions.length) * 100
              )}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-[#dceaf0]">
            <div
              className="h-full rounded-full bg-[#258BD1] transition-all duration-300"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* PERTANYAAN */}
        <div className="mt-8">
          <div className="mb-5 rounded-lg bg-[#e8f5fa] px-4 py-5">
            <p className="mb-2 text-xs font-semibold text-[#12619a]">
              PERTANYAAN {currentQuestion + 1}
            </p>

            <h2 className="text-base font-semibold leading-relaxed text-slate-900 md:text-lg">
              {question.question}
            </h2>
          </div>

          {/* PILIHAN JAWABAN */}
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;

              return (
                <button
                  key={index}
                  onClick={() =>
                    setSelectedAnswers((previous) => ({
                      ...previous,
                      [currentQuestion]: index,
                    }))
                  }
                  className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition ${
                    isSelected
                      ? "border-2 border-[#258BD1] bg-[#e5f4fc] text-[#075b91]"
                      : "border-[#bfdce8] bg-white text-slate-700 hover:bg-[#f0f8fb]"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      isSelected
                        ? "bg-[#258BD1] text-white"
                        : "bg-[#e3f3f8] text-[#075b91]"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span className="leading-relaxed">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* NAVIGASI */}
        <div className="mt-9 flex items-center justify-between gap-3">
          <button
            onClick={() =>
              setCurrentQuestion((previous) => previous - 1)
            }
            disabled={currentQuestion === 0}
            className="flex items-center gap-1 rounded-md border border-[#126b9f] bg-[#b8ddec] px-4 py-2.5 text-xs font-semibold text-[#064e7b] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={17} />
            Previous
          </button>

          {isLastQuestion ? (
            <button
              onClick={handleFinish}
              disabled={selectedAnswer === undefined}
              className="rounded-md border border-[#075b91] bg-[#075b91] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#06466e] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Lihat Hasil
            </button>
          ) : (
            <button
              onClick={() =>
                setCurrentQuestion((previous) => previous + 1)
              }
              disabled={selectedAnswer === undefined}
              className="flex items-center gap-1 rounded-md border border-[#075b91] bg-[#a9d8ee] px-5 py-2.5 text-xs font-semibold text-slate-900 transition hover:bg-[#8bc8e2] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={17} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
