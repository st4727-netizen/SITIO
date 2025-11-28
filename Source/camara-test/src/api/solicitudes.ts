import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:8082/solicitudes",
});

// Crear solicitud (solo UNA VEZ)
export const crearSolicitud = async (idCliente: number) => {
  try {
    const payload = {
      idCliente,
      idEstatus: 1,
      fecha: new Date().toISOString().slice(0, 19),
      estado: true,
    };

    console.log("📤 Payload ENVIADO:", payload);

    const response = await http.post("", payload);

    console.log("📥 Respuesta:", response.data);

    return response.data;
  } catch (error: any) {
    console.error("❌ Error creando solicitud:", error.response?.data || error.message);
    throw error;
  }
};

export const obtenerSolicitudesPorCliente = async (idCliente: number) => {
  try {
    const response = await http.get(`/cliente/${idCliente}`);
    return response.data;
  } catch (error: any) {
    console.error("❌ Error obteniendo solicitudes:", error.response?.data || error.message);
    throw error;
  }
};


// ❗ LLÁMALO desde cualquier pantalla para actualizar estatus
export const actualizarEstatusSolicitud = async (idSolicitud: number, idEstatus: number) => {
  try {
    const payload = {
      id_estatus: idEstatus, // ⬅️ nombre EXACTO del backend
    };

    console.log("📤 Actualizando ID", idSolicitud, "→", payload);

    const response = await http.put(`/${idSolicitud}`, payload);

    console.log("📥 Actualización exitosa:", response.data);

    return response.data;
  } catch (error: any) {
    console.error("❌ Error actualizando solicitud:", error.response?.data || error.message);
    throw error;
  }
};

// Para ExitGuard (si el usuario abandona)
export const rechazarSolicitud = async (idSolicitud: number) => {
  return actualizarEstatusSolicitud(idSolicitud, 3);
};









