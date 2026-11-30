
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#D2EAF0]">
      <Navbar />

      <main className="w-full px-3 sm:px-5 md:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
