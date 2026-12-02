import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import { CircleUserRound } from "lucide-react";

function getStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function getStoredAvatar(email) {
  if (email) {
    return (
      localStorage.getItem(`profile_photo_${email}`) ||
      localStorage.getItem("profile_photo") ||
      ""
    );
  }
  return localStorage.getItem("profile_photo") || "";
}

function BerandaLayout({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [avatar, setAvatar] = useState(() => getStoredAvatar(getStoredUser()?.email));

  useEffect(() => {
    const syncProfile = () => {
      const currentUser = getStoredUser();
      setUser(currentUser);
      setAvatar(getStoredAvatar(currentUser?.email));
    };

    window.addEventListener("profileUpdated", syncProfile);
    window.addEventListener("storage", syncProfile);

    return () => {
      window.removeEventListener("profileUpdated", syncProfile);
      window.removeEventListener("storage", syncProfile);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#D2EAF0]">
      <Sidebar />
      <main className="ml-48 min-h-screen px-6 py-5 sm:px-8 lg:px-9">
        {/* USER PROFILE (Compact) */}
        <div className="mb-3 flex justify-end">
          <Link
            to="/pengaturan"
            className="flex items-center gap-2 rounded-2xl bg-white px-3 py-1.5 shadow-xs hover:shadow-sm transition"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#D2EAF0] text-[#1676B5]">
              {avatar ? (
                <img
                  src={avatar}
                  alt={user?.full_name || "User"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <CircleUserRound size={17} />
              )}
            </div>

            <p className="pr-1 text-xs font-bold text-gray-800">
              {user?.full_name || "User"}
            </p>
          </Link>
        </div>
        {children}
      </main>
    </div>
  );
}

export default BerandaLayout;
