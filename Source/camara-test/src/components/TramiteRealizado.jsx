import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const TramiteRealizado = () => {
  const location = useLocation();
  const idSolicitud = localStorage.getItem("idSolicitud");
  const folio = `ARF${String(idSolicitud).padStart(3, '0')}`;

  return (
    <div
      style={{
        backgroundColor: "#021a72",
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px 20px",
          borderRadius: "10px",
          textAlign: "center",
          maxWidth: "600px",
          width: "100%",
        }}
      >
        <h2
          style={{
            color: "#021a72",
            fontSize: "clamp(1rem, 4vw, 1.6rem)",
            lineHeight: "1.5",
            fontWeight: "bold",
          }}
        >
          El trámite se realizó de forma exitosa
        </h2>

        <p
          style={{
            marginTop: "20px",
            fontSize: "1.2rem",
            fontWeight: "bold",
            color: "#021a72",
          }}
        >
          {folio ? `Folio: ${folio}` : "Folio en proceso..."}
        </p>
      </div>
    </div>
  );
};

export default TramiteRealizado;




