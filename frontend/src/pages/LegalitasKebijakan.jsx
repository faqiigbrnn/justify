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
import { kebijakanHeroData, kebijakanItems } from "../data/legalitasKebijakan";

// Helper ikon fallback jika gambar/ikon custom belum diinput
function CardFallbackIcon({ type, isActive }) {
  const iconProps = {
    className: `w-7 h-7 transition-colors duration-200 ${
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
    <div className="w-full min-h-screen bg-white text-slate-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8">
        
        {/* ========================================================= */}
        {/* HERO BANNER                                               */}
        {/* ========================================================= */}
        <section className="bg-[#D5E6F2] rounded-[24px] sm:rounded-[28px] relative overflow-hidden min-h-[210px] md:min-h-[235px] flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 lg:px-14 py-7 md:py-0 shadow-xs">
          
          {/* BAGIAN KIRI + TENGAH: Slot Ikon Shield & Teks */}
          <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8 md:gap-10 z-10 flex-1 md:py-8">
            
            {/* SLOT IKON / GAMBAR KIRI */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#B9D8EC] flex items-center justify-center shrink-0 shadow-2xs overflow-hidden">
              {kebijakanHeroData.leftImage ? (
                <img
                  src={kebijakanHeroData.leftImage}
                  alt="Ikon Dasar Hukum"
                  className="w-full h-full object-contain p-3"
                />
              ) : (
                <ShieldCheck
                  className="w-12 h-12 sm:w-14 sm:h-14 text-[#235D8A]"
                  strokeWidth={2}
                />
              )}
            </div>

            {/* TEKS HERO */}
            <div className="text-center sm:text-left max-w-lg">
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1E5C8A] tracking-tight leading-tight">
                {kebijakanHeroData.title}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#355A75] leading-relaxed max-w-md">
                {kebijakanHeroData.subtitle}
              </p>
            </div>

          </div>

          {/* SLOT GAMBAR KANAN: Karakter 3D Pria Berjas (Menempel di Bawah) */}
          <div className="w-44 sm:w-48 md:w-52 lg:w-60 shrink-0 flex items-end justify-center md:self-end z-10 mt-6 md:mt-0">
            {kebijakanHeroData.rightImage ? (
              <img
                src={kebijakanHeroData.rightImage}
                alt="Ilustrasi Karakter Kebijakan"
                className="w-full h-auto max-h-[220px] md:max-h-[240px] object-contain object-bottom filter drop-shadow-md"
              />
            ) : (
              <div className="w-36 h-40 md:h-48 rounded-t-2xl border-2 border-dashed border-[#8cb9d6] bg-[#c5dff0]/70 flex flex-col items-center justify-center p-3 text-center">
                <div className="w-12 h-12 rounded-full bg-white/85 flex items-center justify-center mb-2 shadow-2xs">
                  <UserRound className="w-7 h-7 text-[#1E5C8A]" strokeWidth={2} />
                </div>
                <span className="text-[11px] font-bold text-[#1A527B]">
                  Slot Karakter Kanan
                </span>
                <span className="text-[9px] text-[#326B94] mt-0.5">
                  Input gambar kamu
                </span>
              </div>
            )}
          </div>

        </section>

        {/* ========================================================= */}
        {/* HEADER DIVIDER: PILIH INFORMASI                           */}
        {/* ========================================================= */}
        <section className="mt-10 sm:mt-12">
          <div className="relative flex items-center justify-center mb-8 sm:mb-10">
            <div className="w-full border-t border-[#D3E5F2]"></div>
            <h2 className="absolute bg-white px-5 text-lg sm:text-xl font-bold text-[#1B5B89]">
              Pilih Informasi
            </h2>
          </div>

          {/* ========================================================= */}
          {/* GRID 4 KARTU INFORMASI                                    */}
          {/* ========================================================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pb-10">
            {kebijakanItems.map((item) => {
              const isActive = activeId === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#EDF5FA] border-[#2B6B9B] shadow-md"
                      : "bg-white border-slate-200/90 shadow-[0_6px_20px_rgba(30,90,140,0.06)] hover:border-[#8ABCE0] hover:shadow-md"
                  }`}
                >
                  <div>
                    {/* SLOT IKON / GAMBAR KARTU */}
                    <div className="flex justify-center mt-1 mb-5">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center overflow-hidden transition-colors ${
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
                    <h3 className="text-base sm:text-[17px] font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>

                    {/* DESKRIPSI KARTU */}
                    <p className="mt-2.5 text-xs text-slate-600 leading-relaxed min-h-[60px]">
                      {item.description}
                    </p>
                  </div>

                  {/* TOMBOL LIHAT SELENGKAPNYA */}
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenItem(item);
                      }}
                      className={`w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-4 rounded-full text-[11px] font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                        isActive
                          ? "bg-[#31658B] hover:bg-[#255273] text-white shadow-xs"
                          : "bg-[#B8DAEE] hover:bg-[#9ecce8] text-[#144E78]"
                      }`}
                    >
                      <span>{item.buttonLabel}</span>
                      <ArrowRight size={13} strokeWidth={2.2} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </div>

      {/* ========================================================= */}
      {/* MODAL DETAIL INFORMASI                                    */}
      {/* ========================================================= */}
      {selectedModalItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4"
          onClick={() => setSelectedModalItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-xl border border-[#C5E1F0] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedModalItem(null)}
              aria-label="Tutup modal"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition cursor-pointer"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#E6F2FA] flex items-center justify-center shrink-0">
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
              <h3 className="text-xl font-bold text-[#145889]">
                {selectedModalItem.title}
              </h3>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedModalItem.detailContent}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedModalItem(null)}
                className="px-5 py-2 rounded-full bg-[#31658B] hover:bg-[#255273] text-white text-xs font-bold transition cursor-pointer"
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
