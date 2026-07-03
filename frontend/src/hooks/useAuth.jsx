import { useContext } from "react";
import AuthContext from "../context/AuthProvider";

// Creando un custom hook y accediendo a los datos del Context
const useAuth = () => {
    return useContext(AuthContext);
}

export default useAuth;