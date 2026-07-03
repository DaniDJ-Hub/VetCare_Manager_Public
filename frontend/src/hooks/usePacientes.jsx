import { useContext } from "react";
import PacientesContext from "../context/PacientesProvider";

// Creando un Custom Hook para Pacientes.
const usePacientes = () => {
    return useContext(PacientesContext);
}

export default usePacientes;