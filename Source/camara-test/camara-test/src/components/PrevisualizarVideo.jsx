import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const PrevisualizarVideo = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const videoURL = location.state?.videoURL;
  const videoBlob = location.state?.videoBlob;

  const handleVolver = () => {
    navigate('/grabar-video');
  };

  const handleContinuar = async () => {
    if (!videoBlob) {
      alert('No hay video para enviar');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('video', videoBlob, 'videoAfore.mp4');

      const response = await fetch('http://localhost:8000/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Error al subir el video');
      }

      console.log('✅ Video subido correctamente');
      navigate('/final');
    } catch (error) {
      console.error('❌ Error al subir el video:', error);
      alert('Error de conexión con el servidor');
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

