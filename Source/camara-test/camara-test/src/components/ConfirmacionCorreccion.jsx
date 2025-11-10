import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ConfirmacionCorreccion = () => {
  const [nombre, setNombre] = useState('');
  const [curp, setCurp] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const nombreGuardado = localStorage.getItem('nombreCorregido') || '';
    const curpGuardada = localStorage.getItem('curpCorregida') || '';
    setNombre(nombreGuardado);
    setCurp(curpGuardada);
  }, []);

  const handleAceptar = () => {
    navigate('/recomendaciones-video');
  };

  return (
    // Contenedor para asegurar que todo el fondo sea azul
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#021a72',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '30px', // espacio para que no quede pegado en pantallas pequeñas
      }}
    >
      {/* Cuadro blanco centrado */}
      <div
        className="bg-white text-center shadow"
        style={{
          width: '100%',
          maxWidth: '900px',
          minHeight: '480px',
          borderRadius: '16px',
          padding: '48px 56px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ width: '100%' }}>
          <h1
            className="fw-bold mb-3"
            style={{
              color: '#021a72',
              fontSize: '2rem',
              textAlign: 'center',
              marginTop: 0,
            }}
          >
            Confirmación de datos
          </h1>

          <p
            className="text-dark mb-4"
            style={{
              fontSize: '1.05rem',
              color: '#000',
              textAlign: 'center',
              marginTop: '6px',
            }}
          >
            Sus datos se han corregido con éxito
          </p>

          {/* Formulario con campos readOnly, cada uno en su propia cajita */}
          <form
            className="text-start mx-auto"
            style={{
              maxWidth: '600px',
              width: '100%',
              marginTop: '20px',
            }}
          >
            <div className="mb-3" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label className="form-label fw-semibold" style={{ color: '#000' }}>
                Nombre:
              </label>
              <input
                type="text"
                className="form-control"
                value={nombre}
                readOnly
                placeholder=""
                style={{
                  backgroundColor: '#eaeaea',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 14px',
                  width: '100%',
                }}
              />
            </div>

            <div className="mb-4" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label className="form-label fw-semibold" style={{ color: '#000' }}>
                CURP:
              </label>
              <input
                type="text"
                className="form-control"
                value={curp}
                readOnly
                placeholder=""
                style={{
                  backgroundColor: '#eaeaea',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 14px',
                  width: '100%',
                }}
              />
            </div>
          </form>
        </div>

        {/* Botón Aceptar */}
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <button
            className="btn fw-semibold"
            style={{
              backgroundColor: '#021a72',
              color: 'white',
              padding: '12px 56px',
              fontSize: '1.05rem',
              borderRadius: '50px',
              transition: 'all 0.25s ease',
              border: 'none',
            }}
            onClick={handleAceptar}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#001080')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#021a72')}
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmacionCorreccion;

