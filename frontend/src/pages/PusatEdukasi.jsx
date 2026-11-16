
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import { materiData } from "../data/materiData.jsx";
import { ArrowRight, BookOpen, Scale } from "lucide-react";

export default function PusatEdukasi() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#e8f3f7]">

        {/* Header */}
        <section className="bg-[#d9edf4] px-5 py-12 text-center">
          <div className="mx-auto max-w-3xl">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#0872aa] shadow-sm">
              <Scale size={30} />
            </div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#28769c]">
              Justify · Pusat Edukasi
            </p>

            <h1 className="text-3xl font-bold text-[#075b91]">
              Belajar Hukum Jadi Lebih Mudah
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
              Pelajari dasar-dasar hukum melalui materi singkat,
              contoh dalam kehidupan sehari-hari, dan kuis pemahaman.
            </p>

          </div>
        </section>

        {/* Daftar Materi */}
        <section className="mx-auto max-w-6xl px-5 py-12">

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-[#075b91]">
              Dasar-Dasar Hukum Perikatan
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Pilih materi yang ingin kamu pelajari.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {materiData.map((materi, index) => (
              <article
                key={materi.id}
                className="flex flex-col rounded-xl border border-[#c5dce6] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >

                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#e3f3f8] text-3xl">
                  {materi.icon}
                </div>

                <p className="text-xs font-semibold uppercase tracking-wide text-[#3983a6]">
                  Materi {index + 1}
                </p>

                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  {materi.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {materi.summary}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">

                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <BookOpen size={14} />
                    Materi Pembelajaran
                  </span>

                  <button
                    onClick={() =>
                      navigate(`/pusat-edukasi/${materi.id}`)
                    }
                    className="inline-flex items-center gap-2 rounded-md bg-[#0872aa] px-3 py-2 text-xs font-semibold text-white hover:bg-[#075b91]"
                  >
                    Pelajari
                    <ArrowRight size={14} />
                  </button>

                </div>

              </article>
            ))}

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
