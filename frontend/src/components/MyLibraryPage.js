import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const MyLibraryPage = () => {
    const [library, setLibrary] = useState([]);
    const { token } = useAuth();

    useEffect(() => {
        const fetchLibrary = async () => {
            if (!token) return;
            const res = await axios.get('http://localhost:5000/api/users/library', {
                headers: { 'x-auth-token': token }
            });
            setLibrary(res.data);
        };
        fetchLibrary();
    }, [token]);

    const handleRemoveFromLibrary = async (gameId) => {
        await axios.delete(`http://localhost:5000/api/users/library/${gameId}`, {
            headers: { 'x-auth-token': token }
        });
        setLibrary(library.filter(game => game._id !== gameId));
    };

    return (
        <div className="container"> {/* <-- AÑADIDA CLASE */}
            <h1>Mi Biblioteca Personal</h1>
            {library.length === 0 ? (
                <p>Tu biblioteca está vacía.</p>
            ) : (
                library.map(game => (
                    <div key={game._id} className="game-card"> {/* <-- AÑADIDA CLASE */}
                        <h3>{game.title}</h3>
                        <p>{game.genre} - {game.platform}</p>
                        <button onClick={() => handleRemoveFromLibrary(game._id)} className="btn btn-remove"> {/* <-- AÑADIDA CLASE */}
                            Quitar de mi biblioteca
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default MyLibraryPage;