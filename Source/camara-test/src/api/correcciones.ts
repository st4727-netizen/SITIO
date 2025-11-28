import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:8083/correcciones", //ruta para hacer la petición
});

export const crearCorreccion = async (correccion: any) => {
  try {
    console.log("📤 Enviando corrección:", correccion);

    const response = await http.post("", correccion); //no lleva diagonal porque altera la ruta
    return response.data;

  } catch (error: any) {
    console.error("❌ Error creando corrección:", error.response?.data || error);
    throw error;
  }
};
