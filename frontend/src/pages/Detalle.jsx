import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function Detalle() {
  const { id } = useParams();
  const [heroe, setHeroe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgIndex, setImgIndex] = useState(0);

  const logos = {
    Marvel: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Marvel_Logo.svg/500px-Marvel_Logo.svg.png',
    DC: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/DC_Comics_logo.svg/500px-DC_Comics_logo.svg.png'
  };

  useEffect(() => {
    // Vamos a buscar el detalle
    axios.get(`http://localhost:3000/api/superheroes/${id}`)
      .then(res => {
        setHeroe(res.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error trayendo el detalle:", error);
        setLoading(false);
      });
  }, [id]);

  const siguienteImagen = () => {
    if (heroe?.imagenes) {
      setImgIndex((prev) => (prev + 1) % heroe.imagenes.length);
    }
  };
  
  const anteriorImagen = () => {
    if (heroe?.imagenes) {
      setImgIndex((prev) => (prev === 0 ? heroe.imagenes.length - 1 : prev - 1));
    }
  };

  // Validaciones de carga y error con colores claros
  if (loading) return <h2 style={{ color: '#fff', textAlign: 'center', marginTop: '50px' }}>Cargando expediente...</h2>;
  if (!heroe) return <h2 style={{ color: '#e23636', textAlign: 'center', marginTop: '50px' }}>Error: Personaje no encontrado (¿Está encendido el servidor Node?)</h2>;

  // Imagen por defecto en caso de que los links estén caídos
  const imagenActual = heroe?.imagenes?.[imgIndex] || 'https://placehold.co/400x600/1e1e1e/FFF?text=Imagen+No+Disponible';

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '20px', display: 'flex', flexWrap: 'wrap', gap: '40px', background: 'rgba(30, 30, 30, 0.8)', borderRadius: '15px', backdropFilter: 'blur(10px)' }}>
      
      <div style={{ flex: '1', minWidth: '300px', textAlign: 'center' }}>
        <img 
          src={imagenActual} 
          alt={heroe.nombre} 
          style={{ width: '100%', height: '500px', objectFit: 'cover', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.5)' }} 
        />
        
        {heroe?.imagenes?.length > 1 && (
          <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button onClick={anteriorImagen} style={btnEstilo}>◀ Anterior</button>
            <span style={{ color: '#aaa', fontSize: '0.9rem' }}>
              {imgIndex + 1} / {heroe.imagenes.length}
            </span>
            <button onClick={siguienteImagen} style={btnEstilo}>Siguiente ▶</button>
          </div>
        )}
      </div>

      <div style={{ flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '3rem', margin: '0 0 10px 0', textTransform: 'uppercase', color: heroe.casa === 'Marvel' ? '#e23636' : '#0476f2' }}>
              {heroe.nombre}
            </h1>
            {heroe.nombreReal && <h3 style={{ color: '#aaa', fontStyle: 'italic', margin: '0 0 20px 0' }}>Identidad secreta: {heroe.nombreReal}</h3>}
          </div>
          
          {heroe.casa && logos[heroe.casa] && (
            <img src={logos[heroe.casa]} alt={heroe.casa} style={{ height: '50px', objectFit: 'contain' }} />
          )}
        </div>

        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '20px', color: '#ddd' }}>
          {heroe.biografia}
        </p>

        <div style={{ marginBottom: '15px' }}>
          <strong style={{ color: '#fff' }}>Año de aparición: </strong> 
          <span style={{ color: '#aaa' }}>{heroe.anioAparicion}</span>
        </div>

        {heroe?.equipamiento?.length > 0 && (
          <div style={{ marginBottom: '30px' }}>
            <strong style={{ color: '#fff', display: 'block', marginBottom: '10px' }}>Equipamiento / Poderes:</strong>
            <ul style={{ paddingLeft: '20px', color: '#aaa' }}>
              {heroe.equipamiento.map((item, index) => (
                <li key={index} style={{ marginBottom: '5px' }}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
          <Link to="/" style={{ color: '#aaa', textDecoration: 'none', borderBottom: '1px solid #aaa', paddingBottom: '2px' }}>
            ← Volver al catálogo
          </Link>
        </div>
      </div>
    </div>
  );
}

const btnEstilo = {
  background: '#444',
  color: 'white',
  border: 'none',
  padding: '8px 15px',
  borderRadius: '5px',
  cursor: 'pointer',
  fontWeight: 'bold',
  transition: 'background 0.2s'
};