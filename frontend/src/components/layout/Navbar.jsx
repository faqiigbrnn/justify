
import { Link, NavLink } from "react-router-dom";
import justifyLogo from "../../assets/images/justify-logo.png";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const menuItems = [
    { label: "Home", to: "/" },
    { label: "Pusat Edukasi", to: "/pusat-edukasi" },
    { label: "Legal Stories", to: "/legal-stories" },
  ];

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`w-full bg-white sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 min-h-16 sm:min-h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center justify-center shrink-0"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={justifyLogo}
            alt="JUSTIFY"
            className="h-16 sm:h-20 lg:h-25 w-auto object-contain"
          />
        </Link>

        {/* Menu Desktop */}
        <div className="hidden md:flex items-center gap-5 lg:gap-8 xl:gap-12">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm lg:text-base font-bold transition-colors ${
                  isActive
                    ? "text-[#2071a3]"
                    : "text-slate-900 hover:text-[#2071a3]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Buttons Desktop */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3.5">
          <Link
            to="/register"
            className="rounded-lg border border-[#2071a3] px-3 lg:px-5 py-2 text-xs lg:text-sm font-semibold text-[#2071a3] hover:bg-[#2071a3] hover:text-white transition whitespace-nowrap"
          >
            Join For Free
          </Link>

          <Link
            to="/login"
            className="rounded-lg bg-[#2071a3] px-4 lg:px-6 py-2 text-xs lg:text-sm font-semibold text-white hover:bg-[#185a82] transition"
          >
            Login
          </Link>
        </div>

        {/* Hamburger Mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg text-[#2071a3] hover:bg-[#cfe2eb] transition"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Menu Mobile - Overlay */}
{menuOpen && (
  <div className="absolute top-full right-4 w-[min(280px,calc(100vw-2rem))] md:hidden bg-white border-t border-[#cfe2eb] shadow-lg z-50">
    <div className="flex flex-col px-5 py-4 gap-4">

      {menuItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) =>
            `text-sm font-bold transition-colors ${
              isActive
                ? "text-[#2071a3]"
                : "text-slate-900 hover:text-[#2071a3]"
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}

      <div className="flex flex-col gap-3 pt-3 border-t border-[#e2edf3]">
        <Link
          to="/register"
          onClick={() => setMenuOpen(false)}
          className="w-full text-center rounded-lg border border-[#2071a3] px-5 py-2.5 text-sm font-semibold text-[#2071a3] hover:bg-[#2071a3] hover:text-white transition"
        >
          Join For Free
        </Link>

        <Link
          to="/login"
          onClick={() => setMenuOpen(false)}
          className="w-full text-center rounded-lg bg-[#2071a3] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#185a82] transition"
        >
          Login
        </Link>
      </div>

    </div>
  </div>
)}
    </nav>
  );
}

export default Navbar;
