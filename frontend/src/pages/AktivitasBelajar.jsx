
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  BookMarked,
  CircleCheck,
  History,
  Clock3,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import { getStoryProgress } from "../services/storyProgressService";

const pageConfig = {
  berlangsung: {
    title: "Cerita Berlangsung",
    description: "Lanjutkan cerita edukasi yang belum selesai.",
    icon: BookMarked,
    emptyTitle: "Belum Ada Cerita Berlangsung",
    emptyDescription: "Cerita yang kamu mulai akan muncul di sini.",
    emptyIcon: BookOpen,
  },
  selesai: {
    title: "Cerita Selesai",
    description: "Lihat cerita edukasi yang telah kamu selesaikan.",
    icon: CircleCheck,
    emptyTitle: "Belum Ada Cerita Selesai",
    emptyDescription: "Cerita yang selesai akan muncul di sini.",
    emptyIcon: CircleCheck,
  },
  riwayat: {
    title: "Riwayat Belajar",
    description: "Pantau aktivitas belajarmu di JUSTIFY.",
    icon: History,
    emptyTitle: "Belum Ada Riwayat Belajar",
    emptyDescription: "Aktivitas belajarmu akan tercatat di sini.",
    emptyIcon: History,
  },
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function AktivitasBelajar({ type }) {
  const config = pageConfig[type];
  const PageIcon = config.icon;
  const EmptyIcon = config.emptyIcon;

  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchProgress = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getStoryProgress();

        if (isMounted) {
          setProgress(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Gagal mengambil aktivitas belajar:", err);

        if (isMounted) {
          setError(err.message || "Gagal mengambil aktivitas belajar.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProgress();

    return () => {
      isMounted = false;
    };
  }, [reload]);

  const filteredProgress = progress.filter((item) => {
    if (type === "berlangsung") return item.is_completed === false;
    if (type === "selesai") return item.is_completed === true;
    return true;
  });

  const getStoryLink = (theme) => {
    const token = localStorage.getItem("token");
    return token
      ? `/legal-stories/${theme}`
      : `/legal-stories/${theme}`;
  };

  return (
    <div className="min-h-screen w-full">
      <div className="mx-auto w-full max-w-300 px-4 pb-7 pt-4 sm:px-5 sm:pt-5">

        {/* Header */}
        <Link
          to="/pengaturan"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#53758B] transition hover:text-[#1684B5]"
        >
          <ArrowLeft size={15} />
          Kembali ke Pengaturan
        </Link>

        <section className="mb-4 flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D1EAF5]">
            <PageIcon size={20} className="text-[#1684B5]" />
          </div>

          <div className="min-w-0">
            <h1 className="text-lg font-bold text-[#142F55] sm:text-xl">
              {config.title}
            </h1>
            <p className="text-[11px] text-[#53758B] sm:text-xs">
              {config.description}
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="rounded-xl bg-white p-3 shadow-sm sm:p-4">

          {/* List Header */}
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[#142F55]">
                Daftar Aktivitas
              </h2>
              <p className="mt-0.5 text-[10px] text-gray-500">
                {loading
                  ? "Memuat aktivitas..."
                  : `${filteredProgress.length} cerita ditemukan`}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setReload((prev) => prev + 1)}
              disabled={loading}
              className="flex items-center gap-1 rounded-lg bg-[#EAF6FB] px-2.5 py-1.5 text-[10px] font-semibold text-[#1684B5] transition hover:bg-[#D1EAF5] disabled:opacity-50"
            >
              <RefreshCw
                size={12}
                className={loading ? "animate-spin" : ""}
              />
              Muat Ulang
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex items-center justify-center gap-2 py-10">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#D1EAF5] border-t-[#1684B5]" />
              <p className="text-xs text-gray-500">
                Memuat aktivitas belajar...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="py-8 text-center">
              <p className="text-xs font-semibold text-[#E54855]">
                Gagal Memuat Aktivitas
              </p>
              <p className="mt-1 text-[11px] text-gray-500">{error}</p>

              <button
                type="button"
                onClick={() => setReload((prev) => prev + 1)}
                className="mt-3 rounded-lg bg-[#1684B5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#126D96]"
              >
                Coba Lagi
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredProgress.length === 0 && (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF6FB]">
                <EmptyIcon size={23} className="text-[#1684B5]" />
              </div>

              <h3 className="mt-3 text-sm font-bold text-[#142F55]">
                {config.emptyTitle}
              </h3>

              <p className="mt-1 max-w-xs text-[11px] text-gray-500">
                {config.emptyDescription}
              </p>

              <Link
                to="/beranda/legal-stories"
                className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#1684B5] px-4 py-2 text-[11px] font-semibold text-white hover:bg-[#126D96]"
              >
                Jelajahi Cerita
                <ChevronRight size={13} />
              </Link>
            </div>
          )}

          {/* Story List */}
          {!loading && !error && filteredProgress.length > 0 && (
            <div className="space-y-2">
              {filteredProgress.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2.5 rounded-lg border border-[#E1EDF2] bg-[#FAFDFE] p-2.5 transition hover:border-[#A8D5E8] sm:gap-3 sm:p-3"
                >
                  {/* Icon */}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF6FB]">
                    <BookOpen size={18} className="text-[#1684B5]" />
                  </div>

                  {/* Information */}
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-xs font-bold text-[#142F55] sm:text-sm">
                      {item.title}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] text-gray-500">
                      <span className="flex items-center gap-1">
                        <BookMarked size={11} />
                        Scene {item.last_scene}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock3 size={11} />
                        {formatDate(item.updated_at)}
                      </span>

                      <span
                        className={`flex items-center gap-1 font-semibold ${
                          item.is_completed
                            ? "text-[#26834A]"
                            : "text-[#A66B13]"
                        }`}
                      >
                        {item.is_completed ? (
                          <CircleCheck size={11} />
                        ) : (
                          <Clock3 size={11} />
                        )}
                        {item.is_completed ? "Selesai" : "Berlangsung"}
                      </span>
                    </div>
                  </div>

                  {/* Action */}
                  <Link
                    to={getStoryLink(item.theme)}
                    className="flex shrink-0 items-center gap-1 rounded-full bg-[#1684B5] px-2.5 py-2 text-[10px] font-semibold text-white transition hover:bg-[#126D96] sm:px-3"
                  >
                    <span className="hidden sm:inline">
                      {item.is_completed ? "Baca Kembali" : "Lanjutkan"}
                    </span>
                    <span className="sm:hidden">
                      {item.is_completed ? "Baca" : "Lanjut"}
                    </span>
                    <ChevronRight size={12} />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
