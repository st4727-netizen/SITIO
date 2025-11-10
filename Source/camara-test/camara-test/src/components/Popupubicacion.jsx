import React from 'react';
import { useNavigate } from 'react-router-dom';

const Popupubicacion = () => {
  const navigate = useNavigate();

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
      {/* Fondo atenuado al aparecer el pop up */}
      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '60px 40px',
          textAlign: 'center',
          maxWidth: '500px',
          width: '100%',
          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
          opacity: 0.3,
          pointerEvents: 'none',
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

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '40px',
          }}
        >
          <img
            src="/ubicacion.png"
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
            style={{
              color: '#021a72',
              fontWeight: '600',
              textDecoration: 'none',
            }}
          >
            Regístrate aquí
          </a>
        </p>

        <button
          type="button"
          style={{
            backgroundColor: '#021a72',
            color: '#fff',
            border: 'none',
            borderRadius: '25px',
            padding: '12px 50px',
            fontWeight: '600',
            fontSize: '1.1rem',
            cursor: 'pointer',
            opacity: 0.7,
          }}
          disabled
        >
          Continuar
        </button>
      </div>

      {/*  Modal para avisarle al usuario que tiene que dar acceso a su ubicacion*/}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '30px 25px',
          width: '360px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          border: '1.5px solid #021a72',
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
          }}
        >
          <h5
            style={{
              color: '#021a72',
              fontWeight: '700',
              margin: 0,
              fontSize: '1.2rem',
            }}
          >
            ⚠️ Necesitamos tu ubicación
          </h5>
          <span
            onClick={() => navigate('/')}
            style={{
              color: '#021a72',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '1.3rem',
            }}
          >
            ×
          </span>
        </div>

        <p
          style={{
            color: '#333',
            fontSize: '1rem',
            marginBottom: '20px',
            lineHeight: '1.4',
          }}
        >
          Para continuar, por favor permite el acceso a tu ubicación, de lo
          contrario no podrás continuar con tu solicitud
        </p>

        <button
          onClick={() => navigate('/')}
          style={{
            backgroundColor: '#021a72',
            color: '#fff',
            border: 'none',
            borderRadius: '25px',
            padding: '10px 50px',
            fontWeight: '600',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#03228a')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#021a72')}
        >
          Entendido
        </button>
      </div>
    </div>
  );
};

export default Popupubicacion;


