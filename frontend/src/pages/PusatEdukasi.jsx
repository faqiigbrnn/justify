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
    className: "w-12 h-12 text-[#247BB4] opacity-80 group-hover:scale-110 transition-transform duration-300",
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

        <section className="bg-[#DCEBF7] rounded-[28px] sm:rounded-[36px] relative overflow-hidden min-h-[300px] md:min-h-[340px] lg:min-h-[370px] flex items-center justify-center px-6 sm:px-10 lg:px-14 py-8 md:py-10 shadow-xs">

          <div className="hidden md:flex md:absolute md:left-4 lg:left-8 md:top-1/2 md:-translate-y-1/2 w-48 sm:w-56 md:w-60 lg:w-72 items-center justify-center z-10 pointer-events-none">
            {heroEducationData.leftImage ? (
              <img
                src={heroEducationData.leftImage}
                alt="Ilustrasi Timbangan dan Buku Hukum"
                className="w-full h-auto max-h-[220px] lg:max-h-[260px] object-contain filter drop-shadow-md"
              />
            ) : (
              <div className="w-48 h-48 rounded-2xl border-2 border-dashed border-[#8ec0e0] bg-[#cfe4f5]/60 flex flex-col items-center justify-center p-4 text-center">
                <div className="w-16 h-16 rounded-full bg-white/80 shadow-xs flex items-center justify-center mb-2">
                  <Scale className="w-8 h-8 text-[#1A6497]" strokeWidth={2} />
                </div>
                <span className="text-xs font-bold text-[#145380]">
                  Slot Gambar Kiri
                </span>
                <span className="text-[10px] text-[#286b9b] mt-0.5">
                  Timbangan & Buku Hukum
                </span>
              </div>
            )}
          </div>

          <div className="text-center w-full max-w-sm sm:max-w-md lg:max-w-xl z-20 mx-auto px-2">

            <div className="md:hidden flex justify-center mb-4">
              {heroEducationData.leftImage && (
                <img
                  src={heroEducationData.leftImage}
                  alt="Ilustrasi Timbangan dan Buku Hukum"
                  className="w-40 h-auto max-h-[160px] object-contain"
                />
              )}
            </div>

            <div className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full border border-[#83BFE2] bg-[#C5E3F5]/80 text-[#12588C] font-semibold text-xs sm:text-sm tracking-wide shadow-xs mb-3">
              <span>{heroEducationData.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#11568A] tracking-tight leading-tight">
              {heroEducationData.title}
            </h1>

            <p className="mt-3.5 text-xs sm:text-sm md:text-[14px] text-[#2C6285] leading-relaxed max-w-md mx-auto">
              {heroEducationData.subtitle}
            </p>

            <div className="md:hidden flex justify-center mt-6">
              {heroEducationData.rightImage && (
                <img
                  src={heroEducationData.rightImage}
                  alt="Ilustrasi Karakter Edukasi"
                  className="w-48 h-auto max-h-[220px] object-contain"
                />
              )}
            </div>
          </div>

          <div className="hidden md:flex md:absolute md:right-2 lg:right-6 md:bottom-0 w-64 sm:w-72 md:w-80 lg:w-[350px] items-end justify-end z-10 pointer-events-none">
            {heroEducationData.rightImage ? (
              <img
                src={heroEducationData.rightImage}
                alt="Ilustrasi Karakter Edukasi"
                className="w-full h-auto max-h-[300px] md:max-h-[330px] lg:max-h-[365px] object-contain object-bottom filter drop-shadow-md"
              />
            ) : (
              <div className="w-48 h-48 rounded-2xl border-2 border-dashed border-[#8ec0e0] bg-[#cfe4f5]/60 flex flex-col items-center justify-center p-4 text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-white/80 shadow-xs flex items-center justify-center mb-2">
                  <GraduationCap className="w-10 h-8 text-[#1A6497]" strokeWidth={2} />
                </div>
                <span className="text-xs font-bold text-[#145380]">
                  Slot Gambar Kanan
                </span>
                <span className="text-[10px] text-[#286b9b] mt-0.5">
                  Karakter Mentor / Guru
                </span>
              </div>
            )}
          </div>

        </section>

        <section className="py-12 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 lg:gap-14">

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


        {/* SECTION: PILIH MATERI*/}
        <section className="pb-16 sm:pb-24">

          <div className="relative flex items-center justify-center my-6 sm:my-8">
            <div className="w-full border-t border-[#A8D4EB]"></div>
            <h2 className="absolute bg-white px-6 text-xl sm:text-2xl font-bold text-[#145E94]">
              Pilih Materi
            </h2>
          </div>

          {/* Grid 6 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10">
            {educationMaterials.map((materi) => (
              <div
                key={materi.id}
                className="bg-white rounded-3xl border border-[#C5E1F0] p-6 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-[#86C4E6] transition-all duration-300 hover:-translate-y-1.5 group"
              >
                <div>
                  {/* KOTAK SLOT GAMBAR KOMPONEN */}
                  <div className="w-full h-44 sm:h-48 rounded-2xl bg-[#EEF6FC] border border-[#D5ECF8] relative overflow-hidden flex items-center justify-center p-3">
                    {materi.image ? (
                      <img
                        src={materi.image}
                        alt={materi.title}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-2">
                        <div className="w-14 h-14 rounded-2xl bg-white shadow-xs flex items-center justify-center mb-2.5 border border-[#D6EAF6]">
                          <FallbackIcon type={materi.iconType} />
                        </div>
                        <span className="text-[11px] font-semibold text-[#186295] bg-white/90 px-3 py-1 rounded-full border border-[#C2E0F2] shadow-2xs">
                          {materi.imageLabel}
                        </span>
                        <span className="text-[10px] text-slate-400 mt-1">
                          (Input gambar kamu di sini)
                        </span>
                      </div>
                    )}
                  </div>

                  {/* JUDUL MATERI */}
                  <h3 className="mt-5 text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#135A8E] transition-colors leading-snug">
                    {materi.title}
                  </h3>

                  {/* DESKRIPSI MATERI */}
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {materi.description}
                  </p>
                </div>

                {/* BAGIAN BAWAH: TOMBOL & METADATA */}
                <div className="mt-6 pt-2">
                  <Link
                    to={`${basePath}/${materi.slug}`}
                    className="w-full block text-center py-2.5 px-4 rounded-xl bg-[#A2D2EC] hover:bg-[#85C4E5] text-[#114E78] font-bold text-xs sm:text-sm transition-colors shadow-xs active:scale-[0.98]"
                  >
                    Learn more
                  </Link>

                  <p className="text-[11px] text-slate-400 font-medium text-center mt-2.5">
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
