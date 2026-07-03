import Veterinario from "../models/Veterinario.js";
import generarJWT from "../helpers/generarJWT.js";
import generarId from "../helpers/generarId.js";
import emailRegistro from "../helpers/emailRegistro.js";
import emailOlvidePassword from "../helpers/emailOlvidePassword.js";

const registrar = async (req, res) => {

    const { email, nombre } = req.body;

    // Prevenir Registros de Usuarios Duplicados
    const existeUsuario = await Veterinario.findOne({ email: email });
    if (existeUsuario) {
        const error = new Error("El usuario ya existe");
        return res.status(400).json({ msg: error.message });
    }

    try {
        // Guardar un Nuevo Veterinario.
        const veterinario = new Veterinario(req.body);
        const veterinarioGuardado = await veterinario.save();

        // Enviar el Email
        emailRegistro({
            email,
            nombre,
            token: veterinarioGuardado.token
        });

        res.json(veterinarioGuardado);
    } catch (error) {
        console.log(error);
    }
};
// Accediendo a la Información del Usuario Autenticado
const perfil = (req, res) => {
    const { veterinario } = req;
    res.json({ veterinario });
};

// Encontrar el Usuario a Confirmar, Validar y mucho más
const confirmar = async (req, res) => {
    const { token } = req.params // Asi se accede a los token con .params

    const usuarioConfirmar = await Veterinario.findOne({ token })
    if (!usuarioConfirmar) {
        const error = new Error("Token no valido");
        return res.status(404).json({ msg: error.message });
    }

    try {
        usuarioConfirmar.token = null;
        usuarioConfirmar.confirmado = true;
        await usuarioConfirmar.save();

        res.json({ msg: "Usuario Confirmado Correctamente." });
    } catch (error) {
        console.log(error);
    }
};

// Primeros pasos con el Login
const autenticar = async (req, res) => {
    const { email, password } = req.body;
    // const { password } = req.body;

    // Verificar si el usuario existe
    const usuario = await Veterinario.findOne({ email })
    if (!usuario) {
        const error = new Error("El usuario no existe");
        return res.status(404).json({ msg: error.message });
    }

    // Comprobar si el usuario esta confirmado.
    if (!usuario.confirmado) { // Checar pr que lo modifique y si jalo IMPORTANTE
        const error = new Error("Tu cuenta no ha sido confirmada");
        return res.status(404).json({ msg: error.message });
    }

    // Revisar el Password.
    if (await usuario.comprobarPassword(password)) {
        // Autenticar
        // Solo trae los datos id, nombre, email y el token
        res.json({
            _id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            token: generarJWT(usuario.id),
        });
    } else {
        const error = new Error("Password incorrecto");
        return res.status(404).json({ msg: error.message });
    }
};

// Revisando si el usuario que solicita el Email Existe.
const olvidePassword = async (req, res) => {
    const { email } = req.body; // .body es para la informacion

    const existeVeterinario = await Veterinario.findOne({ email });
    if (!existeVeterinario) {
        const error = new Error("El usuario no existe");
        return res.status(404).json({ msg: error.message });
    }

    try {
        existeVeterinario.token = generarId();
        await existeVeterinario.save();
        // Primeros pasos con Resetear el Password - Enviar Emai
        // Enviar Email con instrucciones.
        emailOlvidePassword({
            email,
            nombre: existeVeterinario.nombre,
            token: existeVeterinario.token
        })


        res.json({ msg: "Hemos enviado un email con las instrucciones" })
    } catch (error) {
        console.log(error);
    }
};

// Comprobando si el Token es válido.
const comprobarToken = async (req, res) => {
    const { token } = req.params; //.params es para leer la URL.

    const tokenValido = await Veterinario.findOne({ token });

    if (tokenValido) {
        // El token es valido el usuario existe
        res.json({ msg: "Token válido y el usuario existe" });
    } else {
        const error = new Error("Token no valido");
        return res.status(404).json({ msg: error.message });
    }
};

// Almacenar el Nuevo Password.
const nuevoPassword = async (req, res) => {
    const { token } = req.params; // URL
    const { password } = req.body; // Lo que el usuario escriba.

    const veterinario = await Veterinario.findOne({ token })
    if (!veterinario) {
        const error = new Error("Hubo un error");
        return res.status(404).json({ msg: error.message });
    }

    try {
        veterinario.token = null; // Borramos el token
        veterinario.password = password; // Tenemos el password
        await veterinario.save();
        res.json({ msg: "Password Actualizado Correctamente" });
    } catch (error) {
        console.log(error)
    }
};
// Actualizando en la BD.
const actualizarPerfil = async (req, res) => {
    const veterinario = await Veterinario.findById(req.params.id);
    if (!veterinario) {
        const error = new Error("Hubo un error");
        return res.status(400).json({ msg: error.message });
    }

    const { email } = req.body
    if (veterinario.email !== req.body.email) {
        const existeEmail = await Veterinario.findOne({ email });
        if (existeEmail) {
            const error = new Error("El email ya existe");
            return res.status(400).json({ msg: error.message });
        }
    }

    try {
        veterinario.nombre = req.body.nombre;
        veterinario.email = req.body.email;
        veterinario.web = req.body.web;
        veterinario.telefono = req.body.telefono;

        const veterinarioActualizado = await veterinario.save();
        res.json(veterinarioActualizado);
    } catch (error) {
        console.log(error)
    }
};

// Actualizando el Password
const actualizarPassword = async (req, res) => {
    // Leer los Datos.
    const { id } = req.veterinario;
    const { pwd_actual, pwd_nuevo } = req.body;

    // Comprobar que el veterinario existe.
    const veterinario = await Veterinario.findById(id);
    if (!veterinario) {
        const error = new Error("Hubo un error");
        return res.status(400).json({ msg: error.message });
    }

    // Comprobar que el password actual es correcto.
    if (await veterinario.comprobarPassword(pwd_actual)) {

        // Almacenar el nuevo password
        veterinario.password = pwd_nuevo;
        await veterinario.save();
        res.json({ msg: "Password Almacenado Correctamente" });
    } else {
        const error = new Error("El Password Actual es Incorrecto");
        return res.status(400).json({ msg: error.message });
    }
};

export {
    registrar,
    perfil,
    confirmar,
    autenticar,
    olvidePassword,
    comprobarToken,
    nuevoPassword,
    actualizarPerfil,
    actualizarPassword
}