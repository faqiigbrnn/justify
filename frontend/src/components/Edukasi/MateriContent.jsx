
import { BookOpen, BookText, Lightbulb, X } from "lucide-react";

export default function MateriContent({
  materi,
  step,
  onStepChange,
  onClose,
  onUnderstand,
}) {
  return (
    <section className="flex min-h-[calc(100vh-104px)] flex-col items-center bg-[#c4e6f2] px-3 py-6 sm:px-5 sm:py-8 md:px-6 md:py-10">
      {/* JUDUL MATERI */}
      <div className="mb-5 flex w-full max-w-3xl items-center gap-2 sm:mb-6 sm:gap-4 md:gap-5">
        <div className="h-px flex-1 bg-slate-300" />
        <h1 className="max-w-[75%] text-center text-sm font-medium text-[#075b91] sm:text-lg md:text-2xl">
          {materi.category}
        </h1>
        <div className="h-px flex-1 bg-slate-300" />
      </div>

      {/* KARTU MATERI */}
      <div className="w-full max-w-2xl rounded-xl border-2 border-[#075b91] bg-white px-3 pb-5 pt-3 shadow-[0_5px_5px_rgba(0,0,0,0.35)] sm:px-5 sm:pb-6 sm:pt-4 md:px-8 md:pb-8">
        <div className="mb-3 flex items-start justify-between gap-2 sm:mb-4">
          <span className="text-[10px] font-medium leading-relaxed text-slate-700 sm:text-xs">
            {materi.title}
          </span>

          <button
            onClick={onClose}
            aria-label="Tutup materi"
            className="shrink-0 rounded p-1 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* HALAMAN 1: PENGENALAN */}
        {step === 0 && (
          <div className="flex min-h-55 flex-col items-center justify-center px-1 py-4 text-center sm:min-h-65 sm:px-3">
            <div className="mb-4 flex h-28 w-32 items-center justify-center rounded-2xl bg-linear-to-br from-[#e9f6fb] to-white text-5xl sm:mb-5 sm:h-36 sm:w-44 sm:text-7xl">
              {materi.icon}
            </div>

            <h2 className="text-base font-medium leading-relaxed text-slate-950 sm:text-lg md:text-xl">
              {materi.question}
            </h2>
          </div>
        )}

        {/* HALAMAN 2: PENJELASAN */}
        {step === 1 && (
          <div className="py-1">
            <h2 className="mb-3 text-center text-base font-medium leading-relaxed text-slate-950 sm:mb-4 sm:text-lg md:text-xl">
              {materi.question}
            </h2>

            <div className="space-y-2 sm:space-y-2.5">
              <div className="flex items-start gap-2 rounded-md bg-[#bfdce8] px-3 py-3 sm:gap-3 sm:px-4 sm:py-3">
                <div className="mt-1 shrink-0 text-[#12619a]">
                  <BookOpen size={19} className="sm:h-5.5 sm:w-5.5" />
                </div>

                <div className="min-w-0">
                  <h3 className="mb-1 text-sm font-semibold text-slate-900 sm:text-lg">
                    Penjelasan
                  </h3>
                  <p className="whitespace-pre-line wrap-break-word text-xs leading-relaxed text-black sm:text-sm md:text-base">
                    {materi.explanation}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-md bg-[#bfdce8] px-3 py-3 sm:gap-3 sm:px-4 sm:py-3">
                <div className="mt-1 shrink-0 text-[#12619a]">
                  <BookText size={19} className="sm:h-5.5 sm:w-5.5" />
                </div>

                <div className="min-w-0">
                  <h3 className="mb-1 text-sm font-semibold text-slate-900 sm:text-lg">
                    Dasar Hukum
                  </h3>
                  <p className="whitespace-pre-line wrap-break-word text-xs leading-relaxed text-slate-800 sm:text-sm md:text-base">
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
            <h2 className="mb-4 text-center text-base font-semibold text-[#075b91] sm:mb-5 sm:text-lg md:text-xl">
              Rangkuman Belajar (3/3)
            </h2>

            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-start gap-2 rounded-md border border-[#bfdce8] bg-white px-3 py-3 sm:gap-3 sm:px-4 sm:py-4">
                <div className="mt-1 shrink-0 text-[#12619a]">
                  <BookOpen size={19} className="sm:h-5.5 sm:w-5.5" />
                </div>

                <div className="min-w-0">
                  <h3 className="mb-1 text-sm font-semibold text-slate-900 sm:mb-2 sm:text-lg">
                    Ringkasan Materi
                  </h3>
                  <p className="whitespace-pre-line wrap-break-word text-xs leading-relaxed text-slate-800 sm:text-sm md:text-base">
                    {materi.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-md border border-[#bfdce8] bg-white px-3 py-3 sm:gap-3 sm:px-4 sm:py-4">
                <div className="mt-1 shrink-0 text-amber-500">
                  <Lightbulb size={19} className="sm:h-5.5 sm:w-5.5" />
                </div>

                <div className="min-w-0">
                  <h3 className="mb-1 text-sm font-semibold text-slate-900 sm:mb-2">
                    Contoh Sehari-hari
                  </h3>
                  <p className="whitespace-pre-line wrap-break-word text-xs leading-relaxed text-slate-800 sm:text-sm md:text-base">
                    {materi.example}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* TOMBOL NAVIGASI */}
      <div className="mt-4 flex w-full max-w-xl items-center justify-between gap-2 sm:mt-5 sm:gap-3">
        <button
          onClick={() => onStepChange(Math.max(0, step - 1))}
          disabled={step === 0}
          className="cursor-pointer rounded-md border border-[#126b9f] bg-[#b8ddec] px-2.5 py-2 text-[10px] font-medium text-[#064e7b] shadow-sm disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:py-1.5 sm:text-xs"
        >
          ‹ Previous
        </button>

        <span className="shrink-0 rounded-md border-2 border-black bg-[#303030] px-3 py-1 text-[10px] text-white sm:py-0.5 sm:text-xs">
          {step + 1} / 3
        </span>

        {step < 2 ? (
          <button
            onClick={() => onStepChange(step + 1)}
            className="cursor-pointer rounded-md border border-[#075b91] bg-[#a9d8ee] px-2.5 py-2 text-[10px] font-semibold text-slate-900 shadow-sm hover:bg-[#8bc8e2] sm:px-4 sm:py-1.5 sm:text-xs"
          >
            Next ›
          </button>
        ) : (
          <button
            onClick={onUnderstand}
            className="cursor-pointer rounded-md border border-[#075b91] bg-[#a9d8ee] px-2.5 py-2 text-[10px] font-semibold text-slate-900 shadow-sm hover:bg-[#8bc8e2] sm:px-4 sm:py-1.5 sm:text-xs"
          >
            Next Card ›
          </button>
        )}
      </div>
    </section>
  );
}
