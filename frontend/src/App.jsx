
import { Routes, Route } from "react-router-dom";

import BerandaLayout from "./components/layout/BerandaLayout.jsx";
import PublicLayout from "./components/layout/PublicLayout.jsx";

import Beranda from "./pages/Beranda.jsx";
import LandingPage from "./pages/LandingPage.jsx";

import Login from "./auth/login.jsx";
import Register from "./auth/register.jsx";

import Footer from "./components/layout/Footer.jsx";

import LegalStories from "./pages/LegalStories.jsx";
import AllCases from "./pages/AllCases.jsx";
import LegalStoriesScene from "./pages/LegalStoriesScene.jsx";

import Kebijakan from "./pages/Kebijakan.jsx";
import PengaturanAkun from "./pages/Pengaturan.jsx";
import EditProfil from "./pages/EditProfil.jsx";
import UbahPassword from "./pages/UbahPassword.jsx";

import PusatEdukasi from "./pages/PusatEdukasi.jsx";
import SubMateri from "./pages/SubMateri.jsx";

function App() {
  return (
    <Routes>
      {/* BERANDA */}
      <Route path="/" element={<Beranda />} />

      {/* LANDING PAGE */}
      <Route
        path="/landing"
        element={
          <>
            <PublicLayout>
              <LandingPage />
            </PublicLayout>
            <Footer />
          </>
        }
      />

      {/* LOGIN & REGISTER */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* LEGAL STORIES */}
      <Route
        path="/legal-stories"
        element={
          <PublicLayout>
            <LegalStories />
          </PublicLayout>
        }
      />

      <Route
        path="/legal-stories/all"
        element={
          <PublicLayout>
            <AllCases />
          </PublicLayout>
        }
      />

      <Route
        path="/legal-stories/:theme"
        element={<LegalStoriesScene />}
      />

      {/* BERANDA DASHBOARD */}
      <Route
        path="/beranda"
        element={
          <BerandaLayout>
            <Beranda />
          </BerandaLayout>
        }
      />

      <Route
        path="/beranda/legal-stories"
        element={
          <BerandaLayout>
            <LegalStories />
          </BerandaLayout>
        }
      />

      <Route
        path="/beranda/legal-stories/all"
        element={
          <BerandaLayout>
            <AllCases />
          </BerandaLayout>
        }
      />

      {/* KEBIJAKAN */}
      <Route
        path="/kebijakan"
        element={
          <BerandaLayout>
            <Kebijakan />
          </BerandaLayout>
        }
      />

      {/* PENGATURAN */}
      <Route
        path="/pengaturan"
        element={
          <BerandaLayout>
            <PengaturanAkun />
          </BerandaLayout>
        }
      />

      <Route
        path="/pengaturan/profil"
        element={
          <BerandaLayout>
            <EditProfil />
          </BerandaLayout>
        }
      />

      <Route
        path="/pengaturan/password"
        element={
          <BerandaLayout>
            <UbahPassword />
          </BerandaLayout>
        }
      />

      {/* PUSAT EDUKASI */}
      <Route
        path="/pusat-edukasi"
        element={<PusatEdukasi />}
      />

      {/* SUB MATERI */}
      <Route
        path="/pusat-edukasi/:id"
        element={<SubMateri />}
      />
    </Routes>
  );
}

export default App;
