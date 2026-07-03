import mongoose from 'mongoose';

// Creando el Modelo de Pacientes.
const pacientesSchema = mongoose.Schema(
    {
        nombre: {
            type: String,
            required: true,
        },
        propietario: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
        },
        fecha: {
            type: Date,
            required: true,
            default: Date.now(),
        },
        sintomas: {
            type: String,
            required: true,
        },
        veterinario: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Veterinario",
        },
    },
    {
        timestamps: true, // Es una opción que agrega propiedades de tipo Date a un esquema.
    }
);

const Paciente = mongoose.model("Paciente", pacientesSchema);

export default Paciente;
