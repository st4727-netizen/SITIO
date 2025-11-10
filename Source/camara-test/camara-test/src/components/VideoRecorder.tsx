import { useState, useRef, useEffect } from "react";
import { uploadVideo } from "../api/http";

const VideoRecorder = () => {
  const [recording, setRecording] = useState<boolean>(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream: MediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob([...chunksRef.current], { type: "video/mp4" });
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        setVideoBlob(blob);
      };
      mediaRecorder.start();
      setRecording(true);
    } catch (error) {
      console.error("Error al acceder a la cámara/micrófono:", error);
    }
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current || !videoRef.current?.srcObject) return;
    mediaRecorderRef.current.stop();
    setRecording(false);
    videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
    videoRef.current.srcObject = null;
  };

  const handleUpload = async () => {
    if (!videoBlob) {
      alert("No hay video para subir");
      return;
    }
    setUploading(true);
    try {
      const response = await uploadVideo(videoBlob);
      console.log("Video subido con éxito:", response);
      alert("Video subido correctamente 🎉");
    } catch (error) {
      alert("Error al subir el video ❌");
      console.log(error);
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    return () => {
      if (videoUrl) {
        URL.revokeObjectURL(videoUrl);
        setVideoUrl(null);
      }
    };
  }, [videoUrl]);

  return (
    <div>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        height={300}
        width={400}
      ></video>
      <div>
        {recording ? (
          <button
            className="bg-blue-500 rounded p-1 px-5 text-white hover:bg-blue-700 hover:transition-all"
            onClick={stopRecording}
          >
            Detener Grabación
          </button>
        ) : (
          <button
            className="bg-blue-500 rounded p-1 px-5 text-white hover:bg-blue-700 hover:transition-all"
            onClick={startRecording}
          >
            Iniciar Grabación
            <VideoRecorder />
          </button>
        )}
      </div>
      {videoUrl && (
        <div className="mt-5 border-t-2 pt-5">
          <h3 className="text-2xl m-3 border-2 border-amber-500 text-center">
            Video Grabado:
          </h3>
          <video src={videoUrl} controls></video>
          <a
            href={videoUrl}
            download="video.mp4"
            className="mt-5 bg-blue-500 rounded p-1 px-5 text-white hover:bg-blue-700 hover:transition-all"
          >
            Descargar Video
          </a>
          <button
            onClick={handleUpload}
            className="bg-purple-500 rounded p-1 px-5 text-white hover:bg-purple-700 transition-all"
            disabled={uploading || !videoBlob}
          >
            {uploading ? "Subiendo..." : "Subir Video"}
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoRecorder;
