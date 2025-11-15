import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import MyLibraryPage from './components/MyLibraryPage';
import './App.css'; // <-- IMPORTAMOS EL ARCHIVO CSS

const Navbar = () => {
    const { isAuthenticated, logout } = useAuth();
    return (
        <nav className="navbar"> {/* <-- AÑADIDA CLASE */}
            <Link to="/" className="nav-link">Inicio</Link> {/* <-- AÑADIDA CLASE */}
            {isAuthenticated ? (
                <>
                    <Link to="/my-library" className="nav-link">Mi Biblioteca</Link> {/* <-- AÑADIDA CLASE */}
                    <button onClick={logout} className="logout-btn">Cerrar Sesión</button> {/* <-- AÑADIDA CLASE */}
                </>
            ) : (
                <>
                    <Link to="/login" className="nav-link">Login</Link> {/* <-- AÑADIDA CLASE */}
                    <Link to="/register" className="nav-link">Registrarse</Link> {/* <-- AÑADIDA CLASE */}
                </>
            )}
        </nav>
    );
};

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? children : <Link to="/login">Por favor, inicia sesión</Link>;
};


function App() {
    return (
        <AuthProvider>
            <Router>
                <Navbar />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/my-library" element={
                        <ProtectedRoute>
                            <MyLibraryPage />
                        </ProtectedRoute>
                    } />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;