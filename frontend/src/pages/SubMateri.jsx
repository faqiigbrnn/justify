
import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

import MateriContent from "../components/Edukasi/MateriContent.jsx";
import MateriConfirmation from "../components/Edukasi/MateriConfirmation.jsx";

import { findMateri } from "../data/materiData.jsx";

export default function SubMateri() {
  const { slug, subId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const materiIdMap = {
    "dasar-dasar-hukum-perikatan": {
      "01": "pengertian-perikatan",
      "02": "sumber-perikatan",
      "03": "subjek-perikatan",
      "04": "pengertian-prestasi",
      "05": "bentuk-bentuk-prestasi",
    },
    "mengenal-perjanjian-dan-kontrak": {
      "01": "pengertian-perjanjian",
      "02": "pengertian-kontrak",
      "03": "perbedaan-perikatan-perjanjian",
      "04": "hubungan-perjanjian-kontrak",
      "05": "bentuk-perjanjian-lisan-tertulis",
    },
    "syarat-sahnya-perjanjian": {
  "01": "kesepakatan-para-pihak",
  "02": "kecakapan-para-pihak",
  "03": "suatu-hal-tertentu",
  "04": "sebab-yang-halal",
  "05": "cacat-kehendak",
  "06": "akibat-hukum-syarat-tidak-terpenuhi",
},
"asas-asas-dalam-perjanjian": {
  "01": "asas-kebebasan-berkontrak",
  "02": "asas-konsensualisme",
  "03": "asas-pacta-sunt-servanda",
  "04": "asas-itikad-baik",
  "05": "asas-kepribadian",
},
"hak-kewajiban-pelaksanaan": {
  "01": "pengertian-hak-kewajiban",
  "02": "pemenuhan-prestasi",
  "03": "perikatan-timbal-balik",
  "04": "perikatan-bersyarat-ketetapan-waktu",
  "05": "perikatan-dengan-pilihan",
  "06": "tanggung-jawab-para-pihak",
},
"risiko-dan-akibat-hukum": {
  "01": "pengertian-wanprestasi",
  "02": "bentuk-bentuk-wanprestasi",
  "03": "somasi-dan-kelalaian",
  "04": "ganti-rugi",
  "05": "keadaan-memaksa-overmacht",
  "06": "pembatalan-pengakhiran-perjanjian",
  "07": "klausul-denda-penyelesaian-sengketa",
},
  };

  const materiId = materiIdMap[slug]?.[subId];
  const materi = findMateri(materiId);

  const [step, setStep] = useState(0);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const basePath = location.pathname.startsWith("/beranda")
    ? "/beranda/pusat-edukasi"
    : "/pusat-edukasi";

  const backPath = `${basePath}/${slug}`;

  if (!materi) {
    return (
      <div className="p-10 text-center">
        Materi tidak ditemukan.
        <p className="mt-2 text-sm text-gray-500">
          ID materi: {subId}
        </p>
      </div>
    );
  }

  const handleUnderstand = () => {
    setShowConfirmation(false);
    navigate(backPath);
  };

  const handleNotUnderstand = () => {
    setShowConfirmation(false);
    setStep(0);
  };

  return (
    <>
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
          onClose={() => navigate(backPath)}
          onUnderstand={() => setShowConfirmation(true)}
        />
      )}
    </>
  );
}
