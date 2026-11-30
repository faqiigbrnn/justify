
import {
  House,
  BookOpen,
  ScrollText,
  Scale,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import JustifyLogo from "../../assets/images/justify-logo.png";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const mainMenus = [
    { name: "Beranda", icon: House, path: "/beranda" },
    { name: "Pusat Edukasi", icon: BookOpen, path: "/beranda/pusat-edukasi" },
    { name: "Legal Stories", icon: ScrollText, path: "/beranda/legal-stories" },
  ];

  const bottomMenus = [
    { name: "Legalitas & Kebijakan", icon: Scale, path: "/legalitas" },
    { name: "Pengaturan", icon: Settings, path: "/pengaturan" },
    { name: "Log Out", icon: LogOut, path: "/login" },
  ];

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setShowLogoutModal(false);
    setMenuOpen(false);

    navigate("/landing-page");
  };

  // RENDER MENU
  const renderMenus = (menus) =>
    menus.map((menu) => {
      const Icon = menu.icon;

      const active =
        location.pathname === menu.path ||
        (menu.path !== "/beranda" &&
          location.pathname.startsWith(menu.path));

      // MENU LOGOUT
      if (menu.name === "Log Out") {
        return (
          <button
            key={menu.name}
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setShowLogoutModal(true);
            }}
            className="flex w-full min-h-10 items-center gap-3 rounded-lg border border-[#91C5E5] px-3 py-2 text-xs font-medium text-[#1676B5] transition duration-200 hover:bg-[#EAF6FC]"
          >
            <Icon size={17} strokeWidth={1.8} />
            <span className="leading-snug">{menu.name}</span>
          </button>
        );
      }

      return (
        <Link
          key={menu.name}
          to={menu.path}
          onClick={() => setMenuOpen(false)}
          className={`flex min-h-10 items-center gap-3 rounded-lg border px-3 py-2 text-xs font-medium transition duration-200 ${
            active
              ? "border-[#258BD1] bg-[#EAF6FC] text-[#1676B5]"
              : "border-[#91C5E5] text-[#1676B5] hover:bg-[#EAF6FC]"
          }`}
        >
          <Icon size={17} strokeWidth={1.8} />
          <span className="leading-snug">{menu.name}</span>
        </Link>
      );
    });

  return (
    <>
      {/* HEADER MOBILE */}
      <header className="md:hidden sticky top-0 z-50 w-full h-14 bg-white border-b border-[#D5E8F4] shadow-sm flex items-center justify-between px-4">

        {/* Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 rounded-lg text-[#1676B5] hover:bg-[#EAF6FC] transition"
          aria-label={menuOpen ? "Tutup sidebar" : "Buka sidebar"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        {/* Profil Pengguna */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#D5EAF5] flex items-center justify-center text-[#1676B5] font-semibold text-sm">
            U
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-[9px] text-gray-500">
              Halo,
            </span>
            <span className="text-[10px] font-semibold text-slate-800">
              User
            </span>
          </div>
        </div>
      </header>

      {/* SIDEBAR DESKTOP */}
      <aside className="hidden md:flex fixed left-0 top-0 z-50 h-screen w-50 flex-col overflow-y-auto border-r-2 border-[#258BD1] bg-white px-5 py-7">

        {/* LOGO */}
        <div className="mb-3 flex justify-center">
          <Link to="/beranda">
            <img
              src={JustifyLogo}
              alt="JUSTIFY Logo"
              className="h-30 w-auto object-contain"
            />
          </Link>
        </div>

        {/* MENU UTAMA */}
        <nav className="flex flex-col gap-3">
          {renderMenus(mainMenus)}
        </nav>

        {/* PEMISAH */}
        <div className="my-8 border-t border-[#91C5E5]" />

        {/* MENU BAWAH */}
        <nav className="flex flex-col gap-3">
          {renderMenus(bottomMenus)}
        </nav>
      </aside>

      {/* OVERLAY MOBILE */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 z-60 bg-black/30"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* DRAWER MOBILE */}
      <aside
        className={`md:hidden fixed top-0 left-0 bottom-0 z-70 w-65 max-w-[80vw] bg-white border-r border-[#258BD1] shadow-xl overflow-y-auto transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* HEADER DRAWER */}
        <div className="h-20 flex items-center justify-between px-5 border-b border-[#D5E8F4]">

          {/* LOGO */}
          <Link
            to="/beranda"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={JustifyLogo}
              alt="JUSTIFY Logo"
              className="h-16 w-auto object-contain"
            />
          </Link>

          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="p-2 rounded-lg text-[#1676B5] hover:bg-[#EAF6FC] transition"
            aria-label="Tutup sidebar"
          >
            <X size={25} />
          </button>
        </div>

        {/* MENU UTAMA */}
        <nav className="flex flex-col gap-3 px-5 pt-6">
          {renderMenus(mainMenus)}
        </nav>

        {/* PEMISAH */}
        <div className="my-7 mx-5 border-t border-[#91C5E5]" />

        {/* MENU BAWAH */}
        <nav className="flex flex-col gap-3 px-5 pb-6">
          {renderMenus(bottomMenus)}
        </nav>
      </aside>

      {/* MODAL KONFIRMASI LOGOUT */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowLogoutModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ICON */}
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-[#EAF6FC] flex items-center justify-center">
                <LogOut
                  size={26}
                  className="text-[#1676B5]"
                />
              </div>
            </div>

            {/* TITLE */}
            <h2 className="text-lg font-bold text-gray-900 text-center mb-2">
              Keluar dari Akun?
            </h2>

            {/* DESCRIPTION */}
            <p className="text-sm text-gray-500 text-center mb-6">
              Apakah kamu yakin ingin keluar dari akun JUSTIFY?
            </p>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 rounded-lg border border-gray-300 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 rounded-lg bg-[#2071a3] py-2.5 text-sm font-medium text-white hover:bg-[#185a82] transition"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
