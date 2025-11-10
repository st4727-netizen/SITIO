import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ModalAvisoPrivacidad = () => {
  const [showModal, setShowModal] = useState(true);
  const navigate = useNavigate();

  const handleClose = () => {
    setShowModal(false);
    setTimeout(() => navigate('/tramite'), 300);
  };

  return (
    <div
      style={{
        backgroundColor: '#001970',
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        boxSizing: 'border-box',
      }}
    >
      {/* bloque principal en doonde irá la información*/}
      <div
        style={{
          backgroundColor: 'white',
          color: '#001970',
          textAlign: 'left',
          width: '100%',
          maxWidth: '800px',
          padding: 'clamp(30px, 5vw, 70px) clamp(20px, 6vw, 80px)',
          borderRadius: '10px',
          boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.3)',
        }}
      >
        <h1
          style={{
            textAlign: 'center',
            color: '#001970',
            fontSize: 'clamp(24px, 4vw, 32px)',
            marginBottom: '35px',
            fontWeight: '700',
          }}
        >
          Aviso de privacidad
        </h1>

        <p
          style={{
            fontSize: 'clamp(15px, 2vw, 18px)',
            lineHeight: '1.8',
            color: '#000',
            marginBottom: '25px',
            textAlign: 'justify',
          }}
        >
          Toda la información que proporciones en esta plataforma (como tu CURP e
          identificación) será utilizada únicamente para validar tu identidad y
          realizar el trámite de tu afore.
        </p>

        <p
          style={{
            fontSize: 'clamp(15px, 2vw, 18px)',
            lineHeight: '1.8',
            color: '#000',
            marginBottom: '30px',
            textAlign: 'justify',
          }}
        >
          Tus datos están protegidos con medidas de seguridad y no serán
          compartidos con terceros, a menos que lo exija la ley o una autoridad
          competente.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap',
            marginTop: '40px',
          }}
        >
          <button
            className="btn"
            style={{
              backgroundColor: '#001970',
              color: 'white',
              borderRadius: '50px',
              padding: '12px 45px',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: 'bold',
              flex: '1 1 150px',
              maxWidth: '220px',
              cursor: 'not-allowed',
            }}
            disabled
          >
            Aceptar
          </button>

          <button
            className="btn"
            style={{
              backgroundColor: '#44bfff',
              color: 'white',
              borderRadius: '50px',
              padding: '12px 45px',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: 'bold',
              flex: '1 1 150px',
              maxWidth: '220px',
              cursor: 'not-allowed',
            }}
            disabled
          >
            No aceptar
          </button>
        </div>
      </div>

      {/* Modal centrado */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(2px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10,
            padding: '15px',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '10px',
              padding: 'clamp(25px, 4vw, 40px) clamp(20px, 5vw, 30px)',
              maxWidth: '450px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0px 4px 25px rgba(0,0,0,0.4)',
            }}
          >
            <h5
              style={{
                color: '#001970',
                fontWeight: '700',
                marginBottom: '20px',
                fontSize: 'clamp(18px, 3vw, 24px)',
              }}
            >
              Aviso de privacidad no aceptado
            </h5>
            <p
              style={{
                fontSize: 'clamp(14px, 2vw, 16px)',
                color: '#000',
                marginBottom: '30px',
                lineHeight: '1.6',
              }}
            >
              Para continuar con el uso de esta plataforma, es necesario aceptar
              el <strong>Aviso de Privacidad</strong>. Esto garantiza el manejo
              adecuado y seguro de tu información personal conforme a la ley.
            </p>
            <button
              className="btn"
              style={{
                backgroundColor: '#001970',
                color: 'white',
                borderRadius: '50px',
                padding: '10px 35px',
                fontWeight: '700',
                fontSize: 'clamp(14px, 2vw, 16px)',
              }}
              onClick={handleClose}
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModalAvisoPrivacidad;
