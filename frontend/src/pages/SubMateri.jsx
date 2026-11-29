
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

import MateriContent from "../components/Edukasi/MateriContent.jsx";
import MateriConfirmation from "../components/Edukasi/MateriConfirmation.jsx";
import MateriQuiz from "../components/Edukasi/MateriQuiz.jsx";
import MateriResult from "../components/Edukasi/MateriResult.jsx";

import {
  findMateri,
  materiData,
} from "../data/materiData.jsx";

export default function SubMateri() {
  const { id } = useParams();
  const navigate = useNavigate();

  const materi = findMateri(id);

  const [step, setStep] = useState(0);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [page, setPage] = useState("materi");
  const [quizResult, setQuizResult] = useState(null);

  if (!materi) {
    return <div className="p-10 text-center">Materi tidak ditemukan.</div>;
  }

  const handleUnderstand = () => {
    setShowConfirmation(false);
    setPage("quiz");
  };

  const handleNotUnderstand = () => {
    setShowConfirmation(false);
    setStep(0);
    setPage("materi");
  };

  const handleQuizFinish = (result) => {
    setQuizResult(result);
    setPage("result");
  };

  const handleRetry = () => {
    setQuizResult(null);
    setPage("quiz");
  };

  const handleNextMaterial = () => {
    const currentIndex = materiData.findIndex(
      (item) => item.id === materi.id
    );

    const nextMateri = materiData[currentIndex + 1];

    if (nextMateri) {
      setStep(0);
      setShowConfirmation(false);
      setQuizResult(null);
      setPage("materi");

      navigate(`/pusat-edukasi/${nextMateri.id}`);
    } else {
      navigate("/pusat-edukasi");
    }
  };

  return (
    <>
      <Navbar />

      {page === "materi" && (
        showConfirmation ? (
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
        )
      )}

      {page === "quiz" && (
        <MateriQuiz
          key={materi.id}
          materi={materi}
          onFinish={handleQuizFinish}
        />
      )}

      {page === "result" && quizResult && (
        <MateriResult
          totalQuestions={quizResult.totalQuestions}
          correctAnswers={quizResult.correctAnswers}
          topicsToReview={quizResult.topicsToReview}
          onRetry={handleRetry}
          onNextMaterial={handleNextMaterial}
        />
      )}

      <Footer />
    </>
  );
}
