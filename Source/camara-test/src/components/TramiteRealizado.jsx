import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const TramiteRealizado = () => {
  const location = useLocation();

  // 🔥 Folio que viene desde navigate("/final", { state: { folio } })
  const folioDesdeNavigate = location.state?.folio;

  // 🔥 Folio que ya usabas antes (localStorage)
  const idSolicitudLocal = localStorage.getItem("idSolicitud");

  // 🔥 Elegir cuál folio mostrar (si viene desde navigate lo usamos)
  const folioBase = folioDesdeNavigate ?? idSolicitudLocal;

  // 🔥 Armado del folio final
  const folio = folioBase
    ? `ARF${String(folioBase).padStart(3, "0")}`
    : null;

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
