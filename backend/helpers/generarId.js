// Generar un Token único

const generarId = () => {
    //  Esto genera un token mas complejo.
    return Date.now().toString(32) + Math.random().toString(32).substring(2);
}

export default generarId;