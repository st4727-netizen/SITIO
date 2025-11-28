import React from "react";
import { useNavigate } from "react-router-dom";

const CorreccionEnviada = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: "#021a72",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "12px",
          maxWidth: "600px",
          textAlign: "center"
        }}
      >
        <h2 style={{ color: "#021a72", marginBottom: "20px" }}>
          Corrección enviada
        </h2>

        <p style={{ fontSize: "1rem", marginBottom: "20px" }}>
          Tu solicitud de corrección está siendo validada.  
          En caso de dudas o si deseas más información, puedes comunicarte al:
        </p>

        <p style={{ fontWeight: "bold", marginBottom: "10px" }}>
          📞 449 102 8752
        </p>

        <p style={{ fontWeight: "bold", marginBottom: "30px" }}>
          ✉️ st4727@utr.edu.mx
        </p>

        <button
          onClick={() => navigate("/recomendaciones-video")}
          style={{
            backgroundColor: "#021a72",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "25px",
            cursor: "pointer",
            fontSize: "1rem"
          }}
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

export default CorreccionEnviada;
