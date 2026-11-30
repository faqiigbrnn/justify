
function StoryDialog({ dialog }) {
  if (!dialog) return null;

  const dialogs = Array.isArray(dialog) ? dialog : [dialog];

  return (
    <>
      {dialogs.map((item, index) => (
        <div
          key={item.id || index}
          className={`
            absolute z-20
            rounded-lg sm:rounded-xl
            border-2 border-[#2580AE]
            bg-white
            px-3 py-2 sm:px-5 sm:py-4 md:px-8 md:py-6
            shadow-md
            ${item.width || "w-[70%] md:w-[38%]"}
            ${item.position || ""}
            ${item.mobileWidth || ""}
            ${item.mobilePosition || ""}
          `}
        >
          <p className="text-xs sm:text-sm md:text-lg leading-relaxed text-gray-800 whitespace-pre-line">
            {item.text}
          </p>
        </div>
      ))}
    </>
  );
}

export default StoryDialog;
