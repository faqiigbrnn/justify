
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
  const [avatar, setAvatar] = useState("");
  const [loading, setLoading] = useState(true);

  // Mengambil data profil dari backend
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const profile = await getProfile();
        setUser(profile);
        const savedPhoto =
          localStorage.getItem(`profile_photo_${profile?.email}`) ||
          localStorage.getItem("profile_photo") ||
          "";
        setAvatar(savedPhoto);
      } catch (error) {
        console.error("Gagal mengambil profil:", error);

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  // Logout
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
      <div className="mx-auto w-full max-w-300 px-5 pb-10">

        {/* Header */}
        <section className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-[#142F55]">
            Pengaturan Akun
          </h1>
          <p className="text-sm text-[#53758B] mt-1">
            Kelola informasi dan kenyamanan akunmu.
          </p>
        </section>

        {/* Main Content */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Left Column */}
          <div className="lg:col-span-2 space-y-4">

            {/* Profile Settings */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">

              <div className="flex items-center gap-3 mb-4">
                <UserRound
                  size={32}
                  className="text-[#1684B5] fill-[#1684B5]"
                />

                <div>
                  <h2 className="font-bold text-[#142F55]">
                    Pengaturan Profil
                  </h2>
                  <p className="text-xs text-gray-500">
                    Kelola informasi profil akunmu.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 bg-[#EAF6FB] rounded-xl p-3 md:px-4">

                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-[#D1EAF5] flex items-center justify-center overflow-hidden">
                    {avatar ? (
                      <img
                        src={avatar}
                        alt={user?.full_name || "Profil"}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xl font-bold text-[#1684B5]">
                        {loading
                          ? "..."
                          : user?.full_name?.trim()?.charAt(0).toUpperCase() || "U"}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm text-[#142F55]">
                      {loading
                        ? "Memuat profil..."
                        : user?.full_name || "Nama Pengguna"}
                    </h3>

                    <p className="text-xs text-gray-500 truncate">
                      {loading
                        ? "Memuat email..."
                        : user?.email || "-"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to="/pengaturan/profil"
                    className="flex items-center gap-1.5 bg-[#D1EAF5] hover:bg-[#B9DFEF] text-[#1684B5] text-xs font-semibold px-3 py-2 rounded-full transition"
                  >
                    <Pencil size={13} />
                    Edit Profil
                  </Link>

                  <ChevronRight size={20} className="text-[#1684B5]" />
                </div>

              </div>
            </div>

            {/* Password Settings */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">

              <div className="flex items-center gap-3 mb-4">
                <KeyRound size={32} className="text-[#1684B5]" />

                <div>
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
                className="flex items-center justify-between bg-[#EAF6FB] hover:bg-[#DDF0F7] rounded-xl p-3 md:px-4 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#D1EAF5] flex items-center justify-center">
                    <KeyRound size={23} className="text-[#1684B5]" />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#142F55]">
                      Ubah Password
                    </h3>
                    <p className="text-xs text-gray-500">
                      Perbarui password untuk keamanan akun.
                    </p>
                  </div>
                </div>

                <ChevronRight size={20} className="text-[#1684B5]" />
              </Link>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">

            {/* Learning Activities */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">

              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-[#1684B5] flex items-center justify-center">
                  <BookOpen size={22} className="text-white" />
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
                      className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0 hover:bg-[#F3FAFD] rounded-lg px-1 transition"
                    >
                      <div className="w-11 h-11 shrink-0 rounded-full bg-[#EAF6FB] flex items-center justify-center">
                        <Icon size={22} className="text-[#1684B5]" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-[#142F55]">
                          {activity.title}
                        </h3>
                        <p className="text-[11px] text-gray-500 mt-0.5">
                          {activity.description}
                        </p>
                      </div>

                      <ChevronRight
                        size={18}
                        className="text-[#1684B5] shrink-0"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Help Section */}
            <div className="relative overflow-hidden bg-[#DDF0F7] border border-[#B9DFEF] rounded-2xl p-5">

              <div className="flex items-start gap-3 relative z-10">
                <Headset size={30} className="text-[#1684B5] shrink-0" />

                <div>
                  <h3 className="text-sm font-bold text-[#142F55]">
                    Butuh Bantuan?
                  </h3>

                  <p className="text-xs text-[#53758B] mt-1 leading-relaxed">
                    Jika mengalami kendala pada akunmu,
                    hubungi tim bantuan kami.
                  </p>

                  <Link
                    to="/bantuan"
                    className="inline-block text-xs font-semibold text-[#1684B5] underline mt-2 hover:text-[#17658B]"
                  >
                    Hubungi Kami →
                  </Link>
                </div>
              </div>

              <Headset
                size={65}
                className="absolute -right-2 bottom-1 text-[#B9DFEF] opacity-70"
              />
            </div>
          </div>
        </section>

        {/* Logout */}
        <section className="mt-4">
          <div className="bg-white rounded-2xl p-4 md:px-5 flex items-center justify-between gap-3 shadow-sm">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FDE7E9] flex items-center justify-center">
                <LogOut size={22} className="text-[#E54855]" />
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
              onClick={handleLogout}
              className="flex items-center gap-2 border border-[#F16B75] text-[#E54855] hover:bg-[#FDE7E9] text-xs font-semibold px-4 py-2 rounded-full transition"
            >
              <LogOut size={15} />
              Logout
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
