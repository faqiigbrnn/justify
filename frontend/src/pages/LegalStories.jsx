
import { Link, useLocation } from "react-router-dom";
import LegalApproach from "../assets/images/legal-approach.png";
import JualBeli from "../assets/images/legal-stories/jual-beli/rumahdanandi.png";
import SewaMenyewa from "../assets/images/legal-stories/jual-beli/sewa-rumah.png";
import KontrakKerja from "../assets/images/legal-stories/jual-beli/kontrak-kerja.png";

export default function LegalStories() {
  const stories = [
    {
      id: 1,
      slug: "jual-beli",
      category: "Kasus Jual Beli",
      title: "Permasalahan dalam Transaksi Jual Beli",
      image: JualBeli,
    },
    {
      id: 2,
      slug: "sewa-menyewa",
      category: "Kasus Sewa Menyewa",
      title: "Permasalahan dalam Perjanjian Sewa Menyewa",
      image: SewaMenyewa,
    },
    {
      id: 3,
      slug: "kontrak-kerja",
      category: "Kontrak Kerja",
      title: "Memahami Hak dan Kewajiban dalam Kontrak",
      image: KontrakKerja,
    },
  ];

  const location = useLocation();
  const isLoggedIn = location.pathname.startsWith("/beranda");

  const allStoriesPath = isLoggedIn
    ? "/beranda/legal-stories/all"
    : "/legal-stories/all";

  return (
    <div className="mx-auto w-full max-w-300 px-3 pt-5 sm:px-5 sm:pt-8 lg:px-0 lg:pt-10">
      {/* BANNER */}
      <section className="flex min-h-31.25 items-center justify-between overflow-hidden rounded-2xl border border-[#258BD1] bg-white px-3 py-4 sm:min-h-37.5 sm:px-6 sm:py-6 md:px-10 md:py-8">
        <div className="w-[58%] sm:w-1/2">
          <h1 className="text-base font-semibold leading-snug text-black sm:text-xl md:text-2xl">
            What Would You Do?
            <br />
            Explore the Case
          </h1>

          <div className="mt-3 flex gap-1.5 sm:mt-5 sm:gap-2">
            <span className="h-1.5 w-6 rounded-full bg-[#B6D9E6] sm:h-2 sm:w-9" />
            <span className="h-1.5 w-6 rounded-full bg-[#B6D9E6] sm:h-2 sm:w-9" />
            <span className="h-1.5 w-6 rounded-full bg-[#B6D9E6] sm:h-2 sm:w-9" />
            <span className="h-1.5 w-6 rounded-full bg-[#B6D9E6] sm:h-2 sm:w-9" />
          </div>
        </div>

        <div className="flex w-[38%] items-center justify-end sm:w-1/3">
          <img
            src={LegalApproach}
            alt="Legal Approach Illustration"
            className="h-24 w-full max-w-27.5 object-contain sm:h-28 sm:max-w-45 md:h-32 md:max-w-55"
          />
        </div>
      </section>

      {/* HEADER ALL STORY */}
      <section className="mt-5 sm:mt-7">
        <div className="flex items-center justify-between border-b border-[#9FC8D6] pb-2">
          <div>
            <h2 className="text-base font-medium text-[#202020] sm:text-lg">
              All Story
            </h2>
            <p className="text-[9px] text-gray-500 sm:text-[11px]">
              Complete the story, learn the law
            </p>
          </div>

          <Link
            to={allStoriesPath}
            className="text-[10px] font-medium text-black transition hover:text-[#258BD1] sm:text-xs"
          >
            Lihat semua
          </Link>
        </div>
      </section>

      {/* STORY CARDS */}
      <section
        id="stories"
        className="mt-4 grid grid-cols-2 gap-3 pb-8 sm:mt-5 sm:gap-5 lg:grid-cols-3"
      >
        {stories.map((story) => (
          <div
            key={story.id}
            className="group relative h-36.25 overflow-hidden rounded-xl bg-gray-300 shadow-sm sm:h-47.5 lg:h-50"
          >
            <img
              src={story.image}
              alt={story.title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />

            {/* CATEGORY */}
            <div className="absolute left-2 top-2 z-10 sm:left-3 sm:top-3">
              <span className="rounded-sm bg-white/90 px-1.5 py-1 text-[8px] font-semibold text-gray-800 shadow-xs sm:px-2.5 sm:text-[10px]">
                {story.category}
              </span>
            </div>

            {/* TITLE */}
            <div className="absolute bottom-10 left-2 right-2 z-10 sm:bottom-12 sm:left-3 sm:right-3">
              <p className="line-clamp-2 leading-relaxed text-[10px] font-semibold text-white drop-shadow-md sm:text-xs">
                {story.title}
              </p>
            </div>

            {/* BUTTON */}
            <div className="absolute bottom-2 right-2 z-10 sm:bottom-3 sm:right-3">
              <Link
                to={`/legal-stories/${story.slug}`}
                className="inline-block cursor-pointer rounded-md bg-[#258BD1] px-2 py-1 text-[9px] font-semibold text-white shadow transition hover:bg-[#17658B] sm:px-3.5 sm:py-1.5 sm:text-[11px]"
              >
                Mulai Story
              </Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
