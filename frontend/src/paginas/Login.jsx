import { useState } from 'react'
import { Link, useNavigate} from 'react-router-dom'
import Alerta from '../components/Alerta'
import useAuth from '../hooks/useAuth'
import clienteAxios from '../config/axios'

// Autenticación de Usuarios - Primeros pasosAutenticación de Usuarios - Primeros pasos
const Login = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [alerta, setAlerta] = useState({})

    const { setAuth } = useAuth()

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Validar emial y password
        if([email, password].includes('')) {
            setAlerta({
                msg: 'Todos los campos son obligatorios',
                error: true
            });

            return 
        }
        // Guardar el token en LocalStorage.
        try {
            const { data } = await clienteAxios.post('/veterinarios/login', {email, password})
            localStorage.setItem('token', data.token)
            setAuth(data)
            navigate('/admin')
        } catch (error) {
            setAlerta({
                msg: error.response.data.msg,
                error: true
            })
        }
    }

    const { msg } = alerta
    return (                // Primeros Estilos con el Login.
        <>      
                <div>
                    <h1 className="text-indigo-600 font-black text-6xl">
                        Inicia Sesión y Administra tus  {""} 
                        <span className="text-black"> Pacientes</span>
                    </h1>
                </div>

                {/* Creando el Formulario para el Login */}
                <div className='mt-20 md:mt-5 shadow-lg px-5 py-10 rounded-xl bg-white'>
                    {msg && <Alerta 
                        alerta={alerta}
                    />}

                    <form onSubmit={handleSubmit}>
                        <div className="my-5">
                            <label
                                className="uppercase text-gray-600 block text-xl font-bold"
                            >
                                Email
                            </label>
                            <input 
                                type="email"
                                placeholder="Email de Registro"
                                className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="my-5">
                            <label
                                className="uppercase text-gray-600 block text-xl font-bold"
                            >
                                Password
                            </label>
                            <input 
                                type="password"
                                placeholder="Tu Password"
                                className="border w-full p-3 mt-3 bg-gray-50 rounded-xl"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>

                        <input 
                            type="submit"
                            value="Iniciar Sesión"
                            className="bg-indigo-700 w-full py-3 px-10 rounded-xl 
                            text-white uppercase font-bold mt-5 hover:cursor-pointer
                            hover:bg-indigo-800 md:w-auto "
                        />

                    </form> 

                    {/* Añadiendo Routing hacia Registro y Olvide mi Passwor */}
                    <nav className='mt-10 lg:flex lg:justify-between'>
                        <Link  // Es un elemento de React-router-dom
                            className='block text-center my-5 text-gray-500'
                            to="/registrar">¿No tienes una cuenta? Regístrate</Link >
                        <Link 
                            className='block text-center my-5 text-gray-500'
                            to="/olvide-password">Olvide mi Password</Link >
                    </nav>
                </div>

        </>
    );
};

export default Login;
