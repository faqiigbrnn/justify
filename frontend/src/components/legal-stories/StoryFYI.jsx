import { useState } from "react";

function StoryFYI({ fyi, onNext }) {
  const [showLegalModal, setShowLegalModal] = useState(false);

  if (!fyi) return null;

  return (
    <>
      {/* PANEL FYI */}
      <div
        className={`
          absolute z-30
          bottom-0 left-0 right-0
          flex h-[30%] w-full flex-col
          rounded-t-2xl bg-white
          px-3 py-2 shadow-lg

          md:bottom-auto md:left-auto md:right-0 md:top-0
          md:h-full md:w-[22%]
          md:rounded-l-[20px] md:rounded-tr-none
          md:p-5

          ${fyi.position || ""}
        `}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between md:justify-end">
          <h2 className="
            flex items-center gap-2
            text-base font-bold text-[#2580AE]
            md:hidden
          ">
            <span className="
              flex h-5 w-5 items-center justify-center
              rounded-full bg-[#2580AE]
              text-xs text-white
            ">
              ?
            </span>
            FYI
          </h2>

          <button
            type="button"
            onClick={() => setShowLegalModal(true)}
            className="
              flex h-6 w-6 items-center justify-center
              rounded-full bg-[#2580AE]
              text-xs font-bold text-white
              hover:bg-[#1a5d80] transition cursor-pointer shadow-sm
            "
            title="Klik untuk melihat Dasar Hukum"
          >
            i
          </button>
        </div>

        {/* TITLE DESKTOP */}
        <div className="hidden md:block mt-4 mb-6 text-center">
          <h2 className="
            flex flex-col items-center
            text-xl font-bold text-[#2580AE]
          ">
            <span className="flex items-center gap-2">
              <span className="
                flex h-5 w-5 items-center justify-center
                rounded-full bg-[#2580AE]
                text-xs text-white
              ">
                ?
              </span>
              FYI
            </span>

            <span className="mt-1 text-sm font-semibold">
              ({fyi.title})
            </span>
          </h2>
        </div>

        {/* TITLE MOBILE */}
        <p className="mt-1 mb-2 text-xs font-semibold text-[#2580AE] md:hidden">
          {fyi.title}
        </p>

        {/* CONTENT */}
        <div className="min-h-0 flex-1 overflow-y-auto pr-1">
          <div className="flex flex-col gap-2 md:gap-5 text-xs leading-snug md:leading-normal md:text-sm">

            {fyi.heading && (
              <h3 className="font-bold text-gray-900 text-sm md:text-base">
                {fyi.heading}
              </h3>
            )}

            {fyi.content && fyi.content.map((paragraph, index) => (
              <p
                key={index}
                className="leading-relaxed text-gray-700"
              >
                {paragraph}
              </p>
            ))}

            {fyi.sections && fyi.sections.map((section, index) => (
              <div key={index} className="space-y-2">
                {section.heading && (
                  <h4 className="font-semibold text-gray-900">
                    {section.heading}
                  </h4>
                )}

                {section.question && (
                  <p className="leading-relaxed text-gray-700">
                    {section.question}
                  </p>
                )}

                {section.list && (
                  <ul className="list-disc pl-5 text-gray-700 space-y-1 text-xs leading-relaxed">
                    {section.list.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {fyi.footer && (
              <p className="text-xs leading-relaxed text-gray-700 font-medium pt-2">
                {fyi.footer}
              </p>
            )}

          </div>
        </div>

        {/* NEXT BUTTON */}
        {!fyi.hideButton && (
          <div className="mt-1 pt-1 md:pt-0 md:mt-4 flex justify-center shrink-0">
            <button
              onClick={onNext}
              className="
                rounded-md border border-[#2580AE]
                px-5 py-1 md:px-8 md:py-2
                text-sm md:text-lg font-semibold
                text-[#2580AE] hover:bg-[#BBD9E8]
                cursor-pointer
              "
            >
              {fyi.buttonLabel || "Next"} →
            </button>
          </div>
        )}
      </div>

      {/* MODAL DASAR HUKUM */}
      {showLegalModal && (
        <div
          className="
            fixed inset-0 z-120
            flex items-center justify-center
            bg-black/60 p-3 sm:p-4
          "
          onClick={() => setShowLegalModal(false)}
        >
          <div
            className="
              relative w-full max-w-sm
              max-h-[85vh] overflow-y-auto
              rounded-2xl bg-white p-5 sm:p-6 shadow-2xl
            "
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowLegalModal(false)}
              className="
                absolute top-4 right-4
                text-gray-400 hover:text-gray-600
                cursor-pointer p-1
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex items-center gap-3 mb-2 pr-6">
              <span className="
                flex h-6 w-6 items-center justify-center
                rounded-full bg-[#2580AE]
                text-xs font-bold text-white
              ">
                i
              </span>

              <h3 className="text-lg font-bold text-gray-900">
                {fyi.legalBasis?.title || "Dasar Hukum"}
              </h3>
            </div>

            <p className="text-xs text-gray-500 mb-4">
              {fyi.legalBasis?.subtitle || "Materi ini berkaitan dengan:"}
            </p>

            <div className="space-y-4 text-xs leading-relaxed text-gray-700">
              {fyi.legalBasis?.items ? (
                fyi.legalBasis.items.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <p className="font-bold text-gray-900">{item.title}</p>

                    {item.subtitle && (
                      <p className="font-semibold text-gray-800">
                        {item.subtitle}
                      </p>
                    )}

                    <p className="text-gray-600">{item.text}</p>
                  </div>
                ))
              ) : (
                <>
                  <div className="space-y-1">
                    <p className="font-bold text-gray-900">
                      1. Pasal 1458 KUHPerdata
                    </p>
                    <p className="font-semibold text-gray-800">
                      Kesepakatan dalam Jual Beli
                    </p>
                    <p className="text-gray-600">
                      Jual beli dianggap telah terjadi ketika penjual dan
                      pembeli telah mencapai kesepakatan mengenai barang dan harga.
                    </p>
                  </div>

                  <div className="space-y-1 pt-2">
                    <p className="font-bold text-gray-900">
                      2. Pasal 1320 KUHPerdata
                    </p>
                    <p className="font-semibold text-gray-800">
                      Syarat Sah Perjanjian
                    </p>
                    <p className="text-gray-600">
                      Perjanjian harus memenuhi empat syarat: kesepakatan,
                      kecakapan, objek tertentu, dan sebab yang tidak terlarang.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default StoryFYI;