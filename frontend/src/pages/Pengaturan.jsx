
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  KeyRound,
  BookOpen,
  BookMarked,
  CircleCheck,
  History,
  Headset,
  Pencil,
  ChevronRight,
  LogOut,
} from "lucide-react";

import { getProfile } from "../services/userService";

export default function PengaturanAkun() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const profile = await getProfile();
        setUser(profile);
      } catch (error) {
        console.error("Gagal mengambil profil:", error);

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/landing-page");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const learningActivities = [
    {
      id: 1,
      title: "Cerita Berlangsung",
      description: "Lanjutkan cerita yang belum selesai.",
      icon: BookMarked,
      link: "/aktivitas-belajar/berlangsung",
    },
    {
      id: 2,
      title: "Cerita Selesai",
      description: "Lihat cerita yang telah diselesaikan.",
      icon: CircleCheck,
      link: "/aktivitas-belajar/selesai",
    },
    {
      id: 3,
      title: "Riwayat Belajar",
      description: "Pantau perjalanan belajarmu.",
      icon: History,
      link: "/aktivitas-belajar/riwayat",
    },
  ];

  return (
    <div className="min-h-screen w-full">
      <div className="mx-auto w-full max-w-300 px-4 pb-8 sm:px-5 sm:pb-10">

        {/* Header */}
        <section className="mb-5 sm:mb-6">
          <h1 className="text-xl font-bold text-[#142F55] sm:text-2xl md:text-3xl">
            Pengaturan Akun
          </h1>

          <p className="mt-1 text-xs text-[#53758B] sm:text-sm">
            Kelola informasi dan kenyamanan akunmu.
          </p>
        </section>

        {/* Main Content */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">

          {/* Left Column */}
          <div className="space-y-4 lg:col-span-2">

            {/* Profile Settings */}
            <div className="rounded-2xl bg-white p-4 shadow-sm sm:p-5">

              <div className="mb-4 flex items-center gap-3">
                <UserRound
                  size={30}
                  className="shrink-0 fill-[#1684B5] text-[#1684B5] sm:size-8"
                />

                <div className="min-w-0">
                  <h2 className="font-bold text-[#142F55]">
                    Pengaturan Profil
                  </h2>
                  <p className="text-xs text-gray-500">
                    Kelola informasi profil akunmu.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-xl bg-[#EAF6FB] p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">

                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D1EAF5] sm:h-12 sm:w-12">
                    <span className="text-xl font-bold text-[#1684B5]">
                      {loading
                        ? "..."
                        : user?.full_name?.trim()?.charAt(0).toUpperCase() || "U"}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-[#142F55]">
                      {loading
                        ? "Memuat profil..."
                        : user?.full_name || "Nama Pengguna"}
                    </h3>

                    <p className="truncate text-xs text-gray-500">
                      {loading ? "Memuat email..." : user?.email || "-"}
                    </p>
                  </div>
                </div>

                <Link
                  to="/pengaturan/profil"
                  className="flex w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#D1EAF5] px-3 py-2 text-xs font-semibold text-[#1684B5] transition hover:bg-[#B9DFEF] sm:w-auto"
                >
                  <Pencil size={13} />
                  Edit Profil
                  <ChevronRight size={15} className="sm:hidden" />
                </Link>
              </div>
            </div>

            {/* Password Settings */}
            <div className="rounded-2xl bg-white p-4 shadow-sm sm:p-5">

              <div className="mb-4 flex items-center gap-3">
                <KeyRound
                  size={30}
                  className="shrink-0 text-[#1684B5] sm:size-8"
                />

                <div className="min-w-0">
                  <h2 className="font-bold text-[#142F55]">
                    Keamanan Akun
                  </h2>
                  <p className="text-xs text-gray-500">
                    Jaga keamanan akun JUSTIFY.
                  </p>
                </div>
              </div>

              <Link
                to="/pengaturan/password"
                className="flex items-center justify-between gap-2 rounded-xl bg-[#EAF6FB] p-3 transition hover:bg-[#DDF0F7] sm:px-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D1EAF5] sm:h-11 sm:w-11">
                    <KeyRound size={21} className="text-[#1684B5] sm:size-6" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#142F55]">
                      Ubah Password
                    </h3>
                    <p className="text-xs leading-relaxed text-gray-500">
                      Perbarui password untuk keamanan akun.
                    </p>
                  </div>
                </div>

                <ChevronRight
                  size={20}
                  className="shrink-0 text-[#1684B5]"
                />
              </Link>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">

            {/* Learning Activities */}
            <div className="rounded-2xl bg-white p-4 shadow-sm sm:p-5">

              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1684B5] sm:h-11 sm:w-11">
                  <BookOpen size={21} className="text-white sm:size-5.5" />
                </div>

                <h2 className="font-bold text-[#142F55]">
                  Aktivitas Belajar
                </h2>
              </div>

              <div className="space-y-1">
                {learningActivities.map((activity) => {
                  const Icon = activity.icon;

                  return (
                    <Link
                      key={activity.id}
                      to={activity.link}
                      className="flex items-center gap-3 rounded-lg border-b border-gray-100 px-1 py-3 transition last:border-0 hover:bg-[#F3FAFD]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF6FB] sm:h-11 sm:w-11">
                        <Icon size={21} className="text-[#1684B5] sm:size-5.5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-medium text-[#142F55]">
                          {activity.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-gray-500">
                          {activity.description}
                        </p>
                      </div>

                      <ChevronRight
                        size={18}
                        className="shrink-0 text-[#1684B5]"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Help Section */}
            <div className="relative overflow-hidden rounded-2xl border border-[#B9DFEF] bg-[#DDF0F7] p-4 sm:p-5">

              <div className="relative z-10 flex items-start gap-3">
                <Headset
                  size={27}
                  className="shrink-0 text-[#1684B5] sm:size-7.5"
                />

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#142F55]">
                    Butuh Bantuan?
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-[#53758B]">
                    Jika mengalami kendala pada akunmu,
                    hubungi tim bantuan kami.
                  </p>

                  <Link
                    to="/bantuan"
                    className="mt-2 inline-block text-xs font-semibold text-[#1684B5] underline hover:text-[#17658B]"
                  >
                    Hubungi Kami →
                  </Link>
                </div>
              </div>

              <Headset
                size={60}
                className="absolute -right-2 bottom-1 text-[#B9DFEF] opacity-70"
              />
            </div>
          </div>
        </section>

        {/* Logout */}
        <section className="mt-4">
          <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FDE7E9]">
                <LogOut size={21} className="text-[#E54855]" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#E54855]">
                  Keluar Akun
                </h3>
                <p className="text-xs text-gray-500">
                  Keluar dari akun JUSTIFY.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowLogoutModal(true)}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#F16B75] px-4 py-2.5 text-xs font-semibold text-[#E54855] transition hover:bg-[#FDE7E9] sm:w-auto"
            >
              <LogOut size={15} />
              Logout
            </button>
          </div>
        </section>

      </div>
      {showLogoutModal && (
  <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 px-4">
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF6FC]">
        <LogOut size={26} className="text-[#1676B5]" />
      </div>

      <h2 className="text-center text-lg font-bold text-[#142F55]">
        Keluar dari Akun?
      </h2>

      <p className="mt-2 text-center text-sm leading-relaxed text-gray-500">
        Apakah kamu yakin ingin keluar dari akun JUSTIFY?
      </p>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => setShowLogoutModal(false)}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
        >
          Batal
        </button>

        <button
          onClick={handleLogout}
          className="flex-1 rounded-lg bg-[#2071a3] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Ya, Keluar
        </button>
      </div>
    </div>
  </div>
)}
    </div>
    
  );
}
