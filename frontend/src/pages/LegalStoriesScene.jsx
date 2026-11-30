import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import StoryScene from "../components/legal-stories/StoryScene";
import SignInModal from "../components/legal-stories/SignInModal";
import legalStories from "../data/legal-stories";
import SewaMenyewaScene from "../components/legal-stories/SewaMenyewaScene";

function LegalStoriesScene() {
  const { theme } = useParams();
  const navigate = useNavigate();

  const getStoriesPath = () => {
    const token = localStorage.getItem("token");

    return token
      ? "/beranda/legal-stories"
      : "/legal-stories";
  };

  // Mengambil data cerita berdasarkan ID dari URL
  const story = legalStories.find(
    (item) => item.id === theme || (theme === "sewa-rumah" && item.id === "sewa-menyewa")
  );

  const [currentScene, setCurrentScene] = useState(0);
  const [sceneHistory, setSceneHistory] = useState([0]);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [isProgressLoaded, setIsProgressLoaded] = useState(false);

  // Mengatur tampilan dialog dan FYI
  const [showFYI, setShowFYI] = useState(false);

  // Mengambil progres cerita dari backend
  useEffect(() => {
    const fetchStoryProgress = async () => {
      const token = localStorage.getItem("token");

      if (!token || !story) {
        setIsProgressLoaded(true);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/story-progress",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Gagal mengambil progres cerita");
        }

        const data = await response.json();

        const savedProgress = data.progress.find(
          (item) => item.theme === story.id
        );

        if (savedProgress && !savedProgress.is_completed) {
          const savedSceneIndex = story.scenes.findIndex(
            (scene) => scene.id === Number(savedProgress.last_scene)
          );

          if (savedSceneIndex !== -1) {
            setCurrentScene(savedSceneIndex);
            setSceneHistory([savedSceneIndex]);
          }
        }
      } catch (error) {
        console.error("Gagal mengambil progres:", error);
      } finally {
        setIsProgressLoaded(true);
      }
    };

    fetchStoryProgress();
  }, [story]);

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
            onClick={() => navigate(getStoriesPath())}
            className="mt-5 rounded-lg bg-sky-600 px-5 py-2 text-white transition hover:bg-sky-700 cursor-pointer"
          >
            Kembali
          </button>
        </div>
      </main>
    );
  }

  // Menunggu progres selesai dimuat
  if (!isProgressLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-gray-600 font-medium">
          Memuat cerita...
        </p>
      </main>
    );
  }

  // Mengambil data scene aktif
  const scene = story.scenes[currentScene];

  // Menyimpan progres cerita ke backend
  const saveStoryProgress = async (sceneIndex, isCompleted = false) => {
    const token = localStorage.getItem("token");

    // Jangan simpan jika pengguna belum login
    if (!token) return;

    const activeScene = story.scenes[sceneIndex];

    if (!activeScene) return;

    try {
      const response = await fetch("http://localhost:5000/api/story-progress", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          theme: story.id,
          last_scene: activeScene.id,
          is_completed: isCompleted,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Gagal menyimpan progres:", errorData.message);
      }
    } catch (error) {
      console.error("Gagal menghubungi server:", error);
    }
  };

  // Fungsi tombol Back (mengikuti history navigasi pilihan)
  const handleBack = async () => {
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
      newHistory.pop();

      const prevSceneIndex = newHistory[newHistory.length - 1];

      setSceneHistory(newHistory);
      setCurrentScene(prevSceneIndex);

      await saveStoryProgress(prevSceneIndex);
    } else if (currentScene > 0) {
      const prevSceneIndex = currentScene - 1;

      setCurrentScene(prevSceneIndex);
      await saveStoryProgress(prevSceneIndex);
    } else {
      navigate(getStoriesPath());
    }
  };

  // Fungsi tombol Next
  const handleNext = async () => {
    // Khusus cerita jual-beli: tampilkan modal Sign In sebelum scene 4 jika belum login
    if (story.id === "jual-beli" && currentScene === 2 && !localStorage.getItem("token")) {
      const nextIndex = 3;
      setCurrentScene(nextIndex);
      setSceneHistory((prev) => [...prev, nextIndex]);
      await saveStoryProgress(nextIndex);
      setShowSignInModal(true);
      return;
    }

    // Jika scene ini adalah ending
    if (
      scene &&
      (scene.isEnding ||
        scene.buttonLabel === "Selesai" ||
        scene.fyi?.buttonLabel === "Selesai")
    ) {
      await saveStoryProgress(currentScene, true);
      navigate(getStoriesPath());
      return;
    }

    // Jika scene menentukan tujuan khusus (percabangan)
    if (scene && (scene.nextSceneId || scene.nextScene)) {
      const targetId = scene.nextSceneId || scene.nextScene;
      const targetIndex = story.scenes.findIndex(
        (s) => s.id === targetId
      );

      if (targetIndex !== -1) {
        setCurrentScene(targetIndex);
        setSceneHistory((prev) => [...prev, targetIndex]);
        await saveStoryProgress(targetIndex);
        return;
      }
    }

    // Jika lanjut ke scene berikutnya secara berurutan
    if (currentScene < story.scenes.length - 1) {
      const nextIndex = currentScene + 1;
      setCurrentScene(nextIndex);
      setSceneHistory((prev) => [...prev, nextIndex]);
      await saveStoryProgress(nextIndex);
    } else {
      await saveStoryProgress(currentScene, true);
      navigate(getStoriesPath());
    }
  };

  // Fungsi saat memilih opsi pilihan (Branching / Percabangan Cerita)
  const handleSelectChoice = async (choice) => {
    const targetId = choice?.nextSceneId || choice?.nextScene;

    if (targetId) {
      const targetIndex = story.scenes.findIndex(
        (s) => s.id === targetId
      );

      if (targetIndex !== -1) {
        setCurrentScene(targetIndex);
        setSceneHistory((prev) => [...prev, targetIndex]);

        await saveStoryProgress(targetIndex);
        return;
      }
    }

    // Default jika tidak ada tujuan percabangan khusus
    await handleNext();
  };

  // Fungsi saat ulangi cerita (kembali ke scene awal agar bisa membaca ulang)
  const handleRestart = async () => {
    setCurrentScene(0);
    setSceneHistory([0]);
    setShowSignInModal(false);
    setShowFYI(false);

    // Reset progres cerita ke scene pertama
    await saveStoryProgress(0, false);
  };

  // Menyelesaikan cerita dan kembali ke daftar Legal Stories
  const handleComplete = async () => {
    await saveStoryProgress(currentScene, true);
    navigate(getStoriesPath());
  };

  const SceneComponent =
    story.id === "sewa-menyewa"
      ? SewaMenyewaScene
      : StoryScene;

    return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-gray-100">
      <div className="w-full">
        <SceneComponent
          story={story}
          scene={scene}
          currentScene={currentScene}
          showFYI={showFYI}
          onBack={handleBack}
          onNext={handleNext}
          onSelectChoice={handleSelectChoice}
          onRestart={handleRestart}
          onExit={() => navigate(getStoriesPath())}
          onComplete={handleComplete}
          onChooseStory={handleComplete}
        />
      </div>

      {/* Modal Sign In muncul di atas Scene */}
      {showSignInModal && (
        <SignInModal onClose={() => setShowSignInModal(false)} />
      )}
    </main>
  );
}

export default LegalStoriesScene;
