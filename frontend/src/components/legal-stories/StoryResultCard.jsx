
function StoryResultCard({ resultCard, onRestart, onExit, onComplete }) {
  if (!resultCard) return null;

  return (
    <div
      className={`
        absolute z-30
        left-1/2 top-1/2
        w-[90%] max-h-[90%]
        -translate-x-1/2 -translate-y-1/2

        md:left-[25%] md:top-1/2
        md:w-[56%] md:max-w-2xl
        md:max-h-none
        md:translate-x-0

        ${resultCard.position || ""}
      `}
    >
      {/* WRAPPER */}
      <div className="relative">

        {/* ICON */}
        <div className="
          absolute z-20
          -top-5 left-1/2
          -translate-x-1/2
          flex flex-col items-center
          md:-top-7
        ">
          <div className="relative flex flex-col items-center">
            <div className="
              relative flex h-11 w-11
              items-center justify-center
              rounded-full
              bg-linear-to-b from-[#FFD700] via-[#FFA500] to-[#FF8C00]
              p-1 shadow-lg border-2 border-white
              md:h-14 md:w-14
            ">
              <svg
                viewBox="0 0 24 24"
                className="
                  h-6 w-6 text-white
                  fill-current drop-shadow-sm
                  md:h-8 md:w-8
                "
              >
                <path d="M12 2l2.4 4.8 5.3.8-3.8 3.7.9 5.3L12 16.1 7.2 18.6l.9-5.3-3.8-3.7 5.3-.8L12 2z" />
              </svg>
            </div>

            <div className="flex gap-1 -mt-1.5">
              <div className="
                h-4 w-3 bg-[#E53E3E]
                rounded-b-xs shadow-sm transform -rotate-12
              "></div>
              <div className="
                h-4 w-3 bg-[#C53030]
                rounded-b-xs shadow-sm transform rotate-12
              "></div>
            </div>
          </div>
        </div>

        {/* CARD CONTENT */}
        <div className="
          max-h-[90vh] overflow-y-auto
          rounded-2xl
          bg-[#E8F4F8]
          px-4 pb-4 pt-9
          shadow-2xl
          border border-white/60
          md:max-h-none md:overflow-visible
          md:rounded-[28px] md:p-9 md:pt-10
        ">

          {/* Title */}
          <h2 className="
            mt-2 text-center
            text-base font-bold text-gray-900
            leading-snug
            md:text-2xl
          ">
            {resultCard.title || "Wah, kamu salah mengambil keputusan!"}
          </h2>

          {/* Subtitle */}
          {resultCard.subtitle && (
            <h3 className="
              mt-3 text-xs font-bold text-gray-900
              md:mt-5 md:text-sm
            ">
              {resultCard.subtitle}
            </h3>
          )}

          {/* List */}
          {resultCard.list && (
            <ul className="
              mt-2 space-y-1
              text-[11px] text-gray-700
              leading-snug list-disc pl-4
              md:mt-2.5 md:space-y-1.5
              md:pl-5 md:text-sm md:leading-relaxed
            ">
              {resultCard.list.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}

          {/* Conclusion */}
          {resultCard.footer && (
            <p className="
              mt-3 text-[11px] font-bold
              text-gray-900 leading-snug
              md:mt-5 md:text-sm md:leading-relaxed
            ">
              {resultCard.footer}
            </p>
          )}

          {/* Bottom Actions */}
          <div className="
            mt-4 flex flex-col gap-2
            pt-1
            md:mt-8 md:flex-row
            md:items-center md:justify-between
            md:gap-0 md:pt-2
          ">
            <button
              type="button"
              onClick={onRestart}
              className="
                w-full rounded-lg
                bg-white border border-gray-300
                px-4 py-2 text-xs font-semibold
                text-gray-800 shadow-sm
                hover:bg-gray-100 transition cursor-pointer
                md:w-auto md:px-6 md:py-2.5 md:text-sm
              "
            >
              {resultCard.restartLabel || "Ulangi Story"}
            </button>

            <button
              type="button"
              onClick={onExit}
              className="
                w-full rounded-lg
                bg-[#2580AE] px-4 py-2
                text-xs font-semibold text-white
                shadow-sm hover:bg-[#1a5d80]
                transition cursor-pointer
                md:w-auto md:px-6 md:py-2.5 md:text-sm
              "
            >
              {resultCard.exitLabel || "Pilih Story Lainnya"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default StoryResultCard;
