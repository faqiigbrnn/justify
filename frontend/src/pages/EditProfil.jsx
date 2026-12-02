
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  ArrowLeft,
  Save,
  Pencil,
  Trash2,
} from "lucide-react";

import {
  getProfile,
  updateProfile,
} from "../services/userService";

export default function EditProfil() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState("");
  const [originalAvatar, setOriginalAvatar] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [originalName, setOriginalName] = useState("");
  const [originalEmail, setOriginalEmail] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await getProfile();

        // Mengisi data profil
        setFullName(user.full_name || "");
        setEmail(user.email || "");

        // Mengambil foto profil tersimpan
        const savedAvatar =
          localStorage.getItem(`profile_photo_${user.email}`) ||
          localStorage.getItem("profile_photo") ||
          "";
        setAvatar(savedAvatar);
        setOriginalAvatar(savedAvatar);

        // Menyimpan data awal sebagai pembanding
        setOriginalName(user.full_name || "");
        setOriginalEmail(user.email || "");

      } catch (err) {
        console.error("Gagal mengambil profil:", err);

        setError(true);
        setMessage(err.message || "Gagal mengambil data profil.");

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      } finally {
        setFetching(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const initial =
    fullName.trim().charAt(0).toUpperCase() || "U";

  // Mengubah file gambar menjadi data URL yang ringan (maks 256x256)
  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError(true);
      setMessage("Pilih file gambar (JPG, PNG, atau WEBP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const maxSize = 256;
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.85);
        setAvatar(compressedDataUrl);
        setError(false);
        setMessage("");
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setAvatar("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Menyimpan perubahan profil
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError(false);

    try {
      setLoading(true);

      const updatedUser = await updateProfile({
        full_name: fullName.trim(),
        email: email.trim(),
      });

      setFullName(updatedUser.full_name);
      setEmail(updatedUser.email);

      setOriginalName(updatedUser.full_name);
      setOriginalEmail(updatedUser.email);

      // Simpan foto profil & sinkronkan user ke localStorage
      if (avatar) {
        localStorage.setItem(`profile_photo_${updatedUser.email}`, avatar);
        localStorage.setItem("profile_photo", avatar);
      } else {
        localStorage.removeItem(`profile_photo_${updatedUser.email}`);
        localStorage.removeItem("profile_photo");
      }
      setOriginalAvatar(avatar);

      localStorage.setItem("user", JSON.stringify(updatedUser));
      window.dispatchEvent(new Event("profileUpdated"));

      setMessage("Profil berhasil diperbarui!");
    } catch (err) {
      setError(true);
      setMessage(err.message || "Gagal memperbarui profil.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full">
      <div className="mx-auto w-full max-w-300 px-5 pb-10">

        {/* Header */}
        <section className="mb-6">
          <Link
            to="/pengaturan"
            className="inline-flex items-center gap-2 text-sm text-[#1684B5] hover:text-[#17658B] mb-4 transition"
          >
            <ArrowLeft size={17} />
            Kembali ke Pengaturan
          </Link>

          <h1 className="text-2xl md:text-3xl font-bold text-[#142F55]">
            Edit Profil
          </h1>

          <p className="text-sm text-[#53758B] mt-1">
            Perbarui informasi pribadi akun JUSTIFY.
          </p>
        </section>

        {/* Profile Content */}
        <section className="max-w-3xl mx-auto">

          <div className="bg-white rounded-2xl shadow-sm p-5 md:p-8">

            {/* Profile Header */}
            <div className="flex flex-col items-center py-4 mb-6">

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />

              <div className="relative group">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-24 h-24 rounded-full bg-[#D1EAF5] flex items-center justify-center overflow-hidden border-2 border-[#B9DFEF] cursor-pointer hover:opacity-90 transition"
                  title="Ganti foto profil"
                >
                  {avatar ? (
                    <img
                      src={avatar}
                      alt={fullName || "Foto Profil"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-4xl font-bold text-[#1684B5]">
                      {initial}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Ganti foto profil"
                  className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#1684B5] hover:bg-[#126F99] border-2 border-white flex items-center justify-center cursor-pointer transition shadow-xs"
                >
                  <Pencil size={14} className="text-white" />
                </button>
              </div>

              <h2 className="text-lg font-bold text-[#142F55] mt-3">
                {fullName || "Nama Pengguna"}
              </h2>

              <div className="flex items-center gap-3 mt-1.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-semibold text-[#1684B5] hover:underline cursor-pointer"
                >
                  Ganti Foto
                </button>
                {avatar && (
                  <>
                    <span className="text-gray-300">•</span>
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:underline cursor-pointer"
                    >
                      <Trash2 size={12} />
                      Hapus
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="border-b border-gray-100 mb-6"></div>

            {/* Form */}
            <form onSubmit={handleSubmit}>

              <h3 className="text-base font-bold text-[#142F55] mb-5">
                Informasi Pribadi
              </h3>

              <div className="space-y-5">

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-[#142F55] mb-2"
                  >
                    Nama Lengkap
                  </label>

                  <div className="relative">
                    <UserRound
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1684B5]"
                    />

                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Masukkan nama lengkap"
                      maxLength={100}
                      required
                      disabled={fetching || loading}
                      className="w-full bg-[#F4FAFC] border border-[#D6EAF2] rounded-xl py-3 pl-12 pr-4 text-sm text-[#142F55] outline-none focus:border-[#1684B5] focus:ring-2 focus:ring-[#1684B5]/10 transition"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#142F55] mb-2"
                  >
                    Alamat Email
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1684B5]"
                    />

                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Masukkan alamat email"
                      maxLength={255}
                      required
                      disabled={fetching || loading}
                      className="w-full bg-[#F4FAFC] border border-[#D6EAF2] rounded-xl py-3 pl-12 pr-4 text-sm text-[#142F55] outline-none focus:border-[#1684B5] focus:ring-2 focus:ring-[#1684B5]/10 transition"
                    />
                  </div>
                </div>

              </div>

              {/* Message */}
              {message && (
                <div
                  className={`mt-5 p-3 rounded-lg text-sm ${
                    error
                      ? "bg-red-50 text-red-600"
                      : "bg-[#EAF6FB] text-[#1684B5]"
                  }`}
                >
                  {message}
                </div>
              )}

              {/* Buttons */}
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-8">

                <Link
                    to="/pengaturan"
                    className={`flex items-center justify-center font-semibold text-sm px-6 py-3 rounded-xl transition cursor-pointer ${
                        fullName.trim() === originalName &&
                        email.trim() === originalEmail &&
                        avatar === originalAvatar
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed pointer-events-none"
                        : "border border-[#B9DCE9] text-[#53758B] hover:bg-[#F4FAFC]"
                    }`}
                    aria-disabled={
                        fullName.trim() === originalName &&
                        email.trim() === originalEmail &&
                        avatar === originalAvatar
                    }
                    >
                    Batal
                </Link>

                <button
                  type="submit"
                  disabled={loading || fetching}
                  className="flex items-center justify-center gap-2 bg-[#1684B5] hover:bg-[#126F99] disabled:opacity-60 text-white font-semibold text-sm px-6 py-3 rounded-xl transition cursor-pointer"
                >
                  <Save size={17} />
                  {fetching
                    ? "Memuat..."
                    : loading
                    ? "Menyimpan..."
                    : "Simpan Perubahan"}
                </button>

              </div>

            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
