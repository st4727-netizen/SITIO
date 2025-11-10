import React from 'react';
import { useNavigate } from 'react-router-dom';

const ConfirmacionDatos = () => {
  const navigate = useNavigate();

  const nombre = localStorage.getItem('nombreUsuario') || '(Sin nombre registrado)';
  const curp = localStorage.getItem('curpUsuario') || '(Sin CURP registrada)';

  const handleAceptar = () => {
    navigate('/recomendaciones-video');
  };

  return (
    <div
      style={{
        backgroundColor: '#021a72',
        width: '100vw',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
      }}
    >
      <div
        className="bg-white text-center rounded shadow"
        style={{
          maxWidth: '750px',
          width: '100%',
          borderRadius: '12px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '50px 40px',
        }}
      >
        <h1
          className="fw-bold mb-4"
          style={{
            color: '#021a72',
            fontSize: '2.4rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
          }}
        >
          Confirmación de datos
        </h1>

        <p
          className="text-dark mb-5"
          style={{
            fontSize: '1.05rem',
            maxWidth: '600px',
            lineHeight: '1.5',
          }}
        >
          Hemos guardado la información. Por favor, lee y verifica cuidadosamente que tus datos sean correctos.
        </p>

        {/* Campos de nmbre y curp estilizados para que se vean bonitos */}
        <div
          className="mx-auto mb-4 text-start"
          style={{ maxWidth: '500px', width: '100%' }}
        >
          <label
            className="fw-bold mb-2 d-block"
            style={{
              color: '#021a72',
              fontSize: '1rem',
              textAlign: 'left',
            }}
          >
            Nombre:
          </label>
          <div
            style={{
              background: 'linear-gradient(145deg, #f7f9fc, #e8edf5)',
              border: '1px solid #d0d7e3',
              borderRadius: '10px',
              padding: '10px 14px',
              color: '#021a72',
              fontWeight: '600',
              fontSize: '1rem',
              boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)',
              textAlign: 'center',
            }}
          >
            {nombre}
          </div>
        </div>

        <div
          className="mx-auto mb-5 text-start"
          style={{ maxWidth: '500px', width: '100%' }}
        >
          <label
            className="fw-bold mb-2 d-block"
            style={{
              color: '#021a72',
              fontSize: '1rem',
              textAlign: 'left',
            }}
          >
            CURP:
          </label>
          <div
            style={{
              background: 'linear-gradient(145deg, #f7f9fc, #e8edf5)',
              border: '1px solid #d0d7e3',
              borderRadius: '10px',
              padding: '10px 14px',
              color: '#021a72',
              fontWeight: '600',
              fontSize: '1rem',
              letterSpacing: '0.5px',
              boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)',
              textAlign: 'center',
            }}
          >
            {curp}
          </div>
        </div>

        <p
          className="mb-4"
          style={{
            fontSize: '1rem',
            color: '#000',
          }}
        >
          ¿Hay algún error con tus datos?{' '}
          <span
            style={{
              color: '#021a72',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontWeight: '600',
            }}
            onClick={() => navigate('/correccion')}
          >
            Solicita una corrección
          </span>
        </p>

        {/* Botón redondeado */}
        <button
          onClick={handleAceptar}
          className="btn fw-semibold px-5 py-2 mx-auto"
          style={{
            backgroundColor: '#021a72',
            color: 'white',
            fontSize: '1rem',
            width: '160px',
            border: 'none',
            borderRadius: '50px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#001080')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#021a72')}
        >
          Aceptar
        </button>
      </div>
    </div>
  );
};

export default ConfirmacionDatos;







