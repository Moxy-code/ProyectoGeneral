import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login } = useAuth();

    const { email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', formData);
            login(res.data.token);
            window.location.href = '/';
        } catch (err) {
            console.error(err.response.data);
            alert('Error al iniciar sesión');
        }
    };

    return (
        <div className="container"> {/* <-- AÑADIDA CLASE */}
            <h2>Iniciar Sesión</h2>
            <form onSubmit={onSubmit}>
                <div className="form-group"> {/* <-- AÑADIDA CLASE */}
                    <input type="email" name="email" value={email} onChange={onChange} placeholder="Email" required />
                    <input type="password" name="password" value={password} onChange={onChange} placeholder="Contraseña" required />
                    <button type="submit" className="btn">Login</button> {/* <-- AÑADIDA CLASE */}
                </div>
            </form>
        </div>
    );
};

export default LoginPage;