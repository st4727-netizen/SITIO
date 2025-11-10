import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TerminosYCondiciones.css';

const TerminosYCondiciones = () => {
  const navigate = useNavigate();

  const handleAceptar = () => {
    localStorage.setItem('terminosAceptados', 'true');
    navigate('/tramite');
  };

  const handleNoAceptar = () => {
    localStorage.removeItem('terminosAceptados');
    navigate('/aviso-terminos');
  };

  return (
    <div className="terminos-container">
      <div className="terminos-card">
        <h1 className="titulo">Términos y condiciones</h1>

        <p>
          Bienvenido a nuestra plataforma de solicitud de afore. Antes de utilizar nuestros servicios,
          por favor lee cuidadosamente los siguientes términos y condiciones. Al hacer clic en “Aceptar”
          aceptas estar legalmente vinculado a ellos.
        </p>

        <p><strong>1. Objeto del Servicio</strong><br />
        Esta plataforma permite a los usuarios realizar solicitudes para tramitar su afore y validar su
        información personal con el fin de iniciar un proceso formal de registro.</p>

        <p><strong>2. Uso Autorizado</strong><br />
        El usuario se compromete a:<br />
        • Proporcionar información verídica y actualizada.<br />
        • No utilizar la plataforma con fines fraudulentos o ilegales.<br />
        • No manipular, alterar o interferir con el funcionamiento del sistema.</p>

        <p><strong>3. Protección de Datos</strong><br />
        • La información personal ingresada será utilizada únicamente para fines de validación y registro.<br />
        • Sus datos no se compartirán con terceros sin su consentimiento previo, salvo requerimientos legales.</p>

        <p><strong>4. Validación de Identidad</strong><br />
        • Como parte del proceso de autenticación, el usuario realizará una validación adicional mediante video.<br />
        • El video proporcionado se usará exclusivamente para confirmar la identidad del usuario.</p>

        <div className="botones">
          <button className="btn-aceptar" onClick={handleAceptar}>Aceptar</button>
          <button className="btn-noaceptar" onClick={handleNoAceptar}>No aceptar</button>
        </div>
      </div>
    </div>
  );
};

export default TerminosYCondiciones;


