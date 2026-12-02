import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  BookText,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { kebijakanItems, kuhperdataBooks } from "../data/legalitasKebijakan";

export default function ReferensiHukum() {
  const [activeBookId, setActiveBookId] = useState("buku-3");
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [highlightedPasal, setHighlightedPasal] = useState("Pasal 1233");
  const [searchQuery, setSearchQuery] = useState("");
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeBook = useMemo(
    () =>
      kuhperdataBooks.find((b) => b.id === activeBookId) || kuhperdataBooks[2],
    [activeBookId]
  );

  const chapters = activeBook.chapters || [];
  const safeChapterIndex = Math.min(activeChapterIndex, Math.max(chapters.length - 1, 0));
  const activeChapter = chapters[safeChapterIndex] || chapters[0];

  const handleSelectBook = (bookId) => {
    setActiveBookId(bookId);
    setActiveChapterIndex(0);
    setSearchQuery("");
    const book = kuhperdataBooks.find((b) => b.id === bookId);
    const firstPasal = book?.chapters?.[0]?.pasals?.[0]?.pasal || "";
    setHighlightedPasal(firstPasal);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    const normalized = value.trim().toLowerCase();
    if (!normalized) return;

    // Cari pasal di seluruh buku, prioritaskan buku aktif lalu buku lainnya
    const searchOrder = [
      activeBook,
      ...kuhperdataBooks.filter((b) => b.id !== activeBook.id),
    ];

    for (const book of searchOrder) {
      for (let cIdx = 0; cIdx < book.chapters.length; cIdx++) {
        const chapter = book.chapters[cIdx];
        const foundPasal = chapter.pasals.find(
          (p) =>
            p.pasal.toLowerCase().includes(normalized) ||
            p.text.toLowerCase().includes(normalized)
        );
        if (foundPasal) {
          setActiveBookId(book.id);
          setActiveChapterIndex(cIdx);
          setHighlightedPasal(foundPasal.pasal);
          return;
        }
      }
    }
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="w-full min-h-screen bg-[#F5F9FC] text-slate-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8">
        
        {/* BREADCRUMB */}
        <nav className="text-[11px] sm:text-xs text-slate-500 mb-3 flex items-center gap-1.5">
          <Link
            to="/legalitas"
            className="underline hover:text-[#1E5C8A] transition-colors"
          >
            Dasar Hukum & Kebijakan
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Referensi Hukum</span>
        </nav>

        {/* HEADER DIVIDER */}
        <div className="relative flex items-center justify-center my-3">
          <div className="w-full border-t border-[#D3E5F2]"></div>
          <h1 className="absolute bg-[#F5F9FC] px-6 text-xl sm:text-2xl lg:text-[28px] font-extrabold text-[#1E5C8A] tracking-tight">
            Referensi Hukum
          </h1>
        </div>

        <p className="text-center text-xs sm:text-sm text-slate-500 mt-5 mb-8">
          Kitab Undang-Undang Hukum Perdata lengkap, dengan fokus pembahasan JUSTIFY pada Buku III.
        </p>

        {/* MAIN GRID: SIDEBAR KIRI + KONTEN KANAN */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* SIDEBAR MINI KIRI */}
          <aside className="w-full lg:w-56 shrink-0 bg-white rounded-2xl border border-[#DCE8F2] p-4 shadow-2xs">
            <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-3 px-2 leading-snug">
              DASAR HUKUM &amp; KEBIJAKAN
            </p>
            <nav className="flex flex-col gap-1">
              {kebijakanItems.map((item) => {
                const isCurrent = item.slug === "referensi-hukum";
                return (
                  <Link
                    key={item.id}
                    to={item.route || "/legalitas"}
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

          {/* KONTEN UTAMA KANAN */}
          <div className="flex-1 w-full min-w-0">
            
            {/* DOKUMEN ACUAN CARD */}
            <div className="bg-white rounded-2xl border border-[#DCE8F2] p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#DCEEF9] flex items-center justify-center shrink-0">
                  <BookText className="w-6 h-6 text-[#235D8A]" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                    DOKUMEN ACUAN
                  </p>
                  <h2 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                    Kitab Undang-Undang Hukum Perdata (KUHPerdata)
                  </h2>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                    Empat buku lengkap. Pembahasan JUSTIFY berfokus pada Buku III tentang Perikatan.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadPdf}
                className="shrink-0 bg-[#31658B] hover:bg-[#244f6e] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition cursor-pointer shadow-xs"
              >
                Unduh PDF
              </button>
            </div>

            {/* LANGSUNG KE BUKU */}
            <div className="mt-6">
              <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-3">
                LANGSUNG KE BUKU
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {kuhperdataBooks.map((book) => {
                  const isActive = book.id === activeBookId;
                  return (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => handleSelectBook(book.id)}
                      className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#31658B] border-[#31658B] text-white shadow-sm"
                          : "bg-white border-[#DCE8F2] text-slate-800 hover:border-[#8ABCE0]"
                      }`}
                    >
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold">{book.shortTitle}</span>
                        {book.isFocus && (
                          <span
                            className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                              isActive
                                ? "bg-white/20 text-white"
                                : "bg-[#E6F2FA] text-[#1E5C8A]"
                            }`}
                          >
                            Fokus JUSTIFY
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-[11px] font-semibold mt-1 ${
                          isActive ? "text-white/95" : "text-slate-700"
                        }`}
                      >
                        {book.title}
                      </p>
                      <p
                        className={`text-[10px] mt-1 ${
                          isActive ? "text-white/75" : "text-slate-400"
                        }`}
                      >
                        {book.pasalRange}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* READER PANEL */}
            <div
              className={`mt-6 rounded-2xl border border-[#DCE8F2] bg-[#E8F1F7] overflow-hidden shadow-xs ${
                isFullscreen ? "fixed inset-4 z-50 m-0 flex flex-col" : ""
              }`}
            >
              {/* TOP TOOLBAR */}
              <div className="bg-white border-b border-[#DCE8F2] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Cari pasal, mis. Pasal 1320"
                  className="w-full sm:w-64 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs text-slate-700 placeholder:text-slate-400 focus:border-[#31658B] focus:outline-none focus:bg-white"
                />

                <div className="flex items-center gap-3 text-xs text-slate-600 ml-auto">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveChapterIndex((prev) => Math.max(prev - 1, 0))
                      }
                      disabled={safeChapterIndex === 0}
                      className="p-1 rounded hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
                      aria-label="Bab sebelumnya"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <span className="text-[11px] font-medium">
                      Hal. {safeChapterIndex + 1} dari {chapters.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveChapterIndex((prev) =>
                          Math.min(prev + 1, chapters.length - 1)
                        )
                      }
                      disabled={safeChapterIndex >= chapters.length - 1}
                      className="p-1 rounded hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
                      aria-label="Bab berikutnya"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>

                  <div className="h-4 w-px bg-slate-200"></div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => Math.max(z - 10, 80))}
                      className="p-1 rounded hover:bg-slate-100 cursor-pointer"
                      aria-label="Perkecil teks"
                    >
                      <Minus size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => Math.min(z + 10, 130))}
                      className="p-1 rounded hover:bg-slate-100 cursor-pointer"
                      aria-label="Perbesar teks"
                    >
                      <Plus size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsFullscreen((prev) => !prev)}
                      className="p-1 rounded hover:bg-slate-100 cursor-pointer ml-1"
                      aria-label="Layar penuh"
                    >
                      {isFullscreen ? (
                        <Minimize2 size={13} />
                      ) : (
                        <Maximize2 size={13} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* BODY: DAFTAR ISI + LEMBAR PASAL */}
              <div
                className={`flex flex-col md:flex-row ${
                  isFullscreen ? "flex-1 overflow-hidden" : "min-h-[440px]"
                }`}
              >
                {/* DAFTAR ISI KIRI */}
                <aside className="w-full md:w-60 shrink-0 bg-white border-b md:border-b-0 md:border-r border-[#DCE8F2] p-4 overflow-y-auto max-h-[480px]">
                  <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-3 px-2">
                    DAFTAR ISI, {activeBook.shortTitle.toUpperCase()}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {chapters.map((chapter, idx) => {
                      const isSelected = idx === safeChapterIndex;
                      return (
                        <li key={chapter.roman}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveChapterIndex(idx);
                              setHighlightedPasal(chapter.pasals[0]?.pasal || "");
                            }}
                            className={`w-full text-left px-2.5 py-2 rounded-lg text-[11px] flex items-start gap-2.5 transition cursor-pointer ${
                              isSelected
                                ? "bg-[#D5E7F5] text-[#145585] font-bold"
                                : "text-slate-600 hover:bg-slate-50 font-medium"
                            }`}
                          >
                            <span className="w-6 shrink-0 font-bold text-[#2B6B9B]">
                              {chapter.roman}
                            </span>
                            <span className="leading-snug">{chapter.title}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </aside>

                {/* LEMBAR DOKUMEN PASAL KANAN */}
                <div className="flex-1 p-5 sm:p-8 overflow-y-auto flex justify-center items-start">
                  <div
                    className="bg-white w-full max-w-2xl rounded-md shadow-xs border border-slate-200/70 px-6 sm:px-10 py-8 sm:py-10 transition-all"
                    style={{ fontSize: `${zoomLevel}%` }}
                  >
                    <div className="text-center mb-8">
                      <p className="text-[10px] tracking-[0.2em] text-slate-400 uppercase font-semibold">
                        {activeBook.heading}
                      </p>
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#1E5C8A] mt-1 tracking-wide">
                        {activeBook.headingUpper}
                      </h3>
                      <p className="text-[10px] tracking-[0.15em] text-slate-400 uppercase mt-3">
                        BAB {activeChapter?.roman}
                      </p>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800 uppercase mt-1">
                        {activeChapter?.title}
                      </h4>
                    </div>

                    <div className="flex flex-col gap-4">
                      {activeChapter?.pasals.map((item) => {
                        const isHighlighted = highlightedPasal === item.pasal;
                        return (
                          <div
                            key={item.pasal}
                            onClick={() => setHighlightedPasal(item.pasal)}
                            className={`p-4 rounded-lg transition-colors cursor-pointer ${
                              isHighlighted
                                ? "bg-[#FDF2CE]"
                                : "hover:bg-slate-50"
                            }`}
                          >
                            <p className="text-xs font-bold text-slate-900">
                              {item.pasal}
                            </p>
                            <p className="text-xs text-slate-700 leading-relaxed mt-1">
                              {item.text}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
