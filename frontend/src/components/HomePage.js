import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
    const [games, setGames] = useState([]);
    const [newGame, setNewGame] = useState({ title: '', genre: '', platform: '' });
    const [reviews, setReviews] = useState({});
    const { token, isAuthenticated } = useAuth();

    useEffect(() => {
        const fetchGames = async () => {
            const res = await axios.get('http://localhost:5000/api/games');
            setGames(res.data);
        };
        fetchGames();
    }, []);

    const handleAddGame = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:5000/api/games', newGame);
        setNewGame({ title: '', genre: '', platform: '' });
        const res = await axios.get('http://localhost:5000/api/games');
        setGames(res.data);
    };

    const handleAddReview = async (gameId) => {
        if (!reviews[gameId]) return;
        await axios.post(`http://localhost:5000/api/games/${gameId}/reviews`, 
            { text: reviews[gameId] },
            { headers: { 'x-auth-token': token } }
        );
        setReviews({ ...reviews, [gameId]: '' });
        const res = await axios.get('http://localhost:5000/api/games');
        setGames(res.data);
    };

    const handleAddToLibrary = async (gameId) => {
        if (!isAuthenticated) {
            alert('Debes iniciar sesión para realizar esta acción.');
            return;
        }
        try {
            const res = await axios.post('http://localhost:5000/api/users/library', 
                { gameId },
                { headers: { 'x-auth-token': token } }
            );
            alert(res.data.msg || 'Juego añadido a tu biblioteca con éxito.');
        } catch (err) {
            alert(err.response.data.msg || 'Error al añadir el juego a la biblioteca.');
        }
    };

    // --- NUEVO: Función para eliminar un juego ---
    const handleDeleteGame = async (gameId) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este juego?')) {
            await axios.delete(`http://localhost:5000/api/games/${gameId}`);
            // Actualizamos el estado para quitar el juego de la lista sin necesidad de recargar
            setGames(games.filter(game => game._id !== gameId));
        }
    };

    // --- NUEVO: Función para eliminar una reseña ---
    const handleDeleteReview = async (reviewId) => {
        try {
            await axios.delete(`http://localhost:5000/api/games/reviews/${reviewId}`, {
                headers: { 'x-auth-token': token }
            });
            // Recargamos los juegos para que la reseña eliminada desaparezca de la vista
            const res = await axios.get('http://localhost:5000/api/games');
            setGames(res.data);
        } catch (err) {
            // El backend devolverá un error si el usuario no es el autor de la reseña
            alert(err.response.data.msg || 'No tienes permiso para eliminar esta reseña.');
        }
    };

    return (
        <div className="container">
            <h1>Librería de Videojuegos</h1>
            
            <div className="form-container">
                <form onSubmit={handleAddGame}>
                    <div className="form-group">
                        <input type="text" placeholder="Título" value={newGame.title} onChange={(e) => setNewGame({ ...newGame, title: e.target.value })} required />
                        <input type="text" placeholder="Género" value={newGame.genre} onChange={(e) => setNewGame({ ...newGame, genre: e.target.value })} required />
                        <input type="text" placeholder="Plataforma" value={newGame.platform} onChange={(e) => setNewGame({ ...newGame, platform: e.target.value })} required />
                        <button type="submit" className="btn btn-add">Añadir Juego</button>
                    </div>
                </form>
            </div>

            <hr />

            {games.map(game => (
                <div key={game._id} className="game-card">
                    <h3>{game.title}</h3>
                    <p>Género: {game.genre} | Plataforma: {game.platform}</p>
                    
                    {token && (
                        <div className="form-group">
                            <input 
                                className="review-input"
                                type="text" 
                                placeholder="Escribe una reseña" 
                                value={reviews[game._id] || ''} 
                                onChange={(e) => setReviews({ ...reviews, [game._id]: e.target.value })} 
                            />
                            <button onClick={() => handleAddReview(game._id)} className="btn btn-review">Añadir Reseña</button>
                        </div>
                    )}

                    <div className="reviews-list">
                        <h4>Reseñas:</h4>
                        {game.reviews.map(review => (
                            <p key={review._id}>
                                {review.text}
                                {/* --- NUEVO: Botón para eliminar una reseña (solo si está logueado) --- */}
                                {isAuthenticated && (
                                    <button onClick={() => handleDeleteReview(review._id)} className="btn btn-remove" style={{marginLeft: '10px'}}>
                                        Eliminar Reseña
                                    </button>
                                )}
                            </p>
                        ))}
                    </div>

                    <div className="form-group" style={{marginTop: '15px'}}>
                        {isAuthenticated && (
                            <button onClick={() => handleAddToLibrary(game._id)} className="btn btn-library">
                                Añadir a mi Biblioteca
                            </button>
                        )}
                        {/* --- NUEVO: Botón para eliminar un juego --- */}
                        <button onClick={() => handleDeleteGame(game._id)} className="btn btn-remove" style={{marginLeft: '10px'}}>
                            Eliminar Juego
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default HomePage;