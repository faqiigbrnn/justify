
import { useState } from "react";
import { Link } from "react-router-dom";
import jualbeli from "../assets/images/legal-stories/jual-beli/rumahdanandi.png";
import kontrakkerja from "../assets/images/legal-stories/jual-beli/kontrak-kerja.png";
import sewa from "../assets/images/legal-stories/jual-beli/sewa-rumah.png";

const casesData = [
  {
    id: 1,
    slug: "jual-beli",
    category: "Kasus Jual Beli",
    title: "Sengketa Jual Beli Tanah",
    description: "Ketika kesepakatan jual beli tanah berubah menjadi sengketa.",
    image: jualbeli,
  },
  {
    id: 2,
    slug: "kontrak-kerja",
    category: "Perjanjian Kontrak",
    title: "Kontrak Kerja",
    description:
      "Memahami Hak, Kewajiban dan Hal yang perlu diperhatikan sebelum tanda tangan",
    image: kontrakkerja,
  },
  {
    id: 3,
    slug: "sewa-menyewa",
    category: "Kasus Sewa Menyewa",
    title: "Sengketa Sewa Rumah",
    description:
      "Atap bocor dan barang penyewa rusak, siapa yang bertanggung jawab?",
    image: sewa,
  },
];

export default function AllCases() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCases = casesData.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-7xl px-3 py-6 sm:px-6 sm:py-8 lg:px-12 lg:py-10">
        {/* HEADER */}
        <div className="mb-5 flex flex-col gap-3 border-b border-[#258BD1] pb-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div>
            <h1 className="text-xl font-normal tracking-tight text-black sm:text-2xl md:text-3xl">
              All Cases
            </h1>
            <p className="mt-0.5 text-[10px] font-normal text-gray-400 sm:text-xs">
              Complete the story, learn the law
            </p>
          </div>

          {/* SEARCH BAR */}
          <div className="relative w-full sm:w-64 md:w-80">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-800">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
                />
              </svg>
            </span>

            <input
              type="text"
              placeholder="Cari Kasus"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-[#258BD1] bg-white py-2 pl-9 pr-3 text-[11px] text-gray-800 outline-none transition placeholder:text-gray-400 focus:ring-1 focus:ring-[#258BD1] sm:py-1.5 sm:pr-4 sm:text-xs"
            />
          </div>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {filteredCases.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs transition hover:shadow-md sm:rounded-2xl"
            >
              {/* IMAGE */}
              <div className="relative h-24 overflow-hidden bg-slate-200 sm:h-40 lg:h-48">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[9px] font-medium text-gray-400 sm:text-xs">
                    Image Placeholder
                  </div>
                )}

                <span className="absolute left-1.5 top-1.5 z-10 rounded-md bg-white/95 px-1.5 py-1 text-[7px] font-semibold text-gray-800 shadow-xs sm:left-3 sm:top-3 sm:px-3 sm:text-xs">
                  {item.category}
                </span>
              </div>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-4 lg:p-5">
                <div>
                  <h3 className="mb-1 text-xs font-bold leading-snug text-[#2071a3] sm:text-base lg:text-lg">
                    {item.title}
                  </h3>

                  <p className="mb-3 text-[9px] leading-relaxed text-gray-600 sm:mb-4 sm:text-xs">
                    {item.description}
                  </p>
                </div>

                {/* BUTTON */}
                <div className="flex justify-end pt-1">
                  <Link
                    to={`/legal-stories/${item.slug}`}
                    className="inline-block cursor-pointer rounded-full bg-[#2071a3] px-2.5 py-1.5 text-[9px] font-semibold text-white shadow-xs transition hover:bg-[#185a82] sm:px-4 sm:py-1.5 sm:text-xs lg:px-5"
                  >
                    Mulai Kasus
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY SEARCH RESULT */}
        {filteredCases.length === 0 && (
          <div className="py-12 text-center text-xs text-gray-500 sm:text-sm">
            Tidak ada kasus yang ditemukan.
          </div>
        )}
      </main>
    </div>
  );
}
