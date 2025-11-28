import React from 'react'; 
import { useNavigate } from 'react-router-dom';

const ConfirmacionDatos = () => {
  const navigate = useNavigate();

  const nombre = localStorage.getItem('nombreUsuario') || '(Sin nombre registrado)';
  const curp = localStorage.getItem('curpUsuario') || '(Sin CURP registrada)';

  const handleAceptar = () => {
    // ❗ Ya NO se crea solicitud aquí
    // Solo seguimos al video porque la solicitud fue creada en InicioTramite.jsx
    navigate('/recomendaciones-video');
  };

  // 🔥 Corrección (sin cambios)
  const handleSolicitarCorreccion = () => {
    const clienteOriginal = {
      nombre,
      apellidoPaterno: localStorage.getItem("apellidoPaternoUsuario") || "",
      apellidoMaterno: localStorage.getItem("apellidoMaternoUsuario") || "",
      correo: localStorage.getItem("correoUsuario") || "",
      telefono: localStorage.getItem("telefonoUsuario") || "",
      curp
    };

    localStorage.setItem("clienteOriginal", JSON.stringify(clienteOriginal));
    navigate('/correccion');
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
          padding: '50px 40px',
        }}
      >
        <h1
          className="fw-bold mb-4"
          style={{ color: '#021a72', fontSize: '2.4rem' }}
        >
          Confirmación de datos
        </h1>

        <p className="text-dark mb-5" style={{ fontSize: '1.05rem' }}>
          Hemos guardado la información. Por favor, verifica que tus datos sean correctos.
        </p>

        <div className="mx-auto mb-4 text-start" style={{ maxWidth: '500px' }}>
          <label className="fw-bold mb-2">Nombre:</label>
          <div className="p-2 rounded" style={{ background: '#f0f4fa', fontWeight: 600 }}>
            {nombre}
          </div>
        </div>

        <div className="mx-auto mb-4 text-start" style={{ maxWidth: '500px' }}>
          <label className="fw-bold mb-2">CURP:</label>
          <div className="p-2 rounded" style={{ background: '#f0f4fa', fontWeight: 600 }}>
            {curp}
          </div>
        </div>

        <p className="mb-4">
          ¿Hay algún error con tus datos?{" "}
          <span
            onClick={handleSolicitarCorreccion}
            style={{
              color: '#021a72',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            Solicita una corrección
          </span>
        </p>

        <button
          onClick={handleAceptar}
          className="btn fw-semibold px-5 py-2"
          style={{
            backgroundColor: '#021a72',
            color: 'white',
            borderRadius: '50px',
          }}
        >
          Aceptar
        </button>
      </div>
    </div>
  );
};

export default ConfirmacionDatos;
