function CharacterCard({ character, onRemove }) {
    return (
        <div className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
        <img
            src={character.imageUrl || "https://via.placeholder.com/150"}
            alt={character.name}
            className="w-32 h-32 object-cover rounded-full mb-3"
        />
        <h2 className="text-lg font-semibold text-gray-800">{character.name}</h2>

        {character.films?.length > 0 && (
            <p className="text-sm text-gray-500 mt-1">
            Appears in: {character.films.slice(0, 2).join(", ")}
            </p>
        )}

        {/* Remove button */}
        <button
            onClick={() => onRemove(character._id)}
            className="mt-3 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm transition"
        >
            Remove
        </button>
        </div>
    );
}

export default CharacterCard;