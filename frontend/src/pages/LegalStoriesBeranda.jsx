import { useState } from "react";
import { Menu, Search, Smile } from "lucide-react";

import LegalApproach from "../assets/images/electronic-approach.png";
import JualBeli from "../assets/images/kasus-jual-beli.png";
import SewaMenyewa from "../assets/images/kasus-sewa-menyewa.png";
import KontrakKerja from "../assets/images/kasus-kontrak-kerja.png";

export default function LegalStoriesBeranda() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const stories = [
    {
      id: 1,
      category: "Kasus Jual Beli",
      image: JualBeli,
    },
    {
      id: 2,
      category: "Kasus Sewa Menyewa",
      image: SewaMenyewa,
    },
    {
      id: 3,
      category: "Kasus Kontrak Kerja",
      image: KontrakKerja,
    },
  ];

  const filteredStories = stories.filter((story) =>
    story.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white font-sans text-black">

      {/* NAVBAR */}
      <header className="relative flex h-[58px] items-center justify-between px-7">

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          type="button"
        >
          <Menu size={30} strokeWidth={3} />
        </button>

        {/* SEARCH BAR */}
        <div className="absolute left-[86px] flex h-[21px] w-[min(42vw,305px)] items-center rounded-md border border-[#83B8D5] px-1.5">
          <Search size={13} className="mr-1.5 shrink-0" />

          <input
            type="text"
            placeholder="Cari Kasus"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-[9px] outline-none placeholder:text-gray-400"
          />
        </div>

        {/* USER PROFILE */}
        <div className="flex items-center gap-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D1E8F0] text-sm font-semibold text-[#176B91]">
            U
          </div>

          <div className="text-[8px] leading-3">
            <p className="text-gray-400">Halo,</p>

            <p className="flex items-center gap-1 font-semibold">
              User
              <Smile
                size={12}
                className="fill-[#258BD1] text-[#258BD1]"
                stroke="white"
              />
            </p>
          </div>
        </div>

        {/* DROPDOWN */}
        {menuOpen && (
          <div className="absolute left-5 top-14 z-30 w-48 rounded-lg border bg-white p-4 shadow-lg">
            <nav className="flex flex-col gap-3 text-sm">
              <a href="/">Home</a>
              <a href="/pusat-edukasi">Pusat Edukasi</a>
              <a href="/quiz">Quiz</a>
              <a href="/legal-stories">Legal Stories</a>
            </nav>
          </div>
        )}

      </header>

      {/* CONTENT */}
      <main className="ml-[12%] mr-[3%] max-w-[1100px] pb-12">

        {/* BANNER */}
        <section className="mt-[17px] flex min-h-[152px] items-center justify-between rounded-xl bg-[#D1E8EF] px-[22px] py-4">

          {/* TEXT */}
          <div className="max-w-[55%]">
            <h1 className="text-[21px] font-bold leading-[1.4]">
              What Would You Do?
              <br />
              Explore the Case
            </h1>

            {/* SLIDER */}
            <div className="mt-5 flex gap-[7px]">
              {[1, 2, 3, 4].map((item) => (
                <span
                  key={item}
                  className="h-[10px] w-[42px] rounded-full bg-white"
                />
              ))}
            </div>
          </div>

          {/* ILLUSTRATION */}
          <div className="flex w-[34%] justify-center">
            <img
              src={LegalApproach}
              alt="Electronic Approach"
              className="h-[117px] w-full max-w-[164px] rounded-xl bg-white object-contain p-1"
            />
          </div>

        </section>

        {/* ALL STORY */}
        <section id="all-story" className="mt-[42px] px-[9px]">

          {/* HEADING */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[17px] font-normal">
                All Story
              </h2>

              <p className="text-[8px] text-gray-400">
                Complete the story, learn the law
              </p>
            </div>

            <a
              href="#all-story"
              className="text-[9px] font-medium"
            >
              Lihat semua
            </a>
          </div>

          {/* DIVIDER */}
          <div className="mt-[5px] h-px w-full bg-[#72B8DF]" />

          {/* STORY LIST */}
          <div className="mt-[22px] grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {filteredStories.map((story) => (
              <article
                key={story.id}
                className="group relative aspect-[1.64/1] overflow-hidden rounded-xl bg-[#226987]"
              >

                {/* STORY IMAGE */}
                <img
                  src={story.image}
                  alt={story.category}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* CATEGORY LABEL */}
                <div className="absolute left-[7px] top-[7px] rounded-sm bg-white px-1.5 py-1 text-[7px] font-medium">
                  {story.category}
                </div>

                {/* START BUTTON */}
                <button
                  type="button"
                  className="absolute bottom-[7px] right-[7px] rounded-full bg-[#258BD1] px-3 py-1 text-[8px] font-medium text-white hover:bg-[#176B91]"
                >
                  Mulai Story
                </button>

              </article>
            ))}

            {filteredStories.length === 0 && (
              <p className="col-span-full py-8 text-center text-sm text-gray-400">
                Kasus tidak ditemukan.
              </p>
            )}

          </div>
        </section>

      </main>
    </div>
  );
}
