import { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard";

const DisneyCharacters = () => {
    const [characters, setCharacters] = useState([]);
    const [formData, setFormData] = useState({
        name: "",
        imageUrl: "",
        film: "",
    });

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

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newCharacter = {
        _id: Date.now(), // temporary unique ID
        name: formData.name,
        imageUrl: formData.imageUrl || "https://via.placeholder.com/150",
        films: [formData.film],
        };

        setCharacters([newCharacter, ...characters]);
        setFormData({ name: "", imageUrl: "", film: "" });
    };

    const handleRemove = (id) => {
        const filtered = characters.filter((char) => char._id !== id);
        setCharacters(filtered);
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold text-center mb-6">Disney Characters</h1>

        {/* Form Section */}
        <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded-xl p-6 mb-8 max-w-md mx-auto"
        >
            <h2 className="text-xl font-semibold mb-4 text-center">Add New Character</h2>

            <div className="mb-3">
            <label className="block text-gray-700 mb-1">Name</label>
            <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
                required
            />
            </div>

            <div className="mb-3">
            <label className="block text-gray-700 mb-1">Image URL</label>
            <input
                type="text"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
            />
            </div>

            <div className="mb-4">
            <label className="block text-gray-700 mb-1">Film</label>
            <input
                type="text"
                name="film"
                value={formData.film}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
            />
            </div>

            <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md w-full transition"
            >
            Add Character
            </button>
        </form>

        {/* Character Grid */}
        {characters.length === 0 ? (
            <p className="text-center text-gray-500">Loading characters...</p>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {characters.map((char) => (
                <CharacterCard key={char._id} character={char} onRemove={handleRemove} />
            ))}
            </div>
        )}
        </div>
    );
};

export default DisneyCharacters;