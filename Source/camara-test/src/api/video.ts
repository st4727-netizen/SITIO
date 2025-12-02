import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:8084/videos",
});

export const subirVideoConsentimiento = async (file, idSolicitud) => {
  const formData = new FormData();

  // 🔹 Siempre string, nunca number
  formData.append("idSolicitud", Number(idSolicitud));

  // 🔹 File correcto
  formData.append("file", file);

  const response = await http.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};




