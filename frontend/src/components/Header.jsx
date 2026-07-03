import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

// Creando el Header de nuestro Proyecto
const Header = () => {

        const { cerrarSesion } = useAuth();
    return (
        <header className="py-10 bg-indigo-600">
            {/* Últimos Ajustes al Header */}
            <div className="container mx-auto flex flex-col 
            lg:flex-row justify-between items-center">
                <h1 className="font-bold text-2xl text-indigo-200
                text-center">
                    Administrador de Pacientes de 
                    {''}
                    <span className="text-white font-black">Veterinaria</span>
                </h1>
                {/* Últimos Ajustes al Header */}
                <nav className="flex flex-col items-center lg:flex-row gap-4 mt-5 lg:mt-0">
                    <Link to="/admin" className="text-white text-sm uppercase font-bold">Pacientes</Link>
                    <Link to="/admin/perfil" className="text-white text-sm uppercase font-bold">Perfil</Link>

                    <button
                        type="button"
                        className="text-white text-sm uppercase font-bold"
                        onClick={cerrarSesion}
                    >Cerrar Sesion</button>
                </nav>

            </div>
        </header>
    )
}

export default Header;
