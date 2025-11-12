import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const GrabarVideo = () => {
  const [stream, setStream] = useState(null);
  const [recording, setRecording] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [showCountdown, setShowCountdown] = useState(false);
  const videoRef = useRef(null);
  const chunksRef = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then((mediaStream) => {
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      })
      .catch((err) => console.error('Error al acceder a la cámara:', err));
  }, []);

  const iniciarGrabacion = () => {
    setShowCountdown(true);
    let tiempo = 3;
    setCountdown(tiempo);

    const interval = setInterval(() => {
      tiempo -= 1;
      setCountdown(tiempo);
      if (tiempo === 0) {
        clearInterval(interval);
        comenzarGrabacion();
        setShowCountdown(false);
      }
    }, 1000);
  };

  const comenzarGrabacion = () => {
    if (!stream) return;
    const mediaRecorder = new MediaRecorder(stream);
    chunksRef.current = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunksRef.current.push(event.data);
    };

    mediaRecorder.onstop = () => {
      const videoBlob = new Blob(chunksRef.current, { type: 'video/webm' });
      const videoURL = URL.createObjectURL(videoBlob);
      navigate('/previsualizar', { state: { videoURL, videoBlob } });
    };

    mediaRecorder.start();
    setRecording(true);

    setTimeout(() => {
      mediaRecorder.stop();
      setRecording(false);
    }, 10000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.text}>
          Al momento de grabar, pronuncia la siguiente frase:
        </h2>
        <p style={styles.frase}>
          “Yo (tu nombre completo) estoy de acuerdo en tramitar mi Afore en Afores Ricardo”
        </p>

        <div style={styles.videoContainer}>
          <video ref={videoRef} autoPlay muted style={styles.video}></video>
          {showCountdown && <div style={styles.countdown}>{countdown}</div>}
        </div>

        <button
          style={styles.btnGrabar}
          onClick={iniciarGrabacion}
          disabled={recording || showCountdown}
        >
          {recording ? 'Grabando...' : 'Grabar'}
        </button>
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
    maxWidth: '700px',
    borderRadius: '20px',
    padding: '25px',
    textAlign: 'center',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },
  text: {
    color: '#001b74',
    fontSize: '1.3rem',
    marginBottom: '10px',
  },
  frase: {
    color: '#001b74',
    fontWeight: 'bold',
    marginBottom: '20px',
    fontSize: '1rem',
  },
  videoContainer: {
    position: 'relative',
    display: 'inline-block',
    width: '100%',
  },
  video: {
    width: '100%',
    borderRadius: '15px',
  },
  countdown: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '12vw', // Se adapta automáticamente al ancho de pantalla
    color: 'white',
    fontWeight: 'bold',
    textShadow: '0 0 20px black',
  },
  btnGrabar: {
    marginTop: '20px',
    backgroundColor: '#001b74',
    color: 'white',
    border: 'none',
    borderRadius: '25px',
    padding: '12px 30px',
    cursor: 'pointer',
    fontSize: '1rem',
    width: '100%',
    maxWidth: '250px',
  },
};

export default GrabarVideo;




