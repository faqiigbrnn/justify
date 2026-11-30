import { Routes, Route } from "react-router-dom";
import BerandaLayout from "./components/layout/BerandaLayout.jsx";
import PublicLayout from "./components/layout/PublicLayout.jsx";

import Login from "./auth/login.jsx";
import Register from "./auth/register.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import Footer from "./components/layout/Footer.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import LegalStories from "./pages/LegalStories.jsx";
import AllCases from "./pages/AllCases.jsx";
import LegalStoriesScene from "./pages/LegalStoriesScene.jsx";
import Beranda from "./pages/Beranda.jsx";
import PusatEdukasi from "./pages/PusatEdukasi.jsx";
import SubMateri from "./pages/SubMateri.jsx";
import SubMateriEdukasi from "./pages/SubMateriEdukasi.jsx";
import Kebijakan from "./pages/Kebijakan.jsx";
import PengaturanAkun from "./pages/Pengaturan.jsx";
import EditProfil from "./pages/EditProfil.jsx";
import UbahPassword from "./pages/UbahPassword.jsx";
import AktivitasBerlangsung from "./pages/AktivitasBerlangsung.jsx";
import AktivitasSelesai from "./pages/AktivitasSelesai.jsx";
import RiwayatBelajar from "./pages/RiwayatBelajar.jsx";

function App() {
  return (
      <Routes>

        <Route path="/" element={<><PublicLayout><LandingPage /></PublicLayout><Footer/></>} />
        <Route path="/pusat-edukasi" element={<><PublicLayout><PusatEdukasi /></PublicLayout><Footer /></>} />
        <Route path="/pusat-edukasi/:slug" element={<><Navbar /><SubMateriEdukasi /></>} />
        <Route path="/pusat-edukasi/:slug/:subId" element={<SubMateri />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        <Route path="/legal-stories" element={<PublicLayout><LegalStories /></PublicLayout>} />
        <Route path="/legal-stories/all" element={<PublicLayout><AllCases /></PublicLayout>} />
        <Route path="/legal-stories/:theme" element={<LegalStoriesScene />} />

        <Route path="/beranda" element={<BerandaLayout><Beranda /></BerandaLayout>} />
        <Route path="/beranda/pusat-edukasi" element={<BerandaLayout><PusatEdukasi /></BerandaLayout>} />
        <Route path="/beranda/pusat-edukasi/:slug" element={<BerandaLayout><SubMateriEdukasi /></BerandaLayout>} />
        <Route path="/beranda/pusat-edukasi/:slug/:subId" element={<BerandaLayout><SubMateri /></BerandaLayout>} />
        <Route path="/beranda/legal-stories" element={<BerandaLayout><LegalStories /></BerandaLayout>} />
        <Route path="/beranda/legal-stories/all" element={<BerandaLayout><AllCases /></BerandaLayout>} />
        <Route path="/kebijakan" element={<BerandaLayout><Kebijakan /></BerandaLayout>} />
        <Route path="/pengaturan" element={<BerandaLayout><PengaturanAkun /></BerandaLayout>} />
        <Route path="/pengaturan/profil" element={<BerandaLayout><EditProfil /></BerandaLayout>} />
        <Route path="/pengaturan/password" element={<BerandaLayout><UbahPassword /></BerandaLayout>} />
        <Route path="/aktivitas-belajar/berlangsung" element={<BerandaLayout><AktivitasBerlangsung/></BerandaLayout>} />
        <Route path="/aktivitas-belajar/selesai" element={<BerandaLayout><AktivitasSelesai/></BerandaLayout>} />
        <Route path="/aktivitas-belajar/riwayat" element={<BerandaLayout><RiwayatBelajar/></BerandaLayout>} />
      </Routes>

  );
}
export default App;
