
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';

const AforeForm = () => {
  const navigate = useNavigate();

  const [curp, setCurp] = useState('');
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [aceptaPrivacidad, setAceptaPrivacidad] = useState(false);
  const [showModalCurp, setShowModalCurp] = useState(false);

  // NUEVO: estado del modal de ubicación
  const [showLocationModal, setShowLocationModal] = useState(false);

  const handleLocationRequest = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setShowLocationModal(true); // Abrir modal
        },
        (error) => {
          if (error.code === error.PERMISSION_DENIED) {
            navigate('/ubicacion');
          }
        }
      );
    } else {
      alert('Tu navegador no soporta la geolocalización.');
    }
  };

  return (
    <div
      style={{
        backgroundColor: '#021a72',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        position: 'relative',
      }}
    >

      {/* ---------- MODAL DE UBICACIÓN ---------- */}
      {showLocationModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              backgroundColor: '#fff',
              padding: '30px',
              borderRadius: '12px',
              width: '90%',
              maxWidth: '400px',
              textAlign: 'center',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            }}
          >
            <h2 style={{ marginBottom: '20px', color: '#021a72', fontWeight: '700', fontSize: '1.5rem' }}>
              Acceso concedido
            </h2>

            <p style={{ marginBottom: '30px', fontSize: '1.1rem', color: '#333' }}>
              Gracias, acceso a ubicación concedido.
            </p>

            <button
              onClick={() => {
                setShowLocationModal(false);
                navigate('/tramite');
              }}
              style={{
                backgroundColor: '#021a72',
                color: '#fff',
                border: 'none',
                borderRadius: '25px',
                padding: '10px 40px',
                fontSize: '1rem',
                cursor: 'pointer',
                fontWeight: '600',
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}
      {/* ---------------------------------------- */}

      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '60px 40px',
          textAlign: 'center',
          maxWidth: '500px',
          width: '100%',
          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
        }}
      >
        <h1
          style={{
            color: '#021a72',
            fontWeight: '700',
            fontSize: '2.5rem',
            marginBottom: '20px',
          }}
        >
          Solicita tu afore
        </h1>

        <p
          style={{
            color: '#333',
            fontSize: '1.1rem',
            marginBottom: '30px',
          }}
        >
          Ingresa tu CURP para comenzar con tu solicitud de afore
        </p>

        {/* Imagen centrada */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '40px',
          }}
        >
          <img
            src="/ubicacion.svg"
            alt="Permitir ubicación"
            style={{
              width: '250px',
              maxWidth: '100%',
              borderRadius: '8px',
              border: '1px solid #ccc',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          />
        </div>

        <p style={{ marginBottom: '25px', fontSize: '1rem' }}>
          ¿No estás registrado?{' '}
          <a
            href="#"
            onClick={() => navigate('/registro')}
            style={{
              color: '#021a72',
              fontWeight: '600',
              textDecoration: 'underline',
            }}
          >
            Regístrate aquí
          </a>
        </p>

        <button
          type="button"
          onClick={handleLocationRequest}
          style={{
            backgroundColor: '#021a72',
            color: '#fff',
            border: 'none',
            borderRadius: '25px',
            padding: '12px 50px',
            fontWeight: '600',
            fontSize: '1.1rem',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#03228a')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#021a72')}
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

export default AforeForm;
