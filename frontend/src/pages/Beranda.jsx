
import {
  CircleUserRound,
  CircleHelp,
  Zap,
  Smile,
} from "lucide-react";

import Sidebar from "../components/Sidebarr";

import EducationImage from "../assets/images/lawyer-illustrationn.png";
import StoriesImage from "../assets/images/legal-approachh.png";

export default function Beranda() {
  return (
    <div className="min-h-screen bg-[#D2EAF0]">
      <Sidebar />

      <main className="ml-[142px] min-h-screen px-6 py-5">

        {/* USER PROFILE */}
        <div className="mb-6 flex justify-end">
          <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 shadow-sm">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D2EAF0] text-[#1676B5]">
              <CircleUserRound size={19} />
            </div>

            <div className="text-[7px] leading-tight text-gray-500">
              Halo,
              <p className="text-[8px] font-bold text-gray-800">
                User
              </p>
            </div>
          </div>
        </div>

        {/* WELCOME CARD */}
        <section className="rounded-xl border border-[#91C5E5] bg-white px-6 py-5">
          <h1 className="flex items-center gap-1 text-[16px] font-bold text-gray-900">
            Selamat Datang, User
            <Smile
              size={17}
              className="text-[#258BD1]"
              strokeWidth={2.5}
            />
          </h1>

          <p className="mt-1 text-[9px] text-gray-700">
            Perjalanan Belajarmu di Justify masih panjang!
          </p>

          <div className="mt-3 flex items-center gap-2 text-[11px] font-bold text-gray-800">
            <CircleHelp size={12} className="text-[#258BD1]" />
            0 XP
          </div>

          <div className="mt-1 flex items-center gap-2 text-[11px] font-bold text-gray-800">
            <Zap size={12} className="fill-[#258BD1] text-[#258BD1]" />
            7 Hari Streak
          </div>
        </section>

        {/* ALL FEATURES */}
        <section className="mt-6">
          <div className="border-b border-[#91C5E5] pb-2">
            <h2 className="text-[12px] font-bold text-gray-900">
              All Features
            </h2>

            <p className="text-[9px] text-gray-700">
              Explore everything JUSTIFY has to offer.
            </p>
          </div>

          {/* FEATURE CARDS */}
          <div className="mt-2 grid grid-cols-2 gap-5 px-2">

            {/* PUSAT EDUKASI */}
            <Link
              to="/pusat-edukasi"
              className="group relative flex h-[116px] items-center justify-center overflow-hidden rounded-md bg-white p-2 transition hover:shadow-md"
            >
              <img
                src={EducationImage}
                alt="Pusat Edukasi"
                className="h-full w-full object-contain"
              />

              <div className="absolute bottom-2 rounded-md bg-[#258BD1]/80 px-4 py-1 text-[9px] font-medium text-white">
                Pusat Edukasi
              </div>
            </Link>

            {/* LEGAL STORIES */}
            <Link
              to="/legal-stories"
              className="group relative flex h-[116px] items-center justify-center overflow-hidden rounded-md bg-white p-2 transition hover:shadow-md"
            >
              <img
                src={StoriesImage}
                alt="Legal Stories"
                className="h-full w-full object-contain"
              />

              <div className="absolute bottom-2 rounded-md bg-[#258BD1]/80 px-4 py-1 text-[9px] font-medium text-white">
                Legal Stories
              </div>
            </Link>

          </div>
        </section>
      </main>
    </div>
  );
}
