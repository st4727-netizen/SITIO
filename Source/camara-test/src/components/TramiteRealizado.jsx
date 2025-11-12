import React from "react";

const TramiteRealizado = () => {
  return (
    <div
      style={{
        backgroundColor: "#021a72",
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px", // evita que se pegue a los bordes en móviles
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
          width: "100%", // ocupa todo el ancho disponible hasta 600px
        }}
      >
        <h2
          style={{
            color: "#021a72",
            fontSize: "clamp(1rem, 4vw, 1.6rem)", // se adapta a la pantalla
            lineHeight: "1.5",
            fontWeight: "bold",
          }}
        >
          El trámite se realizó de forma exitosa, por favor revisa tu correo
          para ver el estatus
        </h2>
      </div>
    </div>
  );
};

export default TramiteRealizado;
