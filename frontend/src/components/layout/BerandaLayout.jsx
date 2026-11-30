
import Sidebar from "./Sidebar.jsx";
import { CircleUserRound } from "lucide-react";

function BerandaLayout({ children }) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#D2EAF0]">
      <Sidebar />

      <main className="w-full min-w-0 min-h-screen ml-0 md:ml-50 md:w-[calc(100%-200px)] px-4 py-5 sm:px-6 sm:py-6 lg:px-9 lg:py-7">

        {/* USER PROFILE DESKTOP */}
        <div className="hidden md:flex mb-2 justify-end">
          <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D2EAF0] text-[#1676B5]">
              <CircleUserRound size={24} />
            </div>

            <div className="text-xs leading-tight text-gray-500">
              <p className="mt-1 text-sm font-bold text-gray-800">
                User
              </p>
            </div>

          </div>
        </div>

        {children}

      </main>
    </div>
  );
}

export default BerandaLayout;
