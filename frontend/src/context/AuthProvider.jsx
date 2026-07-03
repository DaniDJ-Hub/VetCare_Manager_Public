import { useState, useEffect, createContext } from "react";
import clienteAxios from "../config/axios";
import useAuth from "../hooks/useAuth";

// Creando un Context de Autenticación.
const AuthContext = createContext()
const AuthProvider = ({ children }) => {

    const [cargando, setCargando] = useState(true) // Corregi por useState teni useEffect
    const [auth, setAuth] = useState({});
    // Autenticar al Usuario via JWT

    useEffect(() => {
        const autenticarUsuario = async () => {
            const token = localStorage.getItem('token')
            if (!token) {
                setCargando(false)
                return
            }

            const config = {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }

            try {
                const { data } = await clienteAxios('/veterinarios/perfil', config)
                setAuth(data)
            } catch (error) {
                console.log(error.response.data.msg)
                setAuth({})
            }

            setCargando(false);
        }
        autenticarUsuario();
    }, [])

    // Cerrar la sesión del Usuario.
    const cerrarSesion = () => {
        localStorage.removeItem('token')
        setAuth({})
    }

    const actualizarPerfil = async datos => {
        const token = localStorage.getItem('token')
        if (!token) {
            setCargando(false)
            return
        }

        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        }
        // Enviando los datos hacia la API
        try {
            const url = `/veterinarios/perfil/${datos._id}`
            await clienteAxios.put(url, datos, config)

            return {
                msg: 'Almacenado Correctamente',
            }
        } catch (error) {
            return {
                msg: error.response.data.msg,
                error: true
            }
        }
    }

        const guardarPassword = async (datos) => {
            const token = localStorage.getItem('token')
            if (!token) {
                setCargando(false)
                return
            }

            const config = {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            }

            try {
                const url = '/veterinarios/actualizar-password'
                const {data} = await clienteAxios.put(url, datos, config);
                console.log(data)

                return {
                    msg: data.msg
                }

            } catch (error) {
                return {
                    msg: error.response.data.msg,
                    error: true
                }
            }
        }

        return (
            <AuthContext.Provider
                value={{
                    auth,
                    setAuth,
                    cargando,
                    cerrarSesion,
                    actualizarPerfil,
                    guardarPassword
                }}
            >
                {children}
            </AuthContext.Provider>
        )
    }

    export {
        AuthProvider
    }

    export default AuthContext;