import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import StoryScene from "../components/legal-stories/StoryScene";
import SignInModal from "../components/legal-stories/SignInModal";
import legalStories from "../data/legal-stories";
import SewaMenyewaScene from "../components/legal-stories/SewaMenyewaScene";
import {
  getStoryProgress,
  saveStoryProgress,
  resetStoryProgress,
} from "../api/legal-stories";

function LegalStoriesScene() {
  const { theme } = useParams();
  const navigate = useNavigate();

  // Mengambil data cerita berdasarkan ID dari URL
  const story = legalStories.find(
    (item) => item.id === theme || (theme === "sewa-rumah" && item.id === "sewa-menyewa")
  );

  const [currentScene, setCurrentScene] = useState(0);
  const [sceneHistory, setSceneHistory] = useState([0]); // Menyimpan riwayat scene untuk tombol Back
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [isProgressLoaded, setIsProgressLoaded] = useState(false);

  // Mengatur tampilan dialog dan FYI
  const [showFYI, setShowFYI] = useState(false);

  // 1. Ambil progress terakhir user dari backend saat cerita dibuka
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || !story?.id) {
      setIsProgressLoaded(true);
      return;
    }

    let isMounted = true;
    const loadProgress = async () => {
      try {
        const data = await getStoryProgress(story.id);
        const lastScene = data?.progress?.last_scene;
        const isCompleted = data?.progress?.is_completed;

        if (isMounted && lastScene > 1 && !isCompleted) {
          const targetIndex = Math.min(lastScene - 1, story.scenes.length - 1);
          setCurrentScene(targetIndex);
          setSceneHistory([0, targetIndex]);
        }
      } catch (error) {
        console.error("Gagal mengambil progress cerita:", error);
      } finally {
        if (isMounted) {
          setIsProgressLoaded(true);
        }
      }
    };

    loadProgress();
    return () => {
      isMounted = false;
    };
  }, [story?.id]);

  // 2. Simpan progress otomatis ke backend setiap kali scene berubah
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!isProgressLoaded || !token || !story?.id) return;

    const activeScene = story.scenes[currentScene];
    const isCompleted = Boolean(
      activeScene?.isEnding ||
      activeScene?.buttonLabel === "Selesai" ||
      activeScene?.fyi?.buttonLabel === "Selesai"
    );

    saveStoryProgress({
      theme: story.id,
      lastScene: currentScene + 1,
      isCompleted,
    }).catch((error) => {
      console.error("Gagal menyimpan progress cerita:", error);
    });
  }, [currentScene, isProgressLoaded, story]);

  // Jika cerita tidak ditemukan
  if (!story) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Cerita Tidak Ditemukan
          </h1>

          <p className="mt-2 text-gray-500">
            Cerita yang kamu cari belum tersedia.
          </p>

          <button
            onClick={() => navigate("/legal-stories")}
            className="mt-5 rounded-lg bg-sky-600 px-5 py-2 text-white transition hover:bg-sky-700 cursor-pointer"
          >
            Kembali
          </button>
        </div>
      </main>
    );
  }

  // Mengambil data scene aktif
  const scene = story.scenes[currentScene];

  // Fungsi tombol Back (mengikuti history navigasi pilihan)
  const handleBack = () => {
    if (showSignInModal) {
      setShowSignInModal(false);
      return;
    }
    if (showFYI) {
      setShowFYI(false);
      return;
    }

    if (sceneHistory.length > 1) {
      const newHistory = [...sceneHistory];
      newHistory.pop(); // Buang scene aktif
      const prevSceneIndex = newHistory[newHistory.length - 1];
      setSceneHistory(newHistory);
      setCurrentScene(prevSceneIndex);
    } else if (currentScene > 0) {
      setCurrentScene((prev) => prev - 1);
    } else {
      navigate("/legal-stories");
    }
  };

  // Fungsi tombol Next
  const handleNext = () => {
    // Khusus cerita jual-beli: tampilkan modal Sign In sebelum scene 4 (index 3) jika belum login
    if (story.id === "jual-beli" && currentScene === 2 && !localStorage.getItem("token")) {
      const nextIndex = 3;
      setCurrentScene(nextIndex);
      setSceneHistory((prev) => [...prev, nextIndex]);
      setShowSignInModal(true);
      return;
    }

    if (
      scene &&
      (scene.isEnding ||
        scene.buttonLabel === "Selesai" ||
        scene.fyi?.buttonLabel === "Selesai")
    ) {
      // Jika scene ini adalah ending, selesaikan cerita dan kembali ke daftar kasus
      navigate("/legal-stories");
    } else if (scene && (scene.nextSceneId || scene.nextScene)) {
      // Jika scene menentukan scene tujuan khusus
      const targetId = scene.nextSceneId || scene.nextScene;
      const targetIndex = story.scenes.findIndex((s) => s.id === targetId);
      if (targetIndex !== -1) {
        setCurrentScene(targetIndex);
        setSceneHistory((prev) => [...prev, targetIndex]);
        return;
      }
    } else if (currentScene < story.scenes.length - 1) {
      const nextIndex = currentScene + 1;
      setCurrentScene(nextIndex);
      setSceneHistory((prev) => [...prev, nextIndex]);
    } else {
      navigate("/legal-stories");
    }
  };

  // Fungsi saat memilih opsi pilihan 
  const handleSelectChoice = (choice) => {
    const targetId = choice?.nextSceneId || choice?.nextScene;
    if (targetId) {
      const targetIndex = story.scenes.findIndex((s) => s.id === targetId);
      if (targetIndex !== -1) {
        setCurrentScene(targetIndex);
        setSceneHistory((prev) => [...prev, targetIndex]);
        return;
      }
    }

    handleNext();
  };

  // Fungsi saat ulangi cerita (kembali ke scene awal agar bisa membaca ulang)
  const handleRestart = () => {
    setCurrentScene(0);
    setSceneHistory([0]);
    setShowSignInModal(false);
    setShowFYI(false);

    if (localStorage.getItem("token") && story?.id) {
      resetStoryProgress(story.id).catch((error) => {
        console.error("Gagal mereset progress cerita:", error);
      });
    }
  };
  const SceneComponent =
    story.id === "sewa-menyewa"
      ? SewaMenyewaScene
      : StoryScene;

  return (
    <main className="min-h-screen bg-gray-100 relative">
      <SceneComponent
        story={story}
        scene={scene}
        currentScene={currentScene}
        showFYI={showFYI}
        onBack={handleBack}
        onNext={handleNext}
        onSelectChoice={handleSelectChoice}
        onRestart={handleRestart}
        onExit={() => navigate("/legal-stories")}
      />

      {/* Modal Sign In muncul di atas Scene 3 */}
      {showSignInModal && (
        <SignInModal onClose={() => setShowSignInModal(false)} />
      )}
    </main>
  );
}

export default LegalStoriesScene;
