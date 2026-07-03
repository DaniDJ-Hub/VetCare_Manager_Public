import { Outlet, Navigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import useAuth from "../hooks/useAuth";

// Creando el Routing para rutas protegidas.
// Verificar si el usuario esta autenticado
const RutaProtegida = () => {
    const { auth, cargando } = useAuth();
    if (cargando) return 'Cargando...'

    return (
        <>
            <Header />
                {auth?._id ? (
                    <main className="container mx-auto mt-10">
                    <Outlet />
                    </main>
                ): <Navigate to="/" />}
            <Footer />
        </>
    )
};

export default RutaProtegida;
