import { Link, useParams } from "react-router-dom";
import {
  User,
  ShieldCheck,
  CheckSquare,
  Monitor,
  Scale,
  AlertCircle,
  UserRound,
} from "lucide-react";
import {
  kebijakanHeroData,
  kebijakanItems,
  legalitasDetailPages,
} from "../data/legalitasKebijakan";

function DetailIcon({ name }) {
  const props = { className: "w-5 h-5 text-[#235D8A]", strokeWidth: 1.9 };
  switch (name) {
    case "user":
      return <User {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
    case "check":
      return <CheckSquare {...props} />;
    case "monitor":
      return <Monitor {...props} />;
    case "scale":
      return <Scale {...props} />;
    default:
      return <AlertCircle {...props} />;
  }
}

export default function LegalitasDetail() {
  const { slug } = useParams();
  const pageData =
    legalitasDetailPages[slug] || legalitasDetailPages["kebijakan-privasi"];

  return (
    <div className="w-full min-h-screen bg-white text-slate-800">
      {/* ========================================================= */}
      {/* TOP HEADER BAND (BIRU LEMBUT)                             */}
      {/* ========================================================= */}
      <section className="w-full bg-[#EAF2F8] border-b border-[#DCE8F2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8">
          {/* BREADCRUMB */}
          <nav className="text-[11px] sm:text-xs text-slate-500 mb-3 flex items-center gap-1.5">
            <Link
              to="/legalitas"
              className="underline hover:text-[#1E5C8A] transition-colors"
            >
              Dasar Hukum &amp; Kebijakan
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-800">
              {pageData.title}
            </span>
          </nav>

          {/* HEADER DIVIDER */}
          <div className="relative flex items-center justify-center my-3">
            <div className="w-full border-t border-[#C9DDEC]"></div>
            <h1 className="absolute bg-[#EAF2F8] px-6 text-xl sm:text-2xl lg:text-[28px] font-extrabold text-[#1E5C8A] tracking-tight text-center">
              {pageData.title}
            </h1>
          </div>

          <p className="text-center text-xs sm:text-sm text-slate-600 mt-5">
            {pageData.subtitle}
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* MAIN CONTENT: SIDEBAR KIRI + KONTEN KANAN                 */}
      {/* ========================================================= */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* SIDEBAR MINI KIRI */}
          <aside className="w-full lg:w-56 shrink-0 bg-white rounded-2xl border border-[#DCE8F2] p-4 shadow-[0_4px_16px_rgba(30,90,140,0.05)]">
            <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-3 px-2 leading-snug">
              DASAR HUKUM &amp; KEBIJAKAN
            </p>
            <nav className="flex flex-col gap-1">
              {kebijakanItems.map((item) => {
                const isCurrent = item.slug === slug;
                return (
                  <Link
                    key={item.id}
                    to={item.route || `/legalitas/${item.slug}`}
                    className={`px-3 py-2 rounded-lg text-xs transition-colors ${
                      isCurrent
                        ? "bg-[#CBE3F3] text-[#145585] font-bold"
                        : "text-slate-600 hover:bg-[#F0F7FC] hover:text-[#1E5C8A] font-medium"
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* KONTEN KANAN */}
          <div className="flex-1 w-full min-w-0">
            {pageData.layout === "cards" ? (
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {pageData.heading}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {pageData.intro}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-7">
                  {pageData.cards.map((card) => (
                    <div
                      key={card.title}
                      className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-[0_6px_20px_rgba(30,90,140,0.06)] flex flex-col"
                    >
                      <div className="w-11 h-11 rounded-full bg-[#E6F2FA] flex items-center justify-center mb-5 overflow-hidden">
                        {card.image ? (
                          <img
                            src={card.image}
                            alt={card.title}
                            className="w-full h-full object-contain p-2"
                          />
                        ) : (
                          <DetailIcon name={card.icon} />
                        )}
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                        {card.title}
                      </h3>

                      {card.bullets ? (
                        <ul className="mt-3 space-y-2 text-xs text-slate-600 list-disc pl-4 leading-relaxed">
                          {card.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                          {card.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* LAYOUT DISCLAIMER HUKUM */
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 lg:gap-10">
                <div className="flex-1 bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-[0_6px_20px_rgba(30,90,140,0.06)] w-full">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-11 h-11 rounded-full bg-[#E6F2FA] flex items-center justify-center shrink-0 overflow-hidden">
                      {pageData.card.image ? (
                        <img
                          src={pageData.card.image}
                          alt={pageData.card.title}
                          className="w-full h-full object-contain p-2"
                        />
                      ) : (
                        <AlertCircle
                          className="w-5 h-5 text-[#235D8A]"
                          strokeWidth={2}
                        />
                      )}
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                      {pageData.card.title}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pageData.card.description}
                  </p>
                </div>

                {/* SLOT KARAKTER KANAN (Menggunakan rightImage dari legalitasKebijakan.js) */}
                <div className="w-40 sm:w-44 shrink-0 flex items-center justify-center">
                  {kebijakanHeroData.rightImage ? (
                    <img
                      src={kebijakanHeroData.rightImage}
                      alt="Ilustrasi Karakter Disclaimer"
                      className="w-full h-auto max-h-[240px] object-contain filter drop-shadow-md"
                    />
                  ) : (
                    <div className="w-36 h-48 rounded-2xl border-2 border-dashed border-[#8cb9d6] bg-[#EAF3F9] flex flex-col items-center justify-center p-3 text-center">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-2 shadow-2xs">
                        <UserRound
                          className="w-7 h-7 text-[#1E5C8A]"
                          strokeWidth={2}
                        />
                      </div>
                      <span className="text-[11px] font-bold text-[#1A527B]">
                        Slot Karakter
                      </span>
                      <span className="text-[9px] text-[#326B94] mt-0.5">
                        Input di rightImage
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
