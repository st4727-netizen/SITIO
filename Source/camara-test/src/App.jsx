import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AforeForm from './components/AforeForm'; //pantalla 1
import Popupubicacion from './components/Popupubicacion'; //pantalla 2 (pop up)
import InicioTramite from './components/InicioTramite'; //pantalla 3 (inicio del trámite)
import TerminosYCondiciones from './components/TerminosYCondiciones'; //pantalla 4 (términos y condiciones para que el usuario los lea y acepte)
import ModalAvisoTerminos from './components/ModalAvisoTerminos'; //pantalla con pop up para términos y condiciones 
import AvisoPrivacidad from './components/AvisoPrivacidad'; //pantalla para el aviso de privacidad
import ModalAvisoPrivacidad from './components/ModalAvisoPrivacidad'; //pantalla con pop up para aviso de privacidad
import CurpInvalida from './components/CurpInvalida'; //pantalla con pop up para indicar si la curp ingresada por el usuario es inválida
import ConfirmacionDatos from './components/ConfirmacionDatos'; //pantalla de confirmación de datos
import ConfirmacionCorreccion from './components/ConfirmacionCorreccion'; //pantalla para que el usuario confirme si su info corregida ahora si es correcta
import RecomendacionesVideo from './components/RecomendacionesVideo'; //pantalla para que el usuario vea las recomendaciones para grabar el video
import VideoAutenticacion from './components/VideoAutenticacion'; //pantalla para que el usuario se prepare para grabar el video de consentimiento
import GrabarVideo from "./components/GrabarVideo";
import PrevisualizarVideo from "./components/PrevisualizarVideo";
import TramiteRealizado from "./components/TramiteRealizado";
import Registro from './components/Registro'; //pantalla para registrarse
import CorreccionEnviada from './components/CorreccionEnviada';
import CorreccionDatos from './components/CorreccionDatos';

// ⬇️ NUEVOS IMPORTS (no afectan nada)
import ExitGuard from './ExitGuard';
import ExitBeacon from './ExitBeacon'; 
import { rechazarSolicitud } from './api/solicitudes';

const App = () => {
  return (
   <>
      {/* ⬇️ MONITOREA TODA LA LANDING */}
      <ExitGuard
        onReject={() =>
          rechazarSolicitud(Number(localStorage.getItem("idSolicitud")))
        }
      />

      {/* ⬇️ Detecta cuando el usuario cierra la pestaña o deja la página */}
    <ExitBeacon idSolicitud={Number(localStorage.getItem("idSolicitud"))} />

    <Router>
      <Routes>
        <Route path="/" element={<AforeForm />} /> 
        <Route path="/ubicacion" element={<Popupubicacion />} />
        <Route path="/tramite" element={<InicioTramite />} />
        <Route path="/terminos" element={<TerminosYCondiciones />} />
        <Route path="/aviso-terminos" element={<ModalAvisoTerminos />} />
        <Route path="/privacidad" element={<AvisoPrivacidad />} />
        <Route path="/aviso-privacidad" element={<ModalAvisoPrivacidad />} />
        <Route path="/curp-invalida" element={<CurpInvalida />} />
        <Route path="/confirmacion" element={<ConfirmacionDatos />} />
        <Route path="/confirmacion-correccion" element={<ConfirmacionCorreccion />} />
        <Route path="/recomendaciones-video" element={<RecomendacionesVideo />} />
        <Route path="/video-autenticacion" element={<VideoAutenticacion />} />
        <Route path="/grabar-video" element={<GrabarVideo />} />
        <Route path="/previsualizar" element={<PrevisualizarVideo />} />
        <Route path="/final" element={<TramiteRealizado />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/correccion-enviada" element={<CorreccionEnviada />} />
        <Route path="/correccion" element={<CorreccionDatos />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;

