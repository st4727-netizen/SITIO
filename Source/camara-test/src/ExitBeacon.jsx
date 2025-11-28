import { useEffect } from "react";

const ExitBeacon = ({ idSolicitud }) => {
  useEffect(() => {
    if (!idSolicitud) return;

    const url = "http://localhost:8082/solicitudes";

    const payload = JSON.stringify({
      idSolicitud: idSolicitud,
      idEstatus: 3
    });

    const handler = () => {
      navigator.sendBeacon(url, payload);
    };

    window.addEventListener("unload", handler);

    return () => {
      window.removeEventListener("unload", handler);
    };
  }, [idSolicitud]);

  return null;
};

export default ExitBeacon;





