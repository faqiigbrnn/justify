
import { useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
} from "lucide-react";

export default function MateriResult({
  totalQuestions = 0,
  correctAnswers = 0,
  topicsToReview = [],
  onRetry,
  onNextMaterial,
}) {
  const navigate = useNavigate();

  const percentage =
    totalQuestions > 0
      ? Math.round((correctAnswers / totalQuestions) * 100)
      : 0;

  const notUnderstood = totalQuestions - correctAnswers;

  return (
    <div className="min-h-screen bg-[#D2EAF0] px-5 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-gray-800">
          Hasil Pembelajaran
        </h1>

        <p className="mt-2 text-center text-sm text-gray-500">
          Berikut hasil pemahamanmu terhadap materi.
        </p>

        <div className="my-8 flex justify-center">
          <div className="flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-[#258BD1]">
            <div className="text-center">
              <p className="text-4xl font-bold text-[#258BD1]">
                {percentage}%
              </p>
              <p className="text-xs text-gray-500">Pemahaman</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-green-50 p-5 text-center">
            <CheckCircle2 className="mx-auto text-green-600" size={28} />
            <p className="mt-2 text-2xl font-bold text-green-700">
              {correctAnswers}
            </p>
            <p className="text-sm text-gray-600">Dipahami</p>
          </div>

          <div className="rounded-xl bg-red-50 p-5 text-center">
            <XCircle className="mx-auto text-red-500" size={28} />
            <p className="mt-2 text-2xl font-bold text-red-600">
              {notUnderstood}
            </p>
            <p className="text-sm text-gray-600">Belum Dipahami</p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-800">
            Materi yang Perlu Dipelajari Kembali
          </h2>

          {topicsToReview.length > 0 ? (
            <ul className="mt-4 space-y-3">
              {topicsToReview.map((topic, index) => (
                <li
                  key={index}
                  className="rounded-lg bg-gray-50 px-4 py-3 text-sm text-gray-700"
                >
                  {topic}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-gray-500">
              Hebat! Tidak ada materi yang perlu diulang.
            </p>
          )}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={onRetry || (() => navigate(-1))}
            className="flex items-center gap-2 rounded-lg bg-[#258BD1] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D6FA5]"
          >
            <RotateCcw size={17} />
            Ulangi Materi
          </button>

          {onNextMaterial && (
            <button
              onClick={onNextMaterial}
              className="flex items-center gap-2 rounded-lg bg-[#167A62] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#12634F]"
            >
              Materi Selanjutnya
              <ArrowRight size={17} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
