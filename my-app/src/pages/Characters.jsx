// src/pages/Characters.jsx
import { useEffect, useState } from "react";
import { getCharacters } from "../services/api";

export default function Characters() {
    const [characters, setCharacters] = useState([]);

    useEffect(() => {
        getCharacters().then(setCharacters);
    }, []);

    return (
        <div>
            <h1>Characters</h1>
            {characters.map(c => (
                <div key={c.id}>
                    <h3>{c.name}</h3>
                    <p>Level {c.level}</p>
                </div>
            ))}
        </div>
    );
}