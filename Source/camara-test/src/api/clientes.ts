import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:9090/clientes",
});

export const obtenerClientePorCurp = async (curp) => {
  console.log("LLAMANDO A CLIENTE POR CURP:", curp);  
  try {
    const response = await http.get(`/curp/${curp}`);
    console.log("RESPUESTA DEL BACK:", response);
    return response.data.data || response.data;
  } catch (error) {
    console.error("ERROR AL OBTENER CLIENTE:", error); 
    return null;
  }
};

//crear cliente en al hacer el registro en el formulario de la pantalla registro.jsx 
export const crearCliente = async (cliente) => {
  try {
    const response = await http.post("/crear", cliente);
    console.log("CLIENTE REGISTRADO:", response.data);
    return response.data;
  } catch (error) {
    console.error("ERROR AL CREAR CLIENTE:", error);
    throw error;
  }
};

//Actualizar información corregida en registro.jsx en caso de solicitar una correccion de datos
export const actualizarCliente = async (idCliente, cliente) => {
  try {
    const response = await http.put(`/${idCliente}`, cliente);
    console.log("CLIENTE ACTUALIZADO:", response.data);
    return response.data;
  } catch (error) {
    console.error("ERROR AL ACTUALIZAR CLIENTE:", error);
    throw error;
  }
};


http.interceptors.request.use((config) => {
  console.log("URL FINAL QUE SE ENVÍA:", config.url);
  console.log("BASE URL:", config.baseURL);
  return config;
});



