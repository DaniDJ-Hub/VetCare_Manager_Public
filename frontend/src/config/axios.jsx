import axios from 'axios';

// Creando una URLBase en Axios.
const clienteAxios = axios.create({
    baseURL: `${import.meta.env.VITE_BACKEND_URL}/api`,
})

export default clienteAxios;