
import StoryCharacter from "./StoryCharacter.jsx";
import StoryFYI from "./StoryFYI.jsx";
import StoryDialog from "./StoryDialog.jsx";
import StoryResultCard from "./StoryResultCard.jsx";

function StoryScene({
  scene,
  onBack,
  onNext,
  onSelectChoice,
  onRestart,
  onExit,
  onComplete
}) {
  return (
    <main className="fixed inset-0 overflow-hidden bg-gray-100">
      <div className="relative h-full w-full overflow-hidden">

        {/* Background */}
        <img
          src={scene.background.background}
          alt="Background cerita"
          className={`absolute inset-0 h-full w-full ${scene.background.objectFit || "object-cover"} ${scene.background.objectPosition || ""}`}
        />

        {scene.overlay && (
          <div className={`absolute inset-0 z-10 ${scene.overlay}`} />
        )}

        {/* Area Cerita - Tetap Full Screen */}
        <div className="absolute inset-0 overflow-hidden">

          {/* Narasi */}
          {scene.narration && (
            <div
              className={`z-30 px-3 sm:px-6 pointer-events-none ${
                scene.narrationPosition ||
                "absolute top-20 sm:top-25 left-[45%] -translate-x-1/2 w-[75%] sm:w-auto max-w-2xl"
              }`}
            >
              <p
                className={`text-white drop-shadow-md whitespace-pre-line ${
                  scene.narrationTextClass ||
                  "text-xs sm:text-base md:text-2xl text-left font-bold leading-relaxed"
                }`}
              >
                {scene.narration}
              </p>
            </div>
          )}

          {/* Area Karakter */}
{/* Area Karakter */}
{!scene.resultCard && (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <StoryCharacter character={scene.character} />
  </div>
)}

{/* Dialog */}
{!scene.resultCard && (
  <StoryDialog dialog={scene.dialog} />
)}

          {/* Kartu Hasil */}
          {scene.resultCard && (
            <StoryResultCard
              resultCard={scene.resultCard}
              onRestart={onRestart}
              onExit={onComplete}
            />
          )}

          {/* Pilihan */}
          {scene.choices && (
            <div
              className={`absolute z-20 flex flex-col gap-2 sm:gap-3.5 ${
                scene.choicesPosition ||
                scene.choices?.choicesPosition ||
                "left-[32%] top-[48%] w-[28%]"
              }`}
            >
              {(Array.isArray(scene.choices)
                ? scene.choices
                : [scene.choices]
              ).map((choice, index) => {
                const label =
                  typeof choice === "string" ? choice : choice.text;

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => {
                      if (choice.onClick) {
                        choice.onClick();
                      } else if (onSelectChoice) {
                        onSelectChoice(choice, index);
                      } else {
                        onNext();
                      }
                    }}
                    className="w-full rounded-xl sm:rounded-2xl border-2 border-[#BBD9E8] bg-white px-2 py-2 sm:px-6 sm:py-3 text-center text-[10px] sm:text-sm md:text-base font-semibold text-gray-800 shadow-md transition-all duration-200 hover:bg-[#2580AE] hover:text-white cursor-pointer active:scale-95"
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Tombol Aksi Akhir */}
          {scene.actionButtons && (
            <div
              className={`absolute z-30 ${
                scene.actionButtonsPosition ||
                "bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 w-[90%] sm:w-[55%] flex flex-wrap items-center justify-center sm:justify-between gap-2"
              }`}
            >
              <button
                type="button"
                onClick={onRestart}
                className="rounded-lg sm:rounded-xl border border-gray-300 bg-white px-3 py-2 sm:px-7 sm:py-2.5 text-[10px] sm:text-sm font-semibold text-gray-800 shadow-md hover:bg-gray-100 transition cursor-pointer"
              >
                {scene.actionButtons.restartLabel || "Ulangi Story"}
              </button>

              <button
                type="button"
                onClick={onComplete}
                className="rounded-lg sm:rounded-xl bg-[#2071a3] hover:bg-[#185a82] px-3 py-2 sm:px-7 sm:py-2.5 text-[10px] sm:text-sm font-semibold text-white shadow-md transition cursor-pointer"
              >
                {scene.actionButtons.exitLabel || "Pilih Story Lainnya"}
              </button>
            </div>
          )}
        </div>

        {/* Navigasi */}
        <div className="absolute inset-x-0 top-0 z-50 flex items-center justify-between gap-2 p-2.5 sm:gap-3 sm:p-5 pointer-events-none">
          <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto">
            <button
              onClick={onBack}
              className="rounded-lg bg-white px-3 py-1.5 sm:px-8 sm:py-2 text-xs sm:text-md font-semibold text-gray-800 shadow-md hover:bg-[#BBD9E8] border-2 border-[#2580AE] cursor-pointer"
            >
              ← Back
            </button>

            <button
              onClick={onExit}
              title="Keluar dari cerita"
              className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-white text-sm sm:text-lg font-bold text-red-500 shadow-md hover:bg-red-50 border border-red-300 cursor-pointer"
            >
              ✕
            </button>
          </div>

          {!scene.fyi &&
            !scene.resultCard &&
            !scene.choices &&
            !scene.actionButtons &&
            !scene.hideNextButton && (
              <button
                onClick={onNext}
                className="pointer-events-auto rounded-lg bg-white px-3 py-1.5 sm:px-8 sm:py-2 text-xs sm:text-md font-semibold text-gray-800 shadow-md hover:bg-[#BBD9E8] border-2 border-[#2580AE] cursor-pointer"
              >
                {scene.buttonLabel || (scene.isEnding ? "Selesai ✓" : "Next →")}
              </button>
            )}
        </div>

        {/* Panel FYI */}
        <StoryFYI fyi={scene.fyi} onNext={onNext} />

      </div>
    </main>
  );
}

export default StoryScene;
