
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  BookText,
  ClipboardList,
  Scale,
  UserRound,
  ArrowRight,
  X,
} from "lucide-react";

import {
  kebijakanHeroData,
  kebijakanItems,
} from "../data/legalitasKebijakan";

// Helper ikon fallback
function CardFallbackIcon({ type, isActive }) {
  const iconProps = {
    className: `w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-200 ${
      isActive ? "text-[#1E5C8A]" : "text-[#2B6B9B]"
    }`,
    strokeWidth: 1.9,
  };

  switch (type) {
    case "book":
      return <BookText {...iconProps} />;
    case "shield":
      return <ShieldCheck {...iconProps} />;
    case "clipboard":
      return <ClipboardList {...iconProps} />;
    case "scale":
      return <Scale {...iconProps} />;
    default:
      return <BookText {...iconProps} />;
  }
}

export default function LegalitasKebijakan() {
  const navigate = useNavigate();

  const [activeId, setActiveId] = useState(1);
  const [selectedModalItem, setSelectedModalItem] = useState(null);

  const handleOpenItem = (item) => {
    setActiveId(item.id);

    if (item.route) {
      navigate(item.route);
    } else {
      setSelectedModalItem(item);
    }
  };

  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-white text-slate-800">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-5 sm:py-7 lg:py-8">

        {/* HERO BANNER */}
        <section className="bg-[#D5E6F2] rounded-2xl sm:rounded-[24px] lg:rounded-[28px] relative overflow-hidden min-h-0 md:min-h-[235px] flex flex-col md:flex-row items-center justify-between px-5 sm:px-8 lg:px-14 py-7 sm:py-8 md:py-0 shadow-sm">

          {/* BAGIAN KIRI: IKON DAN TEKS */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 lg:gap-8 md:gap-10 z-10 flex-1 md:py-8 w-full">

            {/* SLOT IKON KIRI */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-[#B9D8EC] flex items-center justify-center shrink-0 shadow-sm overflow-hidden">

              {kebijakanHeroData.leftImage ? (
                <img
                  src={kebijakanHeroData.leftImage}
                  alt="Ikon Dasar Hukum"
                  className="w-full h-full object-contain p-3"
                />
              ) : (
                <ShieldCheck
                  className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-[#235D8A]"
                  strokeWidth={2}
                />
              )}

            </div>

            {/* TEKS HERO */}
            <div className="text-center sm:text-left max-w-lg min-w-0">

              <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-[34px] font-extrabold text-[#1E5C8A] tracking-tight leading-tight">
                {kebijakanHeroData.title}
              </h1>

              <p className="mt-2 text-[11px] sm:text-xs lg:text-sm text-[#355A75] leading-relaxed max-w-md">
                {kebijakanHeroData.subtitle}
              </p>

            </div>

          </div>

          {/* SLOT GAMBAR KANAN */}
          <div className="w-36 sm:w-40 md:w-44 lg:w-52 xl:w-60 shrink-0 flex items-end justify-center md:self-end z-10 mt-5 sm:mt-6 md:mt-0">

            {kebijakanHeroData.rightImage ? (
              <img
                src={kebijakanHeroData.rightImage}
                alt="Ilustrasi Karakter Kebijakan"
                className="w-full h-auto max-h-40 sm:max-h-48 md:max-h-[220px] lg:max-h-[240px] object-contain object-bottom drop-shadow-md"
              />
            ) : (
              <div className="w-32 h-36 sm:w-36 sm:h-40 md:h-48 rounded-t-2xl border-2 border-dashed border-[#8cb9d6] bg-[#c5dff0]/70 flex flex-col items-center justify-center p-3 text-center">

                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/85 flex items-center justify-center mb-2 shadow-sm">
                  <UserRound
                    className="w-6 h-6 sm:w-7 sm:h-7 text-[#1E5C8A]"
                    strokeWidth={2}
                  />
                </div>

                <span className="text-[10px] sm:text-[11px] font-bold text-[#1A527B]">
                  Slot Karakter Kanan
                </span>

                <span className="text-[9px] text-[#326B94] mt-0.5">
                  Input gambar kamu
                </span>

              </div>
            )}

          </div>

        </section>

        {/* HEADER PILIH INFORMASI */}
        <section className="mt-8 sm:mt-10 lg:mt-12">

          <div className="relative flex items-center justify-center mb-7 sm:mb-8 lg:mb-10">

            <div className="w-full border-t border-[#D3E5F2]" />

            <h2 className="absolute bg-white px-3 sm:px-5 text-base sm:text-lg lg:text-xl font-bold text-[#1B5B89] text-center whitespace-nowrap">
              Pilih Informasi
            </h2>

          </div>

          {/* GRID KARTU INFORMASI */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 pb-8 sm:pb-10">

            {kebijakanItems.map((item) => {
              const isActive = activeId === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`min-w-0 rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#EDF5FA] border-[#2B6B9B] shadow-md"
                      : "bg-white border-slate-200/90 shadow-[0_6px_20px_rgba(30,90,140,0.06)] hover:border-[#8ABCE0] hover:shadow-md"
                  }`}
                >

                  <div>

                    {/* IKON KARTU */}
                    <div className="flex justify-center mt-1 mb-4 sm:mb-5">

                      <div
                        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center overflow-hidden transition-colors ${
                          isActive ? "bg-[#BCD9EC]" : "bg-[#E9F3FA]"
                        }`}
                      >

                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-contain p-2.5"
                          />
                        ) : (
                          <CardFallbackIcon
                            type={item.iconType}
                            isActive={isActive}
                          />
                        )}

                      </div>

                    </div>

                    {/* JUDUL KARTU */}
                    <h3 className="text-sm sm:text-base lg:text-[17px] font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>

                    {/* DESKRIPSI */}
                    <p className="mt-2.5 text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                  </div>

                  {/* TOMBOL */}
                  <div className="mt-5">

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenItem(item);
                      }}
                      className={`w-full inline-flex items-center justify-center gap-1.5 py-2 sm:py-2 px-3 sm:px-4 rounded-full text-[10px] sm:text-[11px] font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                        isActive
                          ? "bg-[#31658B] hover:bg-[#255273] text-white shadow-sm"
                          : "bg-[#B8DAEE] hover:bg-[#9ecce8] text-[#144E78]"
                      }`}
                    >

                      <span>{item.buttonLabel}</span>

                      <ArrowRight
                        size={13}
                        strokeWidth={2.2}
                      />

                    </button>

                  </div>

                </div>
              );
            })}

          </div>

        </section>

      </div>

      {/* MODAL DETAIL INFORMASI */}
      {selectedModalItem && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-3 sm:p-4"
          onClick={() => setSelectedModalItem(null)}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legalitas-modal-title"
            className="bg-white rounded-2xl sm:rounded-3xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-7 lg:p-8 shadow-xl border border-[#C5E1F0] relative"
            onClick={(e) => e.stopPropagation()}
          >

            {/* TOMBOL CLOSE */}
            <button
              type="button"
              onClick={() => setSelectedModalItem(null)}
              aria-label="Tutup modal"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition cursor-pointer"
            >
              <X size={16} />
            </button>

            {/* HEADER MODAL */}
            <div className="flex items-center gap-3 pr-8 mb-4">

              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#E6F2FA] flex items-center justify-center shrink-0">

                {selectedModalItem.image ? (
                  <img
                    src={selectedModalItem.image}
                    alt={selectedModalItem.title}
                    className="w-full h-full object-contain p-2"
                  />
                ) : (
                  <CardFallbackIcon
                    type={selectedModalItem.iconType}
                    isActive={true}
                  />
                )}

              </div>

              <h3
                id="legalitas-modal-title"
                className="text-base sm:text-lg lg:text-xl font-bold text-[#145889] leading-snug"
              >
                {selectedModalItem.title}
              </h3>

            </div>

            {/* ISI MODAL */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {selectedModalItem.detailContent}
            </p>

            {/* TOMBOL TUTUP */}
            <div className="mt-6 flex justify-end">

              <button
                type="button"
                onClick={() => setSelectedModalItem(null)}
                className="px-5 py-2.5 rounded-full bg-[#31658B] hover:bg-[#255273] text-white text-xs font-bold transition cursor-pointer"
              >
                Tutup
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
