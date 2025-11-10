import React from 'react';
import { useNavigate } from 'react-router-dom';

const RecomendacionesVideo = () => {
  const navigate = useNavigate();

  const tarjetas = [
    {
      src: 'https://cdn-icons-png.flaticon.com/512/2706/2706914.png',
      text: 'Ponte en un ángulo frontal',
    },
    {
      src: 'https://cdn-icons-png.flaticon.com/512/631/631806.png',
      text: 'No uses gorra',
    },
    {
      src: 'https://cdn-icons-png.flaticon.com/512/11338/11338577.png',
      text: 'No uses lentes',
    },
    {
      src: 'https://cdn-icons-png.flaticon.com/512/3059/3059416.png',
      text: 'Busca un lugar en el que estés solo y sin ruido',
    },
    {
      src: 'https://cdn-icons-png.flaticon.com/512/1247/1247944.png',
      text: 'Habla fuerte y claro',
    },
  ];

  return (
    <div
      style={{
        backgroundColor: '#021a72',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px 20px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          maxWidth: '1000px',
          width: '100%',
          padding: '50px 30px',
          boxSizing: 'border-box',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <h1
          style={{
            color: '#021a72',
            fontWeight: 800,
            fontSize: '2.2rem',
            marginBottom: '20px',
            lineHeight: 1.3,
          }}
        >
          Recomendaciones para captura del video
        </h1>

        <p
          style={{
            color: '#333',
            fontSize: '1.1rem',
            maxWidth: '850px',
            margin: '0 auto 25px auto',
            lineHeight: 1.5,
          }}
        >
          Para finalizar, necesitas grabar un video de autenticación en el que des tu
          consentimiento de que aceptas tramitar tu afore con nosotros.
        </p>

        <h5
          style={{
            color: '#021a72',
            fontSize: '1.25rem',
            fontWeight: 700,
            marginBottom: '35px',
          }}
        >
          Para el video, sigue las siguientes indicaciones:
        </h5>

        {/* Contenedor de tarjetas responsivo */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '20px',
            width: '100%',
            marginBottom: '40px',
          }}
        >
          {tarjetas.map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#f3f3f3',
                borderRadius: '12px',
                width: '180px',
                minHeight: '170px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '15px',
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  height: '60px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <img
                  src={item.src}
                  alt={item.text}
                  style={{ width: '50px', height: '50px', objectFit: 'contain' }}
                />
              </div>
              <p
                style={{
                  fontSize: '0.95rem',
                  lineHeight: '1.3rem',
                  fontWeight: 500,
                  color: '#222',
                  margin: 0,
                  textAlign: 'center',
                }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('/video-autenticacion')}
          style={{
            backgroundColor: '#021a72',
            color: 'white',
            fontSize: '1rem',
            borderRadius: '50px',
            padding: '12px 50px',
            border: 'none',
            cursor: 'pointer',
            transition: 'background 0.25s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#001060')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#021a72')}
        >
          Continuar
        </button>
      </div>

      {/* Estilos responsivos */}
      <style>
        {`
          /* Tarjetas y contenedor adaptables */
          @media (max-width: 900px) {
            div[style*="flex-wrap: wrap"] > div {
              width: 45%;
            }
          }
          @media (max-width: 600px) {
            div[style*="flex-wrap: wrap"] > div {
              width: 100%;
            }
            div[style*="padding: 50px 30px"] {
              padding: 30px 20px;
            }
            h1 {
              font-size: 1.8rem !important;
            }
            h5 {
              font-size: 1.1rem !important;
            }
            p {
              font-size: 1rem !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default RecomendacionesVideo;








