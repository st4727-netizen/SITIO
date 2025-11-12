import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CurpInvalida = () => {
  const [showModal, setShowModal] = useState(true);
  const navigate = useNavigate();

  const handleClose = () => {
    setShowModal(false);
    setTimeout(() => navigate("/inicio-tramite"), 300);
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{
        backgroundColor: "#021a72",   //fondo completo azul
        padding: "20px",
      }}
    >
      {/* CUADRO PRINCIPAL CENTRADO */}
      <div
        className="rounded-4 p-5 text-center position-relative"
        style={{
          backgroundColor: "#cdd1e0",
          maxWidth: "600px",
          width: "100%",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        <h1 className="fw-bold mb-3" style={{ color: "#021a72" }}>
          Inicio de trámite
        </h1>

        <p className="text-dark mb-4">
          Ingresa tu CURP para comenzar con tu solicitud de afore
        </p>

        <div className="d-flex align-items-center justify-content-center mb-3">
          <i
            className="bi bi-person-vcard-fill me-2"
            style={{ fontSize: "1.5rem", color: "#021a72" }}
          ></i>
          <input
            type="text"
            className="form-control text-center rounded-pill"
            style={{
              width: "80%",
              backgroundColor: "#e4e4d6",
              border: "none",
              height: "40px",
            }}
            placeholder="Escribe tu CURP"
            disabled
          />
        </div>

        <div className="form-check d-flex align-items-center justify-content-center gap-2 mb-4">
          <input
            className="form-check-input"
            type="checkbox"
            checked
            readOnly
            style={{ borderColor: "#021a72" }}
          />
          <label className="form-check-label text-dark">
            Aviso de privacidad
          </label>
        </div>

        <button
          className="btn rounded-pill fw-semibold px-5 py-2"
          style={{ backgroundColor: "#021a72", color: "white" }}
          disabled
        >
          Continuar
        </button>

        {/* POP UP CENTRADO */}
        {showModal && (
          <div
            className="position-absolute"
            style={{
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 10,
            }}
          >
            <div
              className="position-relative p-4 text-center"
              style={{
                backgroundColor: "#d9d9d9",
                border: "2px solid black",
                width: "430px",
                maxWidth: "100%",
                boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                borderRadius: "4px",
              }}
            >
              <button
                onClick={handleClose}
                className="position-absolute top-0 end-0 border-0 bg-transparent fw-bold fs-5"
                style={{ color: "#021a72", cursor: "pointer" }}
              >
                ×
              </button>

              <p
                className="fw-semibold mb-0"
                style={{ color: "#021a72", fontSize: "1rem" }}
              >
                Error: la CURP es inválida. Asegúrate de usar solo letras y
                números sin espacios ni caracteres especiales,
                adicionalmente revisa que sí sean 18 caracteres.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CurpInvalida;

