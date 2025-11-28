//modal global para abandonar y actualizar a id 3, aun no funciona al 100 
import React, { useEffect, useState } from "react";
import { actualizarEstatusSolicitud } from "./api/solicitudes";

const ExitGuard = () => {
  const [show, setShow] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setPendingAction(() => () => window.location.reload());
      setShow(true);
      return "";
    };

    window.addEventListener("beforeunload", handler);

    return () => window.removeEventListener("beforeunload", handler);
  }, []);

  const abandonar = async () => {
    const idSolicitud = localStorage.getItem("idSolicitud");

    if (idSolicitud) {
      await actualizarEstatusSolicitud(Number(idSolicitud), 3);
    }

    pendingAction?.(); // ejecuta salir
  };

  return (
    show && (
      <div style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999
      }}>
        <div style={{
          background: "white",
          padding: 25,
          borderRadius: 15,
          width: "90%",
          maxWidth: 400,
          textAlign: "center"
        }}>
          <h2>¿Deseas abandonar tu solicitud?</h2>
          <p>Tu trámite será marcado como <b>rechazado</b>.</p>

          <button
            onClick={abandonar}
            style={{
              background: "#d9534f",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: 10,
              marginRight: 10
            }}>
            Sí, abandonar
          </button>

          <button
            onClick={() => setShow(false)}
            style={{
              background: "#0275d8",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: 10
            }}>
            Continuar
          </button>
        </div>
      </div>
    )
  );
};

export default ExitGuard;


