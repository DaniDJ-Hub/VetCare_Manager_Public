// Creando Rutas Protegidas en Node - Middleware
import jwt from "jsonwebtoken";
import Veterinario from "../models/Veterinario.js";

const checkAuth = async (req, res, next) => {
    let token;
    // Verificar que exista el token
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        // Validar y Autenticar al Usuario con el JWT
        try {
            token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.veterinario = await Veterinario.findById(decoded.id).select(
                "-password -token -confirmado"
            );
// Añadi este codigo.
            if (!req.veterinario) {
                return res.status(404).json({ msg: "Veterinario no encontrado" });
            }

            return next();
            
        } catch (error) {
            const e = new Error("Token no Valido");
            return res.status(403).json({ msg: e.message });
        }  // puse return no lo tenia
    }

    if (!token) {
        const error = new Error("Token no Valido o inexistente");
        res.status(403).json({ msg: error.message });
    }
    
    next();
};

export default checkAuth; 