import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:8084/videos",
});

export const subirVideoConsentimiento = async (file, idSolicitud) => {
  const formData = new FormData();
  formData.append("file", file); // ← NOMBRE CORRECTO
  formData.append("idSolicitud", idSolicitud);

 const response = await http.post("/upload", formData);
  return response.data;
};



