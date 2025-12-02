import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { crearCliente } from '../api/clientes';
 //import { crearSolicitud } from "../api/solicitudes";

const Registro = () => {
  const navigate = useNavigate();

  const [curp, setCurp] = useState('');
  const [nombre, setNombre] = useState('');
  const [paterno, setPaterno] = useState('');
  const [materno, setMaterno] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');

  // ✅ Validación del formulario
  const isFormValid =
    curp.trim() !== '' &&
    nombre.trim() !== '' &&
    paterno.trim() !== '' &&
    materno.trim() !== '' &&
    correo.trim() !== '' &&
    telefono.trim() !== '';

  const handleContinuar = async () => {
    try {
      const datosCliente = {
        curp: curp.toUpperCase(),
        nombre,
        apellidoPaterno: paterno,
        apellidoMaterno: materno,
        correo,
        telefono,
        estado: true
      };

      console.log("🟢 Datos que se van a enviar:", datosCliente);
      const nuevoCliente = await crearCliente(datosCliente);

      console.log("🟢 Respuesta del backend:", nuevoCliente);

      // ✅ Guardar info del cliente para pantallas siguientes
      localStorage.setItem("idCliente", nuevoCliente.id_cliente);
      localStorage.setItem("clienteOriginal", JSON.stringify(datosCliente));
      localStorage.setItem("nombreCompleto", `${nombre} ${paterno} ${materno}`);

      // ✅ Crear solicitud
    //const nuevaSolicitud = await crearSolicitud(nuevoCliente.id_cliente);
    //localStorage.setItem("idSolicitud", nuevaSolicitud.id_solicitud);

      alert("Registro completado ✅");
      navigate("/");

    } catch (error) {
      if (error.response) {
        console.error("💥 ERROR AL CREAR CLIENTE - RESPONSE:", error.response);
        alert(`Ocurrió un error ❌: ${error.response.data?.mensaje || error.response.statusText}`);
      } else {
        console.error("💥 ERROR AL CREAR CLIENTE:", error);
        alert("Ocurrió un error ❌");
      }
    }
  };

  // ✅ estilos intactos
  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginTop: '5px',
    borderRadius: '10px',
    border: '1px solid #c7d3e8',
    backgroundColor: '#eef3fc',
    fontSize: '1rem',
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
      }}
    >
      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: '10px',
          padding: '40px',
          maxWidth: '500px',
          width: '100%',
          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            color: '#021a72',
            fontSize: '1.8rem',
            fontWeight: '700',
            marginBottom: '20px',
          }}
        >
          Por favor ingresa tus datos completos
        </h2>

        {/* inputs sin cambios */}
        <div style={{ marginBottom: '20px' }}>
          <label>CURP</label>
          <input
            type="text"
            value={curp}
            onChange={(e) => setCurp(e.target.value)}
            maxLength={18}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label>Nombre</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label>Apellido Paterno</label>
          <input
            type="text"
            value={paterno}
            onChange={(e) => setPaterno(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label>Apellido Materno</label>
          <input
            type="text"
            value={materno}
            onChange={(e) => setMaterno(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label>Correo</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: '30px' }}>
          <label>Teléfono</label>
          <input
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            style={inputStyle}
          />
        </div>

        <button
          onClick={handleContinuar}
          style={{
            width: '100%',
            backgroundColor: isFormValid ? '#021a72' : '#8ea0c9',
            color: '#fff',
            border: 'none',
            borderRadius: '25px',
            padding: '12px 0',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: isFormValid ? 'pointer' : 'not-allowed',
            transition: '0.2s'
          }}
        >
          Continuar
        </button>
      </div>
    </div>
  );
};

export default Registro;





