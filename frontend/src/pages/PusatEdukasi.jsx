
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Scale,
  FileText,
  ShieldCheck,
  BookOpen,
  Handshake,
  AlertTriangle,
  GraduationCap,
} from "lucide-react";
import {
  heroEducationData,
  lawExplainedData,
  educationMaterials,
} from "../data/pusatedukasi";

function FallbackIcon({ type }) {
  const iconProps = {
    className:
      "w-8 h-8 sm:w-12 sm:h-12 text-[#247BB4] opacity-80 group-hover:scale-110 transition-transform duration-300",
    strokeWidth: 1.8,
  };

  switch (type) {
    case "scale":
      return <Scale {...iconProps} />;
    case "contract":
      return <FileText {...iconProps} />;
    case "shieldCheck":
      return <ShieldCheck {...iconProps} />;
    case "book":
      return <BookOpen {...iconProps} />;
    case "handshake":
      return <Handshake {...iconProps} />;
    case "alert":
      return <AlertTriangle {...iconProps} />;
    default:
      return <BookOpen {...iconProps} />;
  }
}

export default function PusatEdukasi() {
  const location = useLocation();
  const basePath = location.pathname.startsWith("/beranda")
    ? "/beranda/pusat-edukasi"
    : "/pusat-edukasi";

  return (
    <div className="w-full bg-white text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-10">

        {/* HERO SECTION */}
        <section className="bg-[#DCEBF7] rounded-[28px] sm:rounded-[36px] relative overflow-hidden min-h-55 sm:min-h-70 md:min-h-85 lg:min-h-92.5 flex items-center justify-center px-3 sm:px-6 md:px-10 lg:px-14 py-6 sm:py-8 md:py-10 shadow-xs">

          {/* ILUSTRASI KIRI */}
          <div className="absolute left-1 sm:left-3 md:left-4 lg:left-8 top-1/2 -translate-y-1/2 w-18.75 sm:w-28 md:w-60 lg:w-72 flex items-center justify-center z-10 pointer-events-none">
            {heroEducationData.leftImage ? (
              <img
                src={heroEducationData.leftImage}
                alt="Ilustrasi Timbangan dan Buku Hukum"
                className="w-full h-auto max-h-25 sm:max-h-37.5 md:max-h-55 lg:max-h-65 object-contain filter drop-shadow-md"
              />
            ) : (
              <div className="w-full aspect-square rounded-xl border-2 border-dashed border-[#8ec0e0] bg-[#cfe4f5]/60 flex flex-col items-center justify-center p-2 text-center">
                <Scale className="w-6 h-6 sm:w-8 sm:h-8 text-[#1A6497]" />
                <span className="hidden sm:block text-xs font-bold text-[#145380]">
                  Slot Gambar Kiri
                </span>
              </div>
            )}
          </div>

          {/* TEKS TENGAH */}
          <div className="text-center w-full max-w-[65%] sm:max-w-[60%] md:max-w-md lg:max-w-xl z-20 mx-auto px-1 sm:px-2">

            <div className="inline-flex items-center gap-1 px-2 sm:px-5 py-1 sm:py-1.5 rounded-full border border-[#83BFE2] bg-[#C5E3F5]/80 text-[#12588C] font-semibold text-[9px] sm:text-xs md:text-sm tracking-wide shadow-xs mb-2 sm:mb-3">
              <span>{heroEducationData.badge}</span>
            </div>

            <h1 className="text-lg sm:text-2xl md:text-4xl lg:text-[44px] font-extrabold text-[#11568A] tracking-tight leading-tight">
              {heroEducationData.title}
            </h1>

            <p className="mt-2 sm:mt-3.5 text-[9px] sm:text-xs md:text-sm text-[#2C6285] leading-relaxed max-w-md mx-auto">
              {heroEducationData.subtitle}
            </p>
          </div>

          {/* ILUSTRASI KANAN / CHARACTER */}
          <div className="absolute right-0 sm:right-2 lg:right-6 top-1/2 -translate-y-1/2 w-21.25 sm:w-32 md:w-64 lg:w-87.5 flex items-center justify-end z-10 pointer-events-none">
            {heroEducationData.rightImage ? (
              <img
                src={heroEducationData.rightImage}
                alt="Ilustrasi Karakter Edukasi"
                className="w-full h-auto max-h-30 sm:max-h-45 md:max-h-75 lg:max-h-91.25 object-contain object-bottom filter drop-shadow-md"
              />
            ) : (
              <div className="w-full aspect-square rounded-xl border-2 border-dashed border-[#8ec0e0] bg-[#cfe4f5]/60 flex items-center justify-center">
                <GraduationCap className="w-8 h-8 text-[#1A6497]" />
              </div>
            )}
          </div>

        </section>

        {/* LAW EXPLAINED */}
        <section className="py-10 sm:py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 lg:gap-14">

            <div className="md:w-5/12">
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#10568B] tracking-tight">
                {lawExplainedData.title}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#1C71A8]">
                {lawExplainedData.subtitle}
              </p>
            </div>

            <div className="md:w-7/12">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lawExplainedData.description}
              </p>
            </div>

          </div>
        </section>

        {/* SECTION: PILIH MATERI */}
        <section className="pb-12 sm:pb-20">

          <div className="relative flex items-center justify-center my-6 sm:my-8">
            <div className="w-full border-t border-[#A8D4EB]"></div>
            <h2 className="absolute bg-white px-4 sm:px-6 text-xl sm:text-2xl font-bold text-[#145E94]">
              Pilih Materi
            </h2>
          </div>

          {/* GRID MATERI */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-8 mt-8 sm:mt-10">
            {educationMaterials.map((materi) => (
              <div
                key={materi.id}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#C5E1F0] p-2.5 sm:p-5 lg:p-6 flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-[#86C4E6] transition-all duration-300 hover:-translate-y-1.5 group"
              >
                <div>
                  {/* GAMBAR MATERI */}
                  <div className="w-full h-24 sm:h-36 lg:h-44 rounded-xl sm:rounded-2xl bg-[#EEF6FC] border border-[#D5ECF8] relative overflow-hidden flex items-center justify-center p-2 sm:p-3">
                    {materi.image ? (
                      <img
                        src={materi.image}
                        alt={materi.title}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-2">
                        <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white shadow-xs flex items-center justify-center mb-1.5 sm:mb-2.5 border border-[#D6EAF6]">
                          <FallbackIcon type={materi.iconType} />
                        </div>
                        <span className="text-[9px] sm:text-[11px] font-semibold text-[#186295] bg-white/90 px-2 sm:px-3 py-1 rounded-full border border-[#C2E0F2] shadow-2xs">
                          {materi.imageLabel}
                        </span>
                        <span className="hidden sm:block text-[10px] text-slate-400 mt-1">
                          (Input gambar kamu di sini)
                        </span>
                      </div>
                    )}
                  </div>

                  {/* JUDUL MATERI */}
                  <h3 className="mt-2.5 sm:mt-4 text-xs sm:text-base lg:text-lg font-bold text-slate-900 group-hover:text-[#135A8E] transition-colors leading-snug">
                    {materi.title}
                  </h3>

                  {/* DESKRIPSI MATERI */}
                  <p className="mt-1.5 sm:mt-2.5 text-[10px] sm:text-xs lg:text-sm text-slate-500 leading-relaxed">
                    {materi.description}
                  </p>
                </div>

                {/* TOMBOL & METADATA */}
                <div className="mt-3 sm:mt-5 pt-1">
                  <Link
                    to={`${basePath}/${materi.slug}`}
                    className="w-full block text-center py-2 sm:py-2.5 px-2 sm:px-4 rounded-lg sm:rounded-xl bg-[#A2D2EC] hover:bg-[#85C4E5] text-[#114E78] font-bold text-[10px] sm:text-xs lg:text-sm transition-colors shadow-xs active:scale-[0.98]"
                  >
                    Learn more
                  </Link>

                  <p className="text-[9px] sm:text-[11px] text-slate-400 font-medium text-center mt-2">
                    {materi.materialsCount}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </section>

      </div>
    </div>
  );
}
