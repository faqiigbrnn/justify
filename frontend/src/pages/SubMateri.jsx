import { useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

import MateriContent from "../components/Edukasi/MateriContent.jsx";
import MateriConfirmation from "../components/Edukasi/MateriConfirmation.jsx";

import { findMateri } from "../data/materiData.jsx";

export default function SubMateri() {
  const { id } = useParams();
  const materi = findMateri(id);

  const [step, setStep] = useState(0);
  const [showConfirmation, setShowConfirmation] = useState(false);

  if (!materi) {
    return <div className="p-10 text-center">Materi tidak ditemukan.</div>;
  }

  const handleUnderstand = () => {
    setShowConfirmation(false);
    // Sementara kembali ke materi berikutnya akan kita atur nanti.
    setStep(0);
  };

  const handleNotUnderstand = () => {
    setShowConfirmation(false);
    setStep(0);
  };

  return (
    <>
      <Navbar />

      {showConfirmation ? (
        <MateriConfirmation
          onUnderstand={handleUnderstand}
          onNotUnderstand={handleNotUnderstand}
        />
      ) : (
        <MateriContent
          materi={materi}
          step={step}
          onStepChange={setStep}
          onClose={() => window.history.back()}
          onUnderstand={() => setShowConfirmation(true)}
        />
      )}

      <Footer />
    </>
  );
}
