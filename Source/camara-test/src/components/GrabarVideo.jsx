import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { subirVideoConsentimiento } from "../api/video";

const GrabarVideo = () => {
  const [stream, setStream] = useState(null);
  const [recording, setRecording] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [showCountdown, setShowCountdown] = useState(false);
  const videoRef = useRef(null);
  const chunksRef = useRef([]);
  const navigate = useNavigate();

  // ✅ Recuperar partes del nombre
  const nombre = localStorage.getItem("nombreUsuario") || "";
  const apellidoPaterno = localStorage.getItem("apellidoPaternoUsuario") || "";
  const apellidoMaterno = localStorage.getItem("apellidoMaternoUsuario") || "";

  // ✅ Construir nombre completo
  const nombreCompleto = `${nombre} ${apellidoPaterno} ${apellidoMaterno}`.trim();


  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((mediaStream) => {
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      })
      .catch((err) => console.error("Error al acceder a la cámara:", err));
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
      const videoBlob = new Blob(chunksRef.current, { type: "video/webm" });
      const videoURL = URL.createObjectURL(videoBlob);
      navigate("/previsualizar", { state: { videoURL, videoBlob } });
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
      <div
        style={{
          position: "relative",
          backgroundColor: "transparent",
        }}
      >
        <div style={styles.card}>
          <h2 style={styles.text}>
            Al momento de grabar, pronuncia la siguiente frase:
          </h2>

          {/* ✅ Frase dinámica con el nombre */}
          <p style={styles.frase}>
            “Yo, <strong>{nombreCompleto}</strong>, estoy de acuerdo en tramitar mi Afore en
            Afores Ricardo”
          </p>
        </div>

        <div style={styles.videoContainer}>
          <video ref={videoRef} autoPlay muted style={styles.video}></video>
          {showCountdown && <div style={styles.countdown}>{countdown}</div>}

          <div style={styles3.wrapper}>
            <button
              onClick={iniciarGrabacion}
              disabled={recording || showCountdown}
              style={{
                ...styles3.btnGrabar,
                ...(recording ? styles3.recordingButton : {}),
                ...(showCountdown ? styles3.countdownDisabled : {}),
              }}
            >
              <div
                style={{
                  ...styles3.indicador,
                  ...(recording ? styles3.recordingIndicator : {}),
                }}
              ></div>
            </button>

            <span
              style={{ color: "white", fontSize: "18px", marginTop: "6px" }}
            >
              {recording ? "Grabando..." : "Grabar"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: "#001b74",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    minWidth: "480px",
  },
  card: {
    position: "relative",
    top: "50px",
    zIndex: 2,
    backgroundColor: "white",
    width: "100%",
    maxWidth: "700px",
    borderRadius: "20px",
    padding: "10px 25px",
    textAlign: "center",
    boxShadow: "0 1px 10px rgba(0,0,0,0.2)",
  },
  text: {
    color: "#001b74",
    marginBottom: "10px",
  },
  frase: {
    color: "#001b74",
    fontWeight: "bold",
  },
  videoContainer: {
    position: "relative",
    display: "inline-block",
    width: "100%",
    maxWidth: "700px",
  },
  video: {
    width: "100%",
    borderRadius: "15px",
  },
  countdown: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    fontSize: "12vw",
    color: "white",
    fontWeight: "bold",
    textShadow: "0 0 20px black",
  },
};

const styles3 = {
  wrapper: {
    position: "fixed",
    left: 0,
    right: 0,
    bottom: "180px",
    zIndex: 3,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  },
  btnGrabar: {
    width: "65px",
    height: "65px",
    borderRadius: "50%",
    border: "4px solid #9ca3af",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "transform 150ms ease",
    background: "transparent",
    cursor: "pointer",
  },

  indicador: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#ef4444",
    transition: "transform 150ms ease",
  },

  recordingButton: {
    borderColor: "#dc2626",
  },

  recordingIndicator: {
    background: "#dc2626",
  },

  countdownDisabled: {
    pointerEvents: "none",
    opacity: 0.5,
  },
};

export default GrabarVideo;

