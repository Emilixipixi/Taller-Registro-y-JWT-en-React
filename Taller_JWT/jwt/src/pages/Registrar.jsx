import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/apiConfig";

function Registrar() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [rol, setRol] = useState('USER');
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const manejarSubmit = async (e) => {

        e.preventDefault();

        setError('');
        setMensaje('');

        try {
            const response = await fetch(`${API_BASE_URL}/auth/registrar`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password, rol }),
            });

            if (!response.ok) {

                const textoError = await response.text();
                throw new Error(textoError || 'No se pudo registrar el usuario');
            }

            setMensaje('Usuario registrado con éxito. Redirigiendo al login...');

            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (err) {
            setError(err.message);
        }
    };

    return (

        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-header">
                    <span className="auth-eyebrow">KrakeDev · Registro</span>
                    <h1>Crear Cuenta</h1>
                </div>

                <form onSubmit={manejarSubmit} className="auth-form">

                    <div className="form-group">
                        <label htmlFor="username">Usuario</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="rol">Rol en el sistema</label>
                        <select
                            id="rol"
                            value={rol}
                            onChange={(e) => setRol(e.target.value)}
                        >
                            <option value="USER">USER</option>
                            <option value="ADMIN">ADMIN</option>
                        </select>
                    </div>

                    {error && <p className="auth-error">{error}</p>}
                    {mensaje && <p className="auth-success">{mensaje}</p>}

                    <button type="submit" className="auth-button">Registrarme</button>

                </form>

                <p className="auth-footer">
                    ¿Ya tienes cuenta? <Link to="/login" className="auth-link">Inicia sesión</Link>
                </p>

            </div>
        </div>
    );
}

export default Registrar;
