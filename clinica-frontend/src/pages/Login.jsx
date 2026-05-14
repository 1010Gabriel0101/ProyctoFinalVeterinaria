import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Lock, User, ShieldAlert } from 'lucide-react';
import './Login.css';

const Login = () => {
    const [credentials, setCredentials] = useState({
        nombreUsuario: '',
        password_hash: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Enviamos los datos al endpoint que creamos en UsuarioController
            const response = await api.post('/usuarios/login', credentials);

            if (response.status === 200) {
                // Guardamos el usuario en el localStorage para persistencia
                localStorage.setItem('user', JSON.stringify(response.data));
                navigate('/dashboard');
            }
        } catch (err) {
            setError('Acceso denegado: Usuario o contraseña incorrectos.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-box">
                <div className="login-header">
                    <div className="logo-icon">
                        <ShieldAlert size={40} color="#00d4ff" />
                    </div>
                    <h1>VETERINARIA MAC</h1>
                    <p>Panel de Control Administrativo</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <User className="icon" size={20} />
                        <input
                            type="text"
                            name="nombreUsuario"
                            placeholder="Nombre de Usuario"
                            value={credentials.nombreUsuario}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <Lock className="icon" size={20} />
                        <input
                            type="password"
                            name="password_hash"
                            placeholder="Contraseña"
                            value={credentials.password_hash}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <button type="submit" className="login-btn" disabled={loading}>
                        {loading ? 'Validando...' : 'INICIAR SESIÓN'}
                    </button>
                </form>

                <div className="login-footer">
                    <span>© 2026 UNAM FES Acatlán</span>
                </div>
            </div>
        </div>
    );
};

export default Login;