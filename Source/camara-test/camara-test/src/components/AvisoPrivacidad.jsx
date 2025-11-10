import React from 'react';
import { useNavigate } from 'react-router-dom';

const AvisoPrivacidad = () => {
  const navigate = useNavigate();

  const handleAceptar = () => {
    localStorage.setItem('privacidadAceptada', 'true');
    navigate('/tramite');
  };

  const handleNoAceptar = () => {
    localStorage.removeItem('privacidadAceptada');
    navigate('/aviso-privacidad');
  };

  return (
    <div
      style={{
        backgroundColor: '#001970',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          color: '#001970',
          textAlign: 'left',
          width: '100%',
          maxWidth: '800px',
          padding: '40px 30px',
          borderRadius: '12px',
          boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.3)',
        }}
      >
        <h1
          style={{
            textAlign: 'center',
            color: '#001970',
            fontSize: 'clamp(22px, 4vw, 32px)', // Escala automatica de tamaño
            marginBottom: '25px',
            fontWeight: '700',
          }}
        >
          Aviso de privacidad
        </h1>

        <p
          style={{
            fontSize: 'clamp(14px, 2.5vw, 18px)', 
            lineHeight: '1.8',
            color: '#000',
            marginBottom: '20px',
          }}
        >
          Toda la información que proporciones en esta plataforma (como tu CURP e
          identificación) será utilizada únicamente para validar tu identidad y
          realizar el trámite de tu afore.
        </p>

        <p
          style={{
            fontSize: 'clamp(14px, 2.5vw, 18px)',
            lineHeight: '1.8',
            color: '#000',
            marginBottom: '30px',
          }}
        >
          Tus datos están protegidos con medidas de seguridad y no serán
          compartidos con terceros, a menos que lo exija la ley o una autoridad
          competente.
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap', // Hace que los botones bajen en telefonos
            justifyContent: 'center',
            gap: '15px',
            marginTop: '40px',
          }}
        >
          <button
            onClick={handleAceptar}
            style={{
              backgroundColor: '#001970',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              padding: '12px 35px',
              fontSize: 'clamp(14px, 2.5vw, 16px)',
              fontWeight: 'bold',
              cursor: 'pointer',
              flex: '1 1 150px', //  Ajuste flexible
              maxWidth: '200px',
              height: '45px',
            }}
          >
            Aceptar
          </button>

          <button
            onClick={handleNoAceptar}
            style={{
              backgroundColor: '#44bfff',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              padding: '12px 35px',
              fontSize: 'clamp(14px, 2.5vw, 16px)',
              fontWeight: 'bold',
              cursor: 'pointer',
              flex: '1 1 150px',
              maxWidth: '200px',
              height: '45px',
            }}
          >
            No aceptar
          </button>
        </div>
      </div>
    </div>
  );
};

export default AvisoPrivacidad;
