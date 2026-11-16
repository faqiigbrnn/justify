import {
  House,
  BookOpen,
  ScrollText,
  Scale,
  Settings,
  LogOut,
  GraduationCap,
  Grid2X2,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import JustifyLogo from "../assets/images/justify-logo.png";

export default function Sidebar() {
  const location = useLocation();

  const mainMenus = [
    { name: "Beranda", icon: House, path: "/beranda" },
    { name: "Pusat Edukasi", icon: BookOpen, path: "/pusat-edukasi" },
    { name: "Legal Stories", icon: ScrollText, path: "/legal-stories" },
  ];

  const bottomMenus = [
    { name: "Legalitas & Kebijakan", icon: Scale, path: "/legalitas" },
    { name: "Pengaturan", icon: Settings, path: "/pengaturan" },
    { name: "Log Out", icon: LogOut, path: "/login" },
  ];

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[142px] flex-col border-r-2 border-[#258BD1] bg-white px-4 py-6">

      {/* LOGO */}
      <div className="mb-6 flex justify-center">
        <img
          src={JustifyLogo}
          alt="JUSTIFY Logo"
          className="h-[48px] w-auto object-contain"
        />
      </div>

      {/* MENU UTAMA */}
      <nav className="flex flex-col gap-2">
        {mainMenus.map((menu) => {
          const Icon = menu.icon;
          const active = location.pathname === menu.path;

          return (
            <Link
              key={menu.name}
              to={menu.path}
              className={`flex h-[23px] items-center gap-3 rounded-md border px-3 text-[9px] font-medium transition ${
                active
                  ? "border-[#258BD1] bg-[#EAF6FC] text-[#1676B5]"
                  : "border-[#91C5E5] text-[#1676B5] hover:bg-[#EAF6FC]"
              }`}
            >
              <Icon size={11} />
              <span>{menu.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* PEMISAH */}
      <div className="my-7 border-t border-[#91C5E5]" />

      {/* MENU BAWAH */}
      <nav className="flex flex-col gap-2">
        {bottomMenus.map((menu) => {
          const Icon = menu.icon;

          return (
            <Link
              key={menu.name}
              to={menu.path}
              className="flex min-h-[25px] items-center gap-3 rounded-md border border-[#91C5E5] px-3 py-1 text-[9px] font-medium text-[#1676B5] transition hover:bg-[#EAF6FC]"
            >
              <Icon size={11} />
              <span>{menu.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
