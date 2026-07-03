// Primeros pasos mostrando a los pacientes.
import usePacientes from "../hooks/usePacientes";

const Pacientes = ({ paciente }) => {

    const { setEdicion, eliminarPaciente} = usePacientes()

    const { email, fecha, nombre, propietario, sintomas } = paciente
    // Formateando la Fecha para leerlo en Español MX
    const formatearFecha = (fecha) => {
        const nuevaFecha = new Date(fecha);
        return new Intl.DateTimeFormat('es-MX', { dateStyle: 'long' }).format(nuevaFecha);
    }
    // Finalizando el Componente para Mostrar Pacientes.
    return (
        <div className="mx-5 my-10 bg-white shadow-md px-5 py-10 rounded-xl">
            <p className="font-bold uppercase text-indigo-700 my-2"> Nombre: {''}
                <span className="font-normal normal-case text-black">{nombre}</span>
            </p>
            <p className="font-bold uppercase text-indigo-700 my-2"> Propietario: {''}
                <span className="font-normal normal-case text-black">{propietario}</span>
            </p>
            <p className="font-bold uppercase text-indigo-700 my-2"> Email Contacto: {''}
                <span className="font-normal normal-case text-black">{email}</span>
            </p>
            <p className="font-bold uppercase text-indigo-700 my-2"> Fecha de Alta: {''}
                <span className="font-normal normal-case text-black">{formatearFecha(fecha)}</span>
            </p>
            <p className="font-bold uppercase text-indigo-700 my-2"> Sintomas: {''}
                <span className="font-normal normal-case text-black">{sintomas}</span>
            </p>

            <div>
                <button
                    type="button"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white 
                    font-bold py-2 px-10 uppercase rounded-lg cursor-pointer"
                    onClick={() => setEdicion(paciente)}
                >Editar</button>

                <button
                    type="button"
                    className="bg-red-600 hover:bg-red-700 text-white 
                    font-bold py-2 px-10 uppercase rounded-lg cursor-pointer"
                    onClick={() => eliminarPaciente(_id)}
                >Eliminar</button>
            </div>
        </div>
    )
}

export default Pacientes
