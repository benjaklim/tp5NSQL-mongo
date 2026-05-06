import { useState, useEffect } from 'react';
import axios from 'axios';
import SuperheroCard from '../components/SuperheroCard';

export default function DC() {
  const [superheroes, setSuperheroes] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(true);

  // Fondo temático DC (Azul oscuro/cómics)
  const fondoDC = "url('https://imgs.search.brave.com/2xWD61DeS934i_MiME7Q-Hjyvb7QQvFJIviPyvrhmPU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvNDQ3/MzA0Ni5qcGc')";

  useEffect(() => {
    // Le pasamos "?casa=DC" a la API
    axios.get('http://localhost:3000/api/superheroes?casa=DC')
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

  const filtrados = superheroes.filter(heroe => 
    heroe.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{
      backgroundImage: `linear-gradient(to bottom, rgba(18, 18, 18, 0.95), rgba(4, 118, 242, 0.2)), ${fondoDC}`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: '100vh',
      paddingTop: '20px'
    }}>
      <h1 style={{ textAlign: 'center', margin: '20px 0', color: '#0476f2', textTransform: 'uppercase', letterSpacing: '2px' }}>
        Universo DC
      </h1>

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
            border: '1px solid #0476f2', /* Borde azul DC */
            background: 'rgba(30, 30, 30, 0.8)',
            color: 'white',
            fontSize: '1rem',
            outline: 'none',
            backdropFilter: 'blur(5px)'
          }}
        />
      </div>

      {loading ? (
        <h2 style={{ textAlign: 'center', color: '#aaa' }}>Accediendo a la Baticomputadora...</h2>
      ) : (
        <div className="grid-container">
          {filtrados.map(heroe => (
            <SuperheroCard key={heroe._id} heroe={heroe} />
          ))}
          {filtrados.length === 0 && (
            <h3 style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#aaa' }}>No se encontraron coincidencias.</h3>
          )}
        </div>
      )}
    </div>
  );
}