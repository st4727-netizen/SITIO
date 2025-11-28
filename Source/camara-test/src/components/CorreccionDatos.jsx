import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { crearCorreccion } from "../api/correcciones";
import { actualizarCliente } from '../api/clientes';

const CorreccionDatos = () => {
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

  // ✅ Cargar datos existentes del cliente
  useEffect(() => {
    const cliente = JSON.parse(localStorage.getItem("clienteOriginal") || "{}");
    setCurp(cliente.curp || "");
    setNombre(cliente.nombre || "");
    setPaterno(cliente.apellidoPaterno || "");
    setMaterno(cliente.apellidoMaterno || "");
    setCorreo(cliente.correo || "");
    setTelefono(cliente.telefono || "");
  }, []);

  const handleContinuar = async () => {
    try {
      const idCliente = localStorage.getItem("idCliente");
      const idSolicitud = localStorage.getItem("idSolicitud");
      const clienteOriginal = JSON.parse(localStorage.getItem("clienteOriginal") || "{}");

      const datosCliente = {
        curp: curp.toUpperCase(),
        nombre,
        apellidoPaterno: paterno,
        apellidoMaterno: materno,
        correo,
        telefono,
        estado: true
      };

      console.log("🟡 Actualizando cliente...");
      await actualizarCliente(idCliente, datosCliente);

      let campoModificado = null;
      let valorAnterior = null;
      let valorNuevo = null;

      if (datosCliente.curp !== clienteOriginal.curp) {
        campoModificado = "curp";
        valorAnterior = clienteOriginal.curp;
        valorNuevo = datosCliente.curp;
      } else if (datosCliente.nombre !== clienteOriginal.nombre) {
        campoModificado = "nombre";
        valorAnterior = clienteOriginal.nombre;
        valorNuevo = datosCliente.nombre;
      } else if (datosCliente.apellidoPaterno !== clienteOriginal.apellidoPaterno) {
        campoModificado = "apellidoPaterno";
        valorAnterior = clienteOriginal.apellidoPaterno;
        valorNuevo = datosCliente.apellidoPaterno;
      } else if (datosCliente.apellidoMaterno !== clienteOriginal.apellidoMaterno) {
        campoModificado = "apellidoMaterno";
        valorAnterior = clienteOriginal.apellidoMaterno;
        valorNuevo = datosCliente.apellidoMaterno;
      } else if (datosCliente.correo !== clienteOriginal.correo) {
        campoModificado = "correo";
        valorAnterior = clienteOriginal.correo;
        valorNuevo = datosCliente.correo;
      } else if (datosCliente.telefono !== clienteOriginal.telefono) {
        campoModificado = "telefono";
        valorAnterior = clienteOriginal.telefono;
        valorNuevo = datosCliente.telefono;
      }

      if (campoModificado) {
        const correccion = {
          id_solicitud: Number(idSolicitud),
          campo_modificado: campoModificado,
          valor_anterior: valorAnterior,
          valor_nuevo: valorNuevo
        };

        console.log("📤 Enviando corrección:", correccion);
        await crearCorreccion(correccion);

        localStorage.setItem("clienteOriginal", JSON.stringify(datosCliente));
      }

      alert("Datos actualizados ✅");
      navigate("/correccion-enviada");

    } catch (error) {
      console.error(error);
      alert("Ocurrió un error ❌");
    }
  };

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
          Corrige tus datos
        </h2>

        {/* Inputs */}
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

        {/* ✅ Botón deshabilitado hasta que el formulario esté completo */}
        <button
          onClick={handleContinuar}
          disabled={!isFormValid}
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

export default CorreccionDatos;


