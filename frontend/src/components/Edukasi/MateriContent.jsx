
import { BookOpen, BookText, Lightbulb, X } from "lucide-react";

export default function MateriContent({
  materi,
  step,
  onStepChange,
  onClose,
  onUnderstand,
}) {
  return (
    <section className="flex min-h-[calc(100vh-104px)] flex-col items-center bg-[#c4e6f2] px-4 py-10">
      {/* JUDUL MATERI */}
      <div className="mb-6 flex w-full max-w-3xl items-center gap-5">
        <div className="h-px flex-1 bg-slate-300" />
        <h1 className="text-center text-lg font-medium text-[#075b91] md:text-2xl">
          {materi.category}
        </h1>
        <div className="h-px flex-1 bg-slate-300" />
      </div>

      {/* KARTU MATERI */}
      <div className="w-full max-w-2xl rounded-xl border-2 border-[#075b91] bg-white px-5 pb-6 pt-4 shadow-[0_5px_5px_rgba(0,0,0,0.35)] md:px-8 md:pb-8">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[11px] font-medium text-slate-700">
            {materi.title}
          </span>

          <button
            onClick={onClose}
            aria-label="Tutup materi"
            className="rounded p-1 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* HALAMAN 1: PENGENALAN */}
        {step === 0 && (
          <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
            <div className="mb-5 flex h-36 w-44 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e9f6fb] to-white text-7xl">
              {materi.icon}
            </div>

            <h2 className="text-lg font-medium text-slate-950 md:text-xl">
              {materi.question}
            </h2>
          </div>
        )}

        {/* HALAMAN 2: PENJELASAN */}
        {step === 1 && (
          <div className="py-1">
            <h2 className="mb-4 text-center text-lg font-medium text-slate-950 md:text-xl">
              {materi.question}
            </h2>

            <div className="space-y-2.5">
              <div className="flex items-start gap-3 rounded-md bg-[#bfdce8] px-4 py-3">
                <div className="mt-1 shrink-0 text-[#12619a]">
                  <BookOpen size={22} />
                </div>

                <div>
                  <h3 className="mb-1 text-sm font-semibold text-slate-900">
                    Penjelasan
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-800">
                    {materi.explanation}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-md bg-[#bfdce8] px-4 py-3">
                <div className="mt-1 shrink-0 text-[#12619a]">
                  <BookText size={22} />
                </div>

                <div>
                  <h3 className="mb-1 text-sm font-semibold text-slate-900">
                    Dasar Hukum
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-800">
                    {materi.legalBasis}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* HALAMAN 3: RANGKUMAN */}
        {step === 2 && (
          <div className="py-1">
            <h2 className="mb-5 text-center text-lg font-semibold text-[#075b91] md:text-xl">
              Rangkuman Belajar (3/3)
            </h2>

            <div className="space-y-3">
              <div className="flex items-start gap-3 rounded-md border border-[#bfdce8] bg-white px-4 py-4">
                <div className="mt-1 shrink-0 text-[#12619a]">
                  <BookOpen size={22} />
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-semibold text-slate-900">
                    Ringkasan Materi
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-800">
                    {materi.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-md border border-[#bfdce8] bg-white px-4 py-4">
                <div className="mt-1 shrink-0 text-amber-500">
                  <Lightbulb size={22} />
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-semibold text-slate-900">
                    Contoh Sehari-hari
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-800">
                    {materi.example}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* TOMBOL NAVIGASI */}
      <div className="mt-5 flex w-full max-w-xl items-center justify-between gap-3">
        <button
          onClick={() => onStepChange(Math.max(0, step - 1))}
          disabled={step === 0}
          className="rounded-md border border-[#126b9f] bg-[#b8ddec] px-4 py-1.5 text-xs font-medium text-[#064e7b] shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          ‹ Previous
        </button>

        <span className="rounded-md border-2 border-black bg-[#303030] px-3 py-0.5 text-xs text-white">
          {step + 1} / 3
        </span>

        {step < 2 ? (
          <button
            onClick={() => onStepChange(step + 1)}
            className="rounded-md border border-[#075b91] bg-[#a9d8ee] px-4 py-1.5 text-xs font-semibold text-slate-900 shadow-sm hover:bg-[#8bc8e2]"
          >
            Next ›
          </button>
        ) : (
          <button
            onClick={onUnderstand}
            className="rounded-md border border-[#075b91] bg-[#a9d8ee] px-4 py-1.5 text-xs font-semibold text-slate-900 shadow-sm hover:bg-[#8bc8e2]"
          >
            Next Card ›
          </button>
        )}
      </div>
    </section>
  );
}
