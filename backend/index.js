import express  from "express";
import dotenv from 'dotenv';
import cors from 'cors';
import conectarDB from "./config/db.js";
import veterinarioRoutes from "./routers/veterinarioRoutes.js";
import pacienteRoutes from "./routers/pacienteRoutes.js"

const app = express();
app.use(express.json());

dotenv.config(); 

conectarDB();

// Enviando la Petición y solucionar error de CORS.
const dominiosPermitidos = [process.env.FRONTEND_URL]

const corsOptions = {
    origin: function(origin, callback) {
        if (dominiosPermitidos.indexOf(origin) !== -1 ) {
            // El origen del Request esta permitido.
            callback(null, true)
        } else {
            // El origen del Request no esta permitido.
            callback(new Error('No permitido por CORS'))
        }
    }
};

app.use(cors(corsOptions));

app.use('/api/veterinarios', veterinarioRoutes);
app.use('/api/pacientes', pacienteRoutes);

const PORT = process.env.PORT || 5000;
app.listen( PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})