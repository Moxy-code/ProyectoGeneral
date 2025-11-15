import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const { login } = useAuth();

    const { username, email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', formData);
            login(res.data.token);
            window.location.href = '/';
        } catch (err) {
            console.error(err.response.data);
            alert('Error al registrarse');
        }
    };

    return (
        <div className="container"> {/* <-- AÑADIDA CLASE */}
            <h2>Registrarse</h2>
            <form onSubmit={onSubmit}>
                <div className="form-group"> {/* <-- AÑADIDA CLASE */}
                    <input type="text" name="username" value={username} onChange={onChange} placeholder="Usuario" required />
                    <input type="email" name="email" value={email} onChange={onChange} placeholder="Email" required />
                    <input type="password" name="password" value={password} onChange={onChange} placeholder="Contraseña" required />
                    <button type="submit" className="btn">Registrarse</button> {/* <-- AÑADIDA CLASE */}
                </div>
            </form>
        </div>
    );
};

export default RegisterPage;