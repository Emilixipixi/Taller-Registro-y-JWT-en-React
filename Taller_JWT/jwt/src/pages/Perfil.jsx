import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/apiConfig";

function Perfil() {
    const [datosPerfil, setDatosPerfil] = useState(null);
    const [error, setError] = useState('');

    const { token, logout } = useAuth();

    const navigate = useNavigate();

    useEffect(() => {
        const cargarPerfil = async () => {

            try {
                const response = await fetch(`${API_BASE_URL}/auth/perfil`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok){
                    throw new Error ('No se pudo cargar Perfil, inicie sesion nuevamente ')
                }

                const datos = await response.json()

                setDatosPerfil(datos)

            }catch(err){

                setError(err.message)

            }
        };
       cargarPerfil(); 
    }, [token]);



    const manejarLogout = async () => {

        try {
             await fetch(`${API_BASE_URL}/auth/logout`,{
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
        } catch (err) {

            console.error('Error de red al intentar revocar el token: '+err);
            
        }

        logout();

        navigate('/login');
    }

    return (
        <div className="profile-page">
            <div className="profile-card">

                <div className="profile-header">
                    <span className="auth-eyebrow">KrakeDev · Sesión</span>
                    <h1>Perfil de Usuario</h1>
                </div>

                {error && <p className="auth-error">{error}</p>}

                {datosPerfil && (
                    <div className="profile-info">
                        <p className="profile-message">{datosPerfil.Mensaje}</p>

                        <div className="profile-row">
                            <span className="profile-label">Usuario</span>
                            <span className="profile-value">{datosPerfil.Usuario}</span>
                        </div>

                        <div className="profile-row">
                            <span className="profile-label">Rol</span>
                            <span className="profile-badge">{datosPerfil.rol_detectado}</span>
                        </div>

                        <div className="profile-row">
                            <span className="profile-label">Estado</span>
                            <span className="profile-value">{datosPerfil.status}</span>
                        </div>
                    </div>
                )}

                <button onClick={manejarLogout} className="auth-button profile-logout">
                    Cerrar Sesión
                </button>

            </div>
        </div>
    )

}

export default Perfil;
