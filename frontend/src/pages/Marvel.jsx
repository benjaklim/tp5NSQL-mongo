import { useState, useEffect } from 'react';
import axios from 'axios';
import SuperheroCard from '../components/SuperheroCard';

export default function Marvel() {
  const [superheroes, setSuperheroes] = useState([]);
  const [busqueda, setBusqueda] = useState(''); // Estado para el buscador
  const [loading, setLoading] = useState(true);

  // Fondo temático Marvel (Rojo oscuro/cómics)
  const fondoMarvel = "url('https://imgs.search.brave.com/htUTJlSZtebKFwu8ghTg0_qWUSZu511QmaZpTr-ceA8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDI0MzYz/NjkuanBn')";

  useEffect(() => {
    // Le pasamos "?casa=Marvel" a la API para traer solo los de esta casa
    axios.get('http://localhost:3000/api/superheroes?casa=Marvel')
      .then(res => {
        const ordenados = res.data.sort((a, b) => a.nombre.localeCompare(b.nombre));
        setSuperheroes(ordenados);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error trayendo datos:", error);
        setLoading(false);
      });
  }, []);

  // FILTRO DEL LADO DEL CLIENTE (Punto 12 del TP)
  // Compara el nombre del héroe con lo que el usuario escribe en el input
  const filtrados = superheroes.filter(heroe => 
    heroe.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{
      // Combinamos un gradiente oscuro/rojizo con la imagen de fondo
      backgroundImage: `linear-gradient(to bottom, rgba(18, 18, 18, 0.95), rgba(150, 0, 0, 0.3)), ${fondoMarvel}`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: '100vh',
      paddingTop: '20px'
    }}>
      <h1 style={{ textAlign: 'center', margin: '20px 0', color: '#e23636', textTransform: 'uppercase', letterSpacing: '2px' }}>
        Universo Marvel
      </h1>

      {/* EL BUSCADOR MINIMALISTA */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <input 
          type="text" 
          placeholder="Buscar personaje..." 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{
            padding: '12px 20px',
            width: '100%',
            maxWidth: '400px',
            borderRadius: '25px',
            border: '1px solid #e23636', /* Borde rojo Marvel */
            background: 'rgba(30, 30, 30, 0.8)',
            color: 'white',
            fontSize: '1rem',
            outline: 'none',
            backdropFilter: 'blur(5px)'
          }}
        />
      </div>

      {loading ? (
        <h2 style={{ textAlign: 'center', color: '#aaa' }}>Cargando archivos de S.H.I.E.L.D...</h2>
      ) : (
        <div className="grid-container">
          {/* Mapeamos el array 'filtrados' en lugar de 'superheroes' */}
          {filtrados.map(heroe => (
            <SuperheroCard key={heroe._id} heroe={heroe} />
          ))}
          {/* Mensaje por si buscan algo que no existe */}
          {filtrados.length === 0 && (
            <h3 style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#aaa' }}>No se encontraron coincidencias.</h3>
          )}
        </div>
      )}
    </div>
  );
}