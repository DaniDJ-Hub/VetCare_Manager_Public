// Creando Formulario para Pacientes.
import { useState, useEffect } from 'react';
import Alerta from '../components/Alerta';
import usePacientes from '../hooks/usePacientes';

// State al Formulario.
const Formulario = () => {
    const [nombre, setNombre] = useState("");
    const [propietario, setPropietario] = useState("");
    const [email, setEmail] = useState("");
    const [fecha, setFecha] = useState("");
    const [sintomas, setSintomas] = useState("");
    const [id, setId] = useState(null);

    const [alerta, setAlerta] = useState({});

    const { guardarPaciente, paciente } = usePacientes();

    // Llenando el Formulario con los datos del Paciente a editar.
    // Esto es muy importante para llenar los datos en el formulario.
    useEffect(() => {
        if (paciente?.nombre) {
            setNombre(paciente.nombre);
            setPropietario(paciente.propietario);
            setEmail(paciente.email);
            setFecha(paciente.fecha);
            setSintomas(paciente.sintomas);
            setId(paciente._id);
            }
    }, [paciente])

    const handleSubmit = e => {
        e.preventDefault();

        // Validar el Formulario.
        if ([nombre, propietario, email, fecha, sintomas].includes('')) { // Todas son obligatorias
            setAlerta({
                msg: "Todos los campos son obligatorios.",
                error: true
            });
            // Desplazar la vista hacia arriba
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        // Almacenando Pacientes en la BD
        guardarPaciente({ nombre, propietario, email, fecha, sintomas, id })
        // Resetear la alerta en caso de éxito
        setAlerta({
            msg: "Guardado Correctamente",
        })
        // Borramos los datos del formulario al presionar 'Guardar Cambios'.
        setNombre('')
        setPropietario('')
        setEmail('')
        setFecha('')
        setSintomas('')
        setId('')
    }

    const { msg } = alerta
    return (
        <>
            <h2 className='font-black text-3xl text-center'>Administrador de Pacientes</h2>

            <p className='text-xl mt-5 mb-10 text-center'>
                Añade tus pacientes y {''}
                <span className='text-indigo-600 font-bold'>Administralos.</span>
            </p>

            {msg && <Alerta alerta={alerta} />}

            <form
                className="bg-white py-10 px-5 mb-10 lg:mb-5 shadow-md
            rounded-md"
                onSubmit={handleSubmit}
            >
                <div className="mb-5">
                    <label
                        htmlFor="nombre"
                        className="text-gray-700 uppercase font-bold mb-2"
                    >Nombre Mascota</label>
                    <input
                        id="nombre"
                        type="text"
                        placeholder="Nombre de la Mascota"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400
                    rounded-md"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                </div>

                <div className="mb-5">
                    <label
                        htmlFor="propietario"
                        className="text-gray-700 uppercase font-bold mb-2"
                    >Nombre Propietario</label>
                    <input
                        id="propietario"
                        type="text"
                        placeholder="Nombre de la Propietario"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400
                    rounded-md"
                        value={propietario}
                        onChange={(e) => setPropietario(e.target.value)}
                    />
                </div>

                <div className="mb-5">
                    <label
                        htmlFor="email"
                        className="text-gray-700 uppercase font-bold mb-2"
                    >Email Propietario</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Email del Propietario"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400
                    rounded-md"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="mb-5">
                    <label
                        htmlFor="fecha"
                        className="text-gray-700 uppercase font-bold mb-2"
                    >Fecha Alta</label>
                    <input
                        id="fecha"
                        type="date"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400
                    rounded-md"
                        value={fecha}
                        onChange={(e) => setFecha(e.target.value)}
                    />
                </div>

                <div className="mb-5">
                    <label
                        htmlFor="sintomas"
                        className="text-gray-700 uppercase font-bold mb-2"
                    >Sintomas</label>
                    <textarea
                        id="sintomas"
                        placeholder="Describe los Sintomas de la Mascota"
                        className="border-2 w-full p-2 mt-2 placeholder-gray-400
                    rounded-md"
                        value={sintomas}
                        onChange={(e) => setSintomas(e.target.value)}
                    />
                </div>

                <input
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700
                    w-full p-3 uppercase text-white font-bold py-2 
                    px-4 rounded cursor-pointer transition-colors"
                    value={ id ? "Guardar Cambios" : "Agregar Paciente" }
                />

            </form>
        </>
    )
}

export default Formulario;
