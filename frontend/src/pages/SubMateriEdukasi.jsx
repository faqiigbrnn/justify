import React from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Handshake,
  Lightbulb,
  Users,
  FileText,
  Search,
  ShieldCheck,
  BookOpen,
  Scale,
  AlertTriangle,
  FileCheck,
} from "lucide-react";
import { educationMaterials } from "../data/pusatedukasi";

function SubFallbackIcon({ type }) {
  const iconProps = {
    className: "w-8 h-8 text-[#247BB4] opacity-80 group-hover:scale-110 transition-transform duration-300",
    strokeWidth: 2,
  };

  switch (type) {
    case "handshake":
      return <Handshake {...iconProps} />;
    case "lightbulb":
      return <Lightbulb {...iconProps} />;
    case "users":
      return <Users {...iconProps} />;
    case "contract":
      return <FileText {...iconProps} />;
    case "search":
      return <Search {...iconProps} />;
    case "shieldCheck":
      return <ShieldCheck {...iconProps} />;
    case "book":
      return <BookOpen {...iconProps} />;
    case "scale":
      return <Scale {...iconProps} />;
    case "alert":
      return <AlertTriangle {...iconProps} />;
    case "fileCheck":
      return <FileCheck {...iconProps} />;
    default:
      return <FileText {...iconProps} />;
  }
}

export default function SubMateriEdukasi() {
  const { slug } = useParams();
  const location = useLocation();
  const backPath = location.pathname.startsWith("/beranda")
    ? "/beranda/pusat-edukasi"
    : "/pusat-edukasi";

  const currentMateri =
    educationMaterials.find((m) => m.slug === slug) || educationMaterials[0];

  const subList = currentMateri.subMaterials || [];

  return (
    <div className="min-h-screen bg-[#F0F6FA] text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-10">

        {/* Tombol Kembali  */}
        <div className="mb-6">
          <Link
            to={backPath}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#186497] hover:text-[#0f4469] transition-colors bg-white/70 hover:bg-white px-3.5 py-1.5 rounded-full border border-[#C6DFEF] shadow-2xs"
          >
            <ArrowLeft size={16} />
            <span>Kembali ke Pusat Edukasi</span>
          </Link>
        </div>

        {/* HEADER DIVIDER */}
        <div className="relative flex items-center justify-center my-8 md:my-12">
          <div className="w-full border-t border-[#A8D3EB]"></div>
          <h1 className="absolute bg-[#F0F6FA] px-6 text-xl sm:text-2xl md:text-[28px] font-bold text-[#145C91] tracking-tight text-center">
            {currentMateri.title}
          </h1>
        </div>

        {/* GRID KARTU */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pb-16 pt-2">
          {subList.map((sub) => (
            <div
              key={sub.id || sub.number}
              className="bg-white rounded-[26px] p-7 sm:p-8 border border-slate-200/90 shadow-[0_8px_24px_rgba(30,90,140,0.06)] hover:shadow-[0_12px_32px_rgba(30,90,140,0.12)] transition-all duration-300 flex flex-col justify-between min-h-[340px] sm:min-h-[360px] relative group hover:-translate-y-1"
            >
              {/*  Nomor, Judul, Deskripsi */}
              <div>
                <span className="text-sm font-extrabold text-slate-800 tracking-wider block mb-3">
                  {sub.number}
                </span>

                <h2 className="text-lg sm:text-[19px] font-bold text-slate-900 leading-snug group-hover:text-[#145C91] transition-colors">
                  {sub.title}
                </h2>

                <p className="text-xs text-slate-500 mt-2.5 leading-relaxed max-w-[90%]">
                  {sub.description}
                </p>
              </div>

              {/*  Tombol Explore + Gambar 3D Sub Materi */}
              <div className="flex items-end justify-between mt-6 pt-2">

                {/* Tombol Explore ↗ */}
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A2D2EC] hover:bg-[#85C4E5] text-[#114E78] font-bold text-xs transition-colors shadow-xs active:scale-95 cursor-pointer"
                >
                  <span>Explore</span>
                  <ArrowUpRight size={14} strokeWidth={2.5} />
                </button>

                {/* Slot Gambar */}
                <div className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 flex items-end justify-end">
                  {sub.image ? (
                    <img
                      src={sub.image}
                      alt={sub.title}
                      className="w-full h-full object-contain filter drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-2xl bg-[#EEF6FC] border border-[#D5ECF8] flex flex-col items-center justify-center p-2 text-center">
                      <SubFallbackIcon type={sub.iconType} />
                      <span className="text-[9px] text-[#186295] font-semibold mt-1.5 line-clamp-1">
                        {sub.imageLabel}
                      </span>
                    </div>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
