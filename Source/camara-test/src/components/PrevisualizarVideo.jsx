import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { subirVideoConsentimiento } from '../api/video';

const PrevisualizarVideo = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const videoBlob = location.state?.videoBlob;
  const [videoURL, setVideoURL] = useState(location.state?.videoURL || null);

  // 🔹 Crear blob URL seguro
  useEffect(() => {
    if (videoBlob) {
      const url = URL.createObjectURL(videoBlob);
      setVideoURL(url);
      return () => URL.revokeObjectURL(url); // liberar memoria al desmontar
    }
  }, [videoBlob]);

  const handleVolver = () => {
    navigate('/grabar-video');
  };

  const handleContinuar = async () => {
    try {
      const idSolicitud = localStorage.getItem('idSolicitud');
      console.log("📌 ID SOLICITUD EN LOCALSTORAGE:", idSolicitud);

      if (!idSolicitud || idSolicitud === "undefined") {
        alert("Hubo un error con tu solicitud. Regresa al inicio.");
        console.error("⛔ idSolicitud inválido:", idSolicitud);
        return;
      }

      if (!videoBlob) throw new Error('No hay video disponible para subir');

      // 🔹 Convertir Blob → File
      const archivo = new File([videoBlob], "video_consentimiento.mp4", {
        type: "video/mp4",
      });

      // 1️⃣ Subir video
      await subirVideoConsentimiento(archivo, idSolicitud);
      console.log('✅ Video subido correctamente');

      // 2️⃣ Actualizar estatus
      await axios.put(
        `http://localhost:8082/solicitudes/${idSolicitud}`,
        { id_estatus: 2 }
      );

      console.log('✅ Estatus actualizado a 2 (finalizado)');

      // 3️⃣ Navegar
      navigate('/final', {
        state: { idSolicitud }
      });

    } catch (error) {
      console.error('Error al continuar:', error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.text}>Previsualiza tu video</h2>

        {videoURL ? (
          <video src={videoURL} controls style={styles.video} />
        ) : (
          <p style={styles.warning}>No hay video disponible</p>
        )}

        <div style={styles.buttonContainer}>
          <button style={styles.volverBtn} onClick={handleVolver}>
            Volver a grabar
          </button>
          <button style={styles.continuarBtn} onClick={handleContinuar}>
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#001b74',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  card: {
    backgroundColor: 'white',
    width: '100%',
    maxWidth: '600px',
    borderRadius: '20px',
    padding: '30px',
    textAlign: 'center',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },
  text: {
    color: '#001b74',
    marginBottom: '20px',
    fontSize: '1.5rem',
  },
  video: {
    width: '100%',
    borderRadius: '15px',
    marginBottom: '20px',
  },
  warning: {
    color: '#001b74',
    marginBottom: '20px',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '15px',
  },
  volverBtn: {
    backgroundColor: '#32a6f9',
    color: 'white',
    border: 'none',
    borderRadius: '25px',
    padding: '10px 25px',
    cursor: 'pointer',
    fontSize: '16px',
    flex: '1 1 150px',
  },
  continuarBtn: {
    backgroundColor: '#001b74',
    color: 'white',
    border: 'none',
    borderRadius: '25px',
    padding: '10px 25px',
    cursor: 'pointer',
    fontSize: '16px',
    flex: '1 1 150px',
  },
};

export default PrevisualizarVideo;



