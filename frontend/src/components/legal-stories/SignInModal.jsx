
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function SignInModal({ onClose }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setErrorMessage("");

  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await response.json();

    console.log("Status login:", response.status);
    console.log("Respons API:", data);

    if (!response.ok) {
      setErrorMessage(data.message || "Email atau password salah.");
      return;
    }

    if (!data.token) {
      setErrorMessage("Login berhasil diproses, tetapi token tidak ditemukan.");
      console.error("Token tidak ditemukan dalam respons API.");
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    console.log("Token tersimpan:", !!localStorage.getItem("token"));

    onClose();

  } catch (error) {
    console.error("Login error:", error);
    setErrorMessage("Tidak dapat terhubung ke server.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div
      className="fixed inset-0 z-100 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-md rounded-2xl shadow-xl p-7 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-5 text-gray-500 hover:text-gray-800 text-2xl"
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome Back!
        </h2>

        <p className="text-sm text-gray-500 mb-6">
          Log in to continue your legal learning journey.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-4">
            <label
              htmlFor="modal-email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email
            </label>

            <input
              id="modal-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#2071a3] focus:ring-2 focus:ring-[#2071a3]/15"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              htmlFor="modal-password"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="modal-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 text-sm outline-none focus:border-[#2071a3] focus:ring-2 focus:ring-[#2071a3]/15"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex justify-between items-center text-xs mb-5">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-[#2071a3]"
              />
              Remember me
            </label>

            <a
              href="#forgot"
              className="text-[#2071a3] hover:underline"
            >
              Forgot password?
            </a>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg p-3 mb-4">
              {errorMessage}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#2071a3] hover:bg-[#185a82] disabled:bg-gray-400 text-white py-3 rounded-lg text-sm font-semibold transition"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-5 text-gray-400 text-xs">
          <div className="flex-1 border-t border-gray-200" />
          or
          <div className="flex-1 border-t border-gray-200" />
        </div>

        {/* Social Login */}
        <div className="flex justify-center gap-4">
          <button
            type="button"
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center"
            aria-label="Google"
          >
            G
          </button>

          <button
            type="button"
            className="w-10 h-10 rounded-full border border-black bg-black text-white flex items-center justify-center"
            aria-label="Apple"
          >
            
          </button>
        </div>

        <p className="text-center text-xs text-gray-500 mt-6">
          New here? Create an account{" "}
          <Link
            to="/register"
            onClick={onClose}
            className="text-[#2071a3] font-semibold hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignInModal;
