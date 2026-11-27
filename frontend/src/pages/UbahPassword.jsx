
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  KeyRound,
  LockKeyhole,
  ArrowLeft,
  Save,
  Eye,
  EyeOff,
} from "lucide-react";

import { changePassword } from "../services/userService";

export default function UbahPassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError(false);

    if (newPassword.length < 8) {
      setError(true);
      setMessage("Password baru minimal 8 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError(true);
      setMessage("Konfirmasi password baru tidak sesuai.");
      return;
    }

    if (oldPassword === newPassword) {
      setError(true);
      setMessage("Password baru harus berbeda dari password lama.");
      return;
    }

    try {
      setLoading(true);

      const result = await changePassword({
        oldPassword,
        newPassword,
      });

      setMessage(result.message || "Password berhasil diperbarui!");

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (err) {
      setError(true);
      setMessage(err.message || "Gagal mengubah password.");
    } finally {
      setLoading(false);
    }
  };
  const hasChanges =
  oldPassword !== "" ||
  newPassword !== "" ||
  confirmPassword !== "";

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
            Ubah Password
          </h1>

          <p className="text-sm text-[#53758B] mt-1">
            Perbarui password untuk menjaga keamanan akun JUSTIFY.
          </p>
        </section>

        {/* Password Content */}
        <section className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm p-5 md:p-8">

            {/* Profile Header */}
            <div className="flex flex-col items-center py-4 mb-6">
              <div className="w-24 h-24 rounded-full bg-[#D1EAF5] flex items-center justify-center">
                <KeyRound size={42} className="text-[#1684B5]" />
              </div>

              <h2 className="text-lg font-bold text-[#142F55] mt-3">
                Keamanan Akun
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Pastikan password akunmu selalu aman.
              </p>
            </div>

            <div className="border-b border-gray-100 mb-6" />

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <h3 className="text-base font-bold text-[#142F55] mb-5">
                Perbarui Password
              </h3>

              <div className="space-y-5">

                {/* Password Lama */}
                <div>
                  <label className="block text-sm font-semibold text-[#142F55] mb-2">
                    Password Lama
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1684B5]"
                    />

                    <input
                      type={showOld ? "text" : "password"}
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      placeholder="Masukkan password lama"
                      required
                      disabled={loading}
                      className="w-full bg-[#F4FAFC] border border-[#D6EAF2] rounded-xl py-3 pl-12 pr-12 text-sm text-[#142F55] outline-none focus:border-[#1684B5] focus:ring-2 focus:ring-[#1684B5]/10 transition"
                    />

                    <button
                      type="button"
                      onClick={() => setShowOld(!showOld)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1684B5]"
                    >
                      {showOld ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Password Baru */}
                <div>
                  <label className="block text-sm font-semibold text-[#142F55] mb-2">
                    Password Baru
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1684B5]"
                    />

                    <input
                      type={showNew ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Masukkan password baru"
                      minLength={8}
                      required
                      disabled={loading}
                      className="w-full bg-[#F4FAFC] border border-[#D6EAF2] rounded-xl py-3 pl-12 pr-12 text-sm text-[#142F55] outline-none focus:border-[#1684B5] focus:ring-2 focus:ring-[#1684B5]/10 transition"
                    />

                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1684B5]"
                    >
                      {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  <p className="text-xs text-gray-400 mt-2">
                    Minimal 8 karakter.
                  </p>
                </div>

                {/* Konfirmasi Password */}
                <div>
                  <label className="block text-sm font-semibold text-[#142F55] mb-2">
                    Konfirmasi Password Baru
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1684B5]"
                    />

                    <input
                      type={showConfirm ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Masukkan ulang password baru"
                      required
                      disabled={loading}
                      className="w-full bg-[#F4FAFC] border border-[#D6EAF2] rounded-xl py-3 pl-12 pr-12 text-sm text-[#142F55] outline-none focus:border-[#1684B5] focus:ring-2 focus:ring-[#1684B5]/10 transition"
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1684B5]"
                    >
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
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
                    onClick={(e) => {
                        if (!hasChanges) {
                        e.preventDefault();
                        }
                    }}
                    className={`flex items-center justify-center font-semibold text-sm px-6 py-3 rounded-xl transition cursor-pointer ${
                        !hasChanges
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed pointer-events-none"
                        : "border border-[#B9DCE9] text-[#53758B] hover:bg-[#F4FAFC]"
                    }`}
                    aria-disabled={!hasChanges}
                    >
                    Batal
                </Link>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 bg-[#1684B5] hover:bg-[#126F99] disabled:opacity-60 text-white font-semibold text-sm px-6 py-3 rounded-xl transition cursor-pointer"
                >
                  <Save size={17} />
                  {loading ? "Menyimpan..." : "Simpan Password"}
                </button>
              </div>

            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
