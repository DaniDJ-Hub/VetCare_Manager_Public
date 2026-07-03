
// Creando las Primeras Rutas para Veterinarios
import express from 'express';
const router = express.Router();
import {
    registrar,
    perfil,
    confirmar,
    autenticar,
    olvidePassword,
    comprobarToken,
    nuevoPassword,
    actualizarPerfil,
    actualizarPassword
} from '../controllers/veterinarioController.js';
import checkAuth from '../middleware/authMiddleware.js';

// Area publica
router.post("/", registrar);

// Primeros Pasos con la Confirmación de Cuentas
router.get('/confirmar/:token', confirmar); // Esto es un parametro dimanico

// Primeros pasos con el Login
router.post('/login', autenticar);
// Creando el Routing para Resetear Password
router.post('/olvide-password', olvidePassword);
router.route('/olvide-password/:token').get(comprobarToken).post(nuevoPassword);

// Area Privada
router.get("/perfil", checkAuth, perfil);
router.put('/perfil/:id', checkAuth, actualizarPerfil);
router.put('/actualizar-password', checkAuth, actualizarPassword);

export default router; 