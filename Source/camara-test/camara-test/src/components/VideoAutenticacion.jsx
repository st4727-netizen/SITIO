import React from "react";
import { useNavigate } from "react-router-dom";

const VideoAutenticacion = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: "#021a72",
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "10px",
          padding: "40px 60px",
          maxWidth: "700px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "1.2rem",
            color: "#000",
            lineHeight: "1.5",
            marginBottom: "25px",
          }}
        >
          Para finalizar, necesitas grabar un video de autenticación en el que
          des tu consentimiento de que aceptas tramitar tu afore con nosotros.
        </p>

        <p
          style={{
            fontWeight: "bold",
            color: "#021a72",
            fontSize: "1.1rem",
            lineHeight: "1.6",
            marginBottom: "35px",
          }}
        >
          Al momento de grabar, pronuncia la siguiente frase
          <br />
          <span style={{ fontWeight: "bold" }}>
            “yo (tu nombre completo) estoy de acuerdo en tramitar mi Afore en
            Afores Ricardo”
          </span>
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              backgroundColor: "#e4e4e4",
              borderRadius: "8px",
              width: "150px",
              height: "160px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "10px",
            }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/2706/2706914.png"
              alt="Frontal"
              style={{ width: "60px", marginBottom: "10px" }}
            />
            <p
              style={{
                fontSize: "0.9rem",
                fontWeight: "500",
                textAlign: "center",
                color: "#000",
                margin: 0,
              }}
            >
              Ponte en un ángulo frontal
            </p>
          </div>
        </div>

        {/* Botones */}
        <div style={{ display: "flex", flexDirection: "column", gap: "15px", alignItems: "center" }}>
          <button
            style={{
              backgroundColor: "#27a9ff",
              color: "#fff",
              fontWeight: "600",
              border: "none",
              borderRadius: "50px",
              width: "180px",
              padding: "10px 0",
              fontSize: "1rem",
              cursor: "pointer",
            }}
            onClick={() => navigate("/grabar-video")}
          >
            Grabar
          </button>

          <button
            style={{
              backgroundColor: "#021a72",
              color: "#fff",
              fontWeight: "600",
              border: "none",
              borderRadius: "50px",
              width: "180px",
              padding: "10px 0",
              fontSize: "1rem",
              cursor: "pointer",
            }}
            onClick={() => navigate("/final")}
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoAutenticacion;







