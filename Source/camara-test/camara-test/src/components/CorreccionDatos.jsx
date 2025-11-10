import React from 'react';
import { useNavigate } from 'react-router-dom';

const CorreccionDatos = () => {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        backgroundColor: '#00146e',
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
        className="bg-white text-start shadow"
        style={{
          maxWidth: '820px',
          width: '100%',
          borderRadius: '16px',
          boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
          padding: 'clamp(20px, 5vw, 60px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Texto superior */}
        <p
          className="text-dark mb-4"
          style={{
            fontSize: 'clamp(0.95rem, 2vw, 1.05rem)',
            lineHeight: '1.7',
            color: '#000',
          }}
        >
          Si necesitas solicitar una corrección en tus datos, puedes solicitarla
          a través de los siguientes medios:
        </p>

        {/* Bloque gris con contacto de correo y teléfono */}
        <div
          className="p-4 mb-4"
          style={{
            backgroundColor: '#e5e5e5',
            borderRadius: '8px',
            width: '100%',
            maxWidth: '500px',
            margin: '0 auto',
          }}
        >
          <p
            className="mb-3 d-flex align-items-center justify-content-start"
            style={{
              fontSize: 'clamp(1rem, 2.2vw, 1.1rem)',
              color: '#000',
            }}
          >
            <i
              className="bi bi-telephone-fill me-3"
              style={{ fontSize: '1.5rem' }}
            ></i>
            <strong>Teléfono:</strong>&nbsp;449 102 8752
          </p>

          <p
            className="mb-0 d-flex align-items-center justify-content-start"
            style={{
              fontSize: 'clamp(1rem, 2.2vw, 1.1rem)',
              color: '#000',
              wordBreak: 'break-word',
            }}
          >
            <i
              className="bi bi-envelope-fill me-3"
              style={{ fontSize: '1.5rem' }}
            ></i>
            <strong>Correo electrónico:</strong>&nbsp;
            <a
              href="mailto:st4727@utr.edu.mx"
              style={{
                color: '#00146e',
                textDecoration: 'none',
                fontWeight: '500',
              }}
            >
              st4727@utr.edu.mx
            </a>
          </p>
        </div>

        {/* Texto inferior */}
        <p
          className="text-dark"
          style={{
            fontSize: 'clamp(0.95rem, 2vw, 1.05rem)',
            lineHeight: '1.7',
            color: '#000',
            textAlign: 'justify',
          }}
        >
          Por favor, incluye tu nombre completo, CURP correcta y una breve
          descripción del error para agilizar el proceso. Te ayudaremos a
          corregir tu información lo antes posible.
        </p>

        {/* Botón continuar */}
        <div className="text-center mt-5">
          <button
            className="btn fw-semibold"
            style={{
              backgroundColor: '#00146e',
              color: 'white',
              padding: 'clamp(10px, 2vw, 12px) clamp(40px, 8vw, 60px)',
              fontSize: 'clamp(0.95rem, 2vw, 1.05rem)',
              borderRadius: '50px',
              transition: 'all 0.3s ease',
            }}
            onClick={() => navigate('/confirmacion-correccion')}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = '#001080')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = '#00146e')
            }
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CorreccionDatos;







