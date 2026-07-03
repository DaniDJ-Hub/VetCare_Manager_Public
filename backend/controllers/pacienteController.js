import Paciente from "../models/Paciente.js";

// Enviando la Petición para Crear Pacientes
const agregarPaciente = async (req, res) => {
    const paciente = new Paciente(req.body);
    paciente.veterinario = req.veterinario._id;

    try {
        const pacienteAlmacenado = await paciente.save();
        res.json(pacienteAlmacenado);
    } catch (error) {
        console.log(error);
    }
};

// Obtener los Pacientes del Veterinario
const obtenerPacientes = async (req, res) => {
    const pacientes = await Paciente.find()
        .where('veterinario')
        .equals(req.veterinario);

    res.json(pacientes);
};

// Obtener un Paciente en Especifico
// const obtenerPaciente = async (req, res) => {
//     const { id } = req.params;
//     const paciente = await Paciente.findById(id);

//     if (!paciente) {
//         return res.status(404).json({ msg: 'No encontrado' });
//     }

//     if (paciente.veterinario.toString() !== req.veterinario._id.toString()) {
//         return res.status(401).json({ msg: 'Acción no válida' });
//     }

//     res.json(paciente);
// };
// CODIGO NUEVO PORQUE ME MARCABA ERROR ( CHECAR BIEN )
const obtenerPaciente = async (req, res) => {
    const { id } = req.params;

    try {
        const paciente = await Paciente.findById(id);

        if (!paciente) {
            return res.status(404).json({ msg: 'No encontrado' });
        }

        // Verificar que el campo 'veterinario' exista
        if (!paciente.veterinario || !req.veterinario) {
            return res.status(400).json({ msg: 'Datos incompletos o inválidos' });
        }

        if (paciente.veterinario.toString() !== req.veterinario._id.toString()) {
            return res.status(401).json({ msg: 'Acción no válida' });
        }

        res.json(paciente);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Hubo un error en el servidor' });
    }
};


// Actualizar Pacientes
const actualizarPaciente = async (req, res) => {
    const { id } = req.params;
    const paciente = await Paciente.findById(id);

    if (!paciente) {
        return res.status(404).json({ msg: 'No encontrado' });
    }

    if (paciente.veterinario.toString() !== req.veterinario._id.toString()) {
        return res.status(401).json({ msg: 'Acción no válida' });
    }

    // Actualizar Paciente ( Alguno de sus Datos )  ESTO ES MUY IMPORTANTE PARA ACTUALIZAR DATOS.
    paciente.nombre = req.body.nombre || paciente.nombre;
    paciente.propietario = req.body.propietario || paciente.propietario;
    paciente.email = req.body.email || paciente.email;
    paciente.fecha = req.body.fecha || paciente.fecha;
    paciente.sintomas = req.body.sintomas || paciente.sintomas;

    try {
        const pacienteActualizado = await paciente.save();
        res.json(pacienteActualizado);
    } catch (error) {
        console.log(error);
    }
};

// Eliminar un Paciente.
const eliminarPaciente = async (req, res) => {
    const { id } = req.params;
    const paciente = await Paciente.findById(id);

    if (!paciente) {
        return res.status(404).json({ msg: "No Encontrado" });
    }

    if (paciente.veterinario._id.toString() !== req.veterinario._id.toString()) {
        return res.json({ msg: "Accion no válida" });
    }

    try {
        await paciente.deleteOne();
        res.json({ msg: "Paciente Eliminado" });
    } catch (error) {
        console.log(error);
    }
};

export {
    agregarPaciente,
    obtenerPacientes,
    obtenerPaciente,
    actualizarPaciente,
    eliminarPaciente
}