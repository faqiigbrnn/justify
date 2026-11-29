
import { CheckCircle2, XCircle } from "lucide-react";

export default function MateriConfirmation({
  onUnderstand,
  onNotUnderstand,
}) {
  return (
    <section className="flex min-h-[calc(100vh-104px)] items-center justify-center bg-[#c4e6f2] px-4 py-10">
      <div className="w-full max-w-2xl rounded-xl border-2 border-[#075b91] bg-white px-6 py-10 text-center shadow-[0_5px_5px_rgba(0,0,0,0.25)] md:px-12">

        {/* ILUSTRASI */}
        <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-[#e3f3f8] text-7xl">
          👩🏻‍🏫
        </div>

        {/* JUDUL */}
        <h2 className="text-xl font-semibold leading-relaxed text-[#075b91] md:text-2xl">
          Bagaimana pemahamanmu terhadap materi ini?
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600">
          Pastikan kamu sudah memahami materi sebelum melanjutkan ke pembelajaran berikutnya.
        </p>

        {/* PILIHAN JAWABAN */}
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

          <button
            onClick={onUnderstand}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#075b91] bg-[#075b91] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#06466e]"
          >
            <CheckCircle2 size={19} />
            Sudah Paham
          </button>

          <button
            onClick={onNotUnderstand}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#075b91] bg-white px-7 py-3 text-sm font-semibold text-[#075b91] shadow-sm transition hover:bg-[#eaf6fb]"
          >
            <XCircle size={19} />
            Belum Paham
          </button>

        </div>
      </div>
    </section>
  );
}
