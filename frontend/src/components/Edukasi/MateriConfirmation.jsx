
import { CheckCircle2, XCircle } from "lucide-react";

export default function MateriConfirmation({
  onUnderstand,
  onNotUnderstand,
}) {
  return (
    <section className="flex min-h-[calc(100vh-104px)] items-center justify-center bg-[#c4e6f2] px-3 py-6 sm:px-5 sm:py-10">
      <div className="w-full max-w-2xl rounded-xl border-2 border-[#075b91] bg-white px-4 py-7 text-center shadow-[0_5px_5px_rgba(0,0,0,0.25)] sm:px-8 sm:py-9 md:px-12 md:py-10">

        {/* ILUSTRASI */}
        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#e3f3f8] text-5xl sm:mb-6 sm:h-32 sm:w-32 sm:text-7xl">
          👩🏻‍🏫
        </div>

        {/* JUDUL */}
        <h2 className="text-lg font-semibold leading-relaxed text-[#075b91] sm:text-xl md:text-2xl">
          Bagaimana pemahamanmu terhadap materi ini?
        </h2>

        <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-slate-600 sm:mt-3 sm:text-sm">
          Pastikan kamu sudah memahami materi sebelum melanjutkan ke pembelajaran berikutnya.
        </p>

        {/* PILIHAN JAWABAN */}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">

          <button
            onClick={onUnderstand}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#075b91] bg-[#075b91] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#06466e] sm:w-auto sm:px-7 sm:py-3 sm:text-sm"
          >
            <CheckCircle2 size={17} className="sm:h-4.75 sm:w-4.75" />
            Sudah Paham
          </button>

          <button
            onClick={onNotUnderstand}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#075b91] bg-white px-5 py-2.5 text-xs font-semibold text-[#075b91] shadow-sm transition hover:bg-[#eaf6fb] sm:w-auto sm:px-7 sm:py-3 sm:text-sm"
          >
            <XCircle size={17} className="sm:h-4.75 sm:w-4.75" />
            Belum Paham
          </button>

        </div>
      </div>
    </section>
  );
}
