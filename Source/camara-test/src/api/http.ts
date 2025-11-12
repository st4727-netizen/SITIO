import axios from "axios";

const http = axios.create({
  baseURL: "https://e0b8bf7b-fddb-4272-b7f7-66312712cce4.mock.pstmn.io",
});

export const uploadVideo = async (file: Blob) => {
  const formData = new FormData();
  formData.append("video", file, "video.mp4");
  const response = await http.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  console.log("Mock Response:", response.data);
  return response.data;
};

export const dae = async () => {
  const response = await http.get("/upload");
  return response.data;
};
