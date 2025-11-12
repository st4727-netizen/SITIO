import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const InicioTramite = () => {
  const [curp, setCurp] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [aceptaPrivacidad, setAceptaPrivacidad] = useState(false);
  const [showModalCurp, setShowModalCurp] = useState(false);
  const navigate = useNavigate();

  const terminosAceptados = localStorage.getItem("terminosAceptados");
  const privacidadAceptada = localStorage.getItem("privacidadAceptada");
  useEffect(() => {
    if (terminosAceptados === "true") {
      setAceptaTerminos(true);
    } else {
      setAceptaTerminos(false);
    }
    if (privacidadAceptada === "true") {
      setAceptaPrivacidad(true);
    } else {
      setAceptaPrivacidad(false);
    }
  }, []);

  useEffect(() => {
    if (aceptaTerminos) {
      localStorage.setItem("terminosAceptados", "true");
    } else {
      localStorage.setItem("terminosAceptados", "false");
    }

    if (aceptaPrivacidad) {
      localStorage.setItem("privacidadAceptada", "true");
    } else {
      localStorage.setItem("privacidadAceptada", "false");
    }
  }, [aceptaTerminos, aceptaPrivacidad]);

  //regex para validar la curp
  const handleSubmit = () => {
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

    localStorage.setItem("nombreUsuario", "");
    localStorage.setItem("curpUsuario", curp);

    alert(`CURP enviada: ${curp}`);
    navigate("/confirmacion");
  };

  const closeModal = () => {
    setShowModalCurp(false);
    setCurp("");
  };

  const handleCheckboxChange = (id) => {
    if (id === "terms") {
      setAceptaTerminos(!aceptaTerminos);
    } else if (id === "privacy") {
      setAceptaPrivacidad(!aceptaPrivacidad);
    }
  };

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
          onClick={handleSubmit}
          style={{
            backgroundColor: "#021a72",
            color: "#fff",
            border: "none",
            width: "100%",
            padding: "10px 0",
            borderRadius: "25px",
            fontWeight: "600",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          Continuar
        </button>
      </div>

      {/* MODAL: Ventana sobrepuesta */}
      {showModalCurp && (
        <>
          {/* overlay que cubre todo el viewport */}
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

          {/* modal centrado */}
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
              Error: la CURP es inválida. Asegúrate de usar solo letras y
              números sin espacios ni caracteres especiales y revisa que sean 18
              caracteres.
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default InicioTramite;
