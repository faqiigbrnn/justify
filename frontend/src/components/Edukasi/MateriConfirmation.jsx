import { CheckCircle2, XCircle } from "lucide-react";

export default function MateriConfirmation({
  onUnderstand,
  onNotUnderstand,
}) {
  return (
    <section className="flex min-h-screen items-center justify-center bg-[#c4e6f2] px-4 py-10">
      <div className="w-full max-w-2xl rounded-xl border-2 border-[#075b91] bg-white px-6 py-10 text-center shadow-lg">

        <div className="mx-auto mb-6 flex h-36 w-36 items-center justify-center rounded-full bg-[#e3f3f8] text-7xl">
          👩🏻‍🏫
        </div>

        <h2 className="text-2xl font-semibold text-[#075b91]">
          Bagaimana pemahamanmu terhadap materi ini?
        </h2>

        <p className="mt-3 text-sm text-slate-600">
          Pastikan kamu sudah memahami materi sebelum melanjutkan ke pembelajaran berikutnya.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <button
            onClick={onUnderstand}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#075b91] px-6 py-3 text-white hover:bg-[#06466e]"
          >
            <CheckCircle2 size={18} />
            Sudah Paham
          </button>

          <button
            onClick={onNotUnderstand}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#075b91] px-6 py-3 text-[#075b91] hover:bg-blue-50"
          >
            <XCircle size={18} />
            Belum Paham
          </button>
        </div>

      </div>
    </section>
  );
}
