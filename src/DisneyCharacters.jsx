import { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard";

function DisneyCharacters() {
    const [characters, setCharacters] = useState([]);

    useEffect(() => {
        async function fetchCharacters() {
        try {
            const res = await fetch("https://api.disneyapi.dev/character");
            const data = await res.json();
            setCharacters(data.data); 
        } catch (error) {
            console.error("Failed to fetch Disney characters:", error);
        }
        }

        fetchCharacters();
    }, []);

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold text-center mb-6">
            Disney Characters
        </h1>

        {characters.length === 0 ? (
            <p className="text-center text-gray-500">Loading characters...</p>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {characters.map((char) => (
                <CharacterCard key={char._id} character={char} />
            ))}
            </div>
        )}
        </div>
    );
}

export default DisneyCharacters;