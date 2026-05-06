import { useState, useEffect } from 'react';
import axios from 'axios';
import SuperheroCard from '../components/SuperheroCard';

export default function Home() {
  const [superheroes, setSuperheroes] = useState([]);
  const [loading, setLoading] = useState(true);

  // URL para el fondo épico genérico
  const fondoInicio = "url('https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=2070&auto=format&fit=crop')";

  useEffect(() => {
    // Vamos a buscar los datos al backend
    axios.get('http://localhost:3000/api/superheroes')
      .then(res => {
        // Ordenamos alfabéticamente por nombre
        const ordenados = res.data.sort((a, b) => a.nombre.localeCompare(b.nombre));
        setSuperheroes(ordenados);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error trayendo datos:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{
      backgroundImage: `linear-gradient(to bottom, rgba(18, 18, 18, 0.8), #121212), ${fondoInicio}`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: '100vh',
      paddingTop: '20px'
    }}>
      <h1 style={{ textAlign: 'center', margin: '20px 0', fontSize: '2.5rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
        Universo de Superhéroes
      </h1>

      {loading ? (
        <h2 style={{ textAlign: 'center', color: '#aaa' }}>Cargando datos clasificados...</h2>
      ) : (
        <div className="grid-container">
          {superheroes.map(heroe => (
            <SuperheroCard key={heroe._id} heroe={heroe} />
          ))}
        </div>
      )}
    </div>
  );
}