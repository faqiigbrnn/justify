
function StoryCharacter({ character }) {
  if (!character) return null;

  const characters = Array.isArray(character)
    ? character
    : [character];

  return (
    <>
      {characters.map((item, index) => (
        <img
          key={item.name || index}
          src={item.image}
          alt={item.name || "Karakter cerita"}
          className={`
            absolute bottom-0 z-30
            h-auto w-auto
            max-h-none md:max-h-[85vh]
            object-contain
            ${item.width || ""}
            ${item.position || ""}
            ${item.mobileWidth || ""}
            ${item.mobilePosition || ""}
          `}
        />
      ))}
    </>
  );
}

export default StoryCharacter;
