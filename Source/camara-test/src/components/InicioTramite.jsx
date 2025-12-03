import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { obtenerClientePorCurp } from "../api/clientes";
import { obtenerSolicitudesPorCliente, crearSolicitud } from '../api/solicitudes';

const InicioTramite = () => {
  const [curp, setCurp] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [aceptaPrivacidad, setAceptaPrivacidad] = useState(false);
  const [showModalCurp, setShowModalCurp] = useState(false);
  const navigate = useNavigate();

  const terminosAceptados = localStorage.getItem("terminosAceptados");
  const privacidadAceptada = localStorage.getItem("privacidadAceptada");

  useEffect(() => {
    setAceptaTerminos(terminosAceptados === "true");
    setAceptaPrivacidad(privacidadAceptada === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem("terminosAceptados", aceptaTerminos ? "true" : "false");
    localStorage.setItem("privacidadAceptada", aceptaPrivacidad ? "true" : "false");
  }, [aceptaTerminos, aceptaPrivacidad]);

  const handleSubmit = async () => {
    const curpRegex =
      /^[A-Z]{4}\d{6}[HM](AS|BC|BS|CC|CL|CM|CS|CH|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QT|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS)[A-Z]{3}[0-9A-Z]\d$/;

    if (!curpRegex.test(curp.toUpperCase())) {
      setShowModalCurp(true);
      return;
    }

    if (!aceptaTerminos || !aceptaPrivacidad) {
      alert("Debes aceptar los términos y el aviso de privacidad.");
      return;
    }

    // ✅ BUSCAR CLIENTE
    const cliente = await obtenerClientePorCurp(curp);

    if (!cliente) {
      alert("No se encontró un cliente con esa CURP.");
      return;
    }

    const nombreCompleto = `${cliente.nombre} ${cliente.apellidoPaterno || ""} ${cliente.apellidoMaterno || ""}`.trim();

    localStorage.setItem("idCliente", cliente.id_cliente);
    localStorage.setItem("nombreUsuario", nombreCompleto);
    localStorage.setItem("curpUsuario", curp);

    alert(`Cliente encontrado: ${nombreCompleto}`);
    alert(`CURP enviada: ${curp}`);

    // ✅ CONSULTAR SOLICITUDES
    const solicitudes = await obtenerSolicitudesPorCliente(cliente.id_cliente);
    console.log("📌 SOLICITUDES RECIBIDAS EN InicioTramite.jsx:", solicitudes);

    // Buscar si ya existe una solicitud finalizada
    const solicitudFinalizada = solicitudes.find(s => s.id_estatus === 2);

    if (solicitudFinalizada) {
      console.log("✅ Solicitud ya finalizada, redirigiendo al final...");
      localStorage.setItem("idSolicitud", solicitudFinalizada.idSolicitud);
      return navigate("/final");
    }


    if (solicitudes.length > 0) {
      const ultima = solicitudes[solicitudes.length - 1];

      // 🔹 GUARDAR SIEMPRE EL ID DE LA ÚLTIMA SOLICITUD
      localStorage.setItem("idSolicitud", ultima.idSolicitud);

      // ✅ ESTATUS 2 → VALIDADA
     if (ultima.idEstatus === 2 ){
      alert("✅ Tu trámite ya está validado.");

      navigate("/final", { 
        state: { 
          folio: ultima.idSolicitud 
        }
      });

      return;
     }


      // ✅ ESTATUS 3 → RECHAZADA
      if (ultima.idEstatus === 3) {
        alert("⚠️ Tu solicitud fue rechazada. Se generará un nuevo folio.");
        const nueva = await crearSolicitud(cliente.id_cliente);

        // 🔹 GUARDAR ID NUEVO
        localStorage.setItem("idSolicitud", nueva.idSolicitud);

        console.log("Nueva solicitud creada:", nueva);
        navigate("/confirmacion");
        return;
      }

      // ✅ ESTATUS 1 → EN PROCESO
      if (ultima.idEstatus === 1) {
        alert("🔄 Tienes un trámite en proceso, continúa.");
        navigate("/confirmacion");
        return;
      }
    }

    // ✅ SIN solicitudes → crear nueva
    const nueva = await crearSolicitud(cliente.id_cliente);

    // 🔹 GUARDAR ID NUEVO
    localStorage.setItem("idSolicitud", nueva.idSolicitud);

    console.log("Primera solicitud creada:", nueva);
    navigate("/confirmacion");
  };

  const closeModal = () => {
    setShowModalCurp(false);
    setCurp("");
  };

  const handleCheckboxChange = (id) => {
    if (id === "terms") setAceptaTerminos(!aceptaTerminos);
    if (id === "privacy") setAceptaPrivacidad(!aceptaPrivacidad);
  };

  const botonHabilitado = curp.length === 18;

  return (
    <div
      style={{
        backgroundColor: "#021a72",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      {/* CUADRO CON INFORMACIÓN CENTRADO */}
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "12px",
          padding: "50px 60px",
          maxWidth: "480px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          position: "relative",
        }}
      >
        <h1
          style={{
            color: "#021a72",
            fontWeight: "700",
            marginBottom: "20px",
            fontSize: "1.8rem",
          }}
        >
          Inicio de trámite
        </h1>

        <p
          style={{
            color: "#333",
            marginBottom: "30px",
            fontSize: "1rem",
          }}
        >
          Ingresa tu CURP para comenzar con tu solicitud de afore
        </p>

        {/* Campo CURP */}
        <div style={{ textAlign: "left", marginBottom: "25px" }}>
          <label
            style={{
              display: "block",
              fontWeight: "600",
              color: "#000",
              marginBottom: "10px",
            }}
          >
            <i className="bi bi-person-badge me-2"></i> CURP
          </label>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <input
              type="text"
              className="form-control"
              placeholder="Escriba su CURP (18 caracteres)"
              maxLength={18}
              value={curp}
              onChange={(e) => setCurp(e.target.value.toUpperCase())}
              style={{
                width: "100%",
                maxWidth: "350px",
                backgroundColor: "#f2f2f2",
                borderRadius: "25px",
                textAlign: "center",
                border: "1px solid #ccc",
                padding: "10px 15px",
                fontSize: "1rem",
                color: "#000",
              }}
            />
          </div>
          <small
            style={{
              color: "#666",
              display: "block",
              marginTop: "8px",
              textAlign: "center",
            }}
          >
            ¿No conoces la CURP?{" "}
            <a
              href="https://www.gob.mx/curp/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#021a72", textDecoration: "underline" }}
            >
              Consúltala aquí
            </a>
          </small>
        </div>

        {/* Checkboxes */}
        <div style={{ textAlign: "left", marginBottom: "10px" }}>
          <input
            type="checkbox"
            id="terminos"
            checked={aceptaTerminos}
            readOnly
            onChange={() => handleCheckboxChange("terms")}
            style={{ marginRight: "8px" }}
          />
          <label htmlFor="terminos">
            <span
              onClick={() => navigate("/terminos")}
              style={{
                color: "#021a72",
                textDecoration: "underline",
                cursor: "pointer",
              }}
            >
              Términos y condiciones
            </span>
          </label>
        </div>

        <div style={{ textAlign: "left", marginBottom: "30px" }}>
          <input
            type="checkbox"
            id="privacidad"
            checked={aceptaPrivacidad}
            onChange={() => handleCheckboxChange("privacy")}
            readOnly
            style={{ marginRight: "8px" }}
          />
          <label htmlFor="privacidad">
            <span
              onClick={() => navigate("/privacidad")}
              style={{
                color: "#021a72",
                textDecoration: "underline",
                cursor: "pointer",
              }}
            >
              Aviso de privacidad
            </span>
          </label>
        </div>

        {/* Botón continuar */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!botonHabilitado}
          style={{
            backgroundColor: botonHabilitado ? "#021a72" : "#7a86b8",
            color: "#fff",
            border: "none",
            width: "100%",
            padding: "10px 0",
            borderRadius: "25px",
            fontWeight: "600",
            fontSize: "1rem",
            cursor: botonHabilitado ? "pointer" : "not-allowed",
            opacity: botonHabilitado ? 1 : 0.7,
          }}
        >
          Continuar
        </button>
      </div>

      {/* MODAL: Ventana sobrepuesta */}
      {showModalCurp && (
        <>
          <div
            onClick={closeModal}
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.35)",
              backdropFilter: "blur(2px)",
              zIndex: 2000,
            }}
          />

          <div
            role="dialog"
            aria-modal="true"
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 2100,
              width: "420px",
              maxWidth: "90%",
              padding: "24px",
              backgroundColor: "#ffffff",
              borderRadius: "14px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.35)",
              textAlign: "center",
            }}
          >
            <button
              onClick={closeModal}
              style={{
                position: "absolute",
                top: "10px",
                right: "12px",
                background: "transparent",
                border: "none",
                fontSize: "20px",
                color: "#021a72",
                cursor: "pointer",
                fontWeight: "700",
              }}
              aria-label="Cerrar"
            >
              ×
            </button>

            <p
              style={{
                color: "#021a72",
                fontWeight: 600,
                fontSize: "1rem",
                margin: 0,
              }}
            >
              Error: la CURP es inválida. Revisa que sean 18 caracteres.
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default InicioTramite;


