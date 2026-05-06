import { Link } from 'react-router-dom';

export default function SuperheroCard({ heroe }) {
  const bioTruncada = heroe.biografia.length > 80 
    ? heroe.biografia.substring(0, 80) + '...' 
    : heroe.biografia;

  return (
    <div style={{
      background: '#1e1e1e', 
      borderRadius: '10px',
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
      textAlign: 'center',
      transition: 'transform 0.2s',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <img 
        src={heroe.imagenes[0]} 
        alt={heroe.nombre} 
        style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
      />
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ margin: '0 0 5px 0', color: '#fff', textTransform: 'uppercase', letterSpacing: '1px' }}>
          {heroe.nombre}
        </h3>
        {heroe.nombreReal && (
          <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '10px', fontStyle: 'italic' }}>
            {heroe.nombreReal}
          </p>
        )}
        <p style={{ color: '#ccc', fontSize: '0.85rem', marginBottom: '15px' }}>
          {bioTruncada}
        </p>
        
        <Link to={`/detalle/${heroe._id}`} style={{
          display: 'inline-block',
          background: heroe.casa === 'Marvel' ? '#e23636' : '#0476f2', 
          color: 'white',
          padding: '8px 16px',
          textDecoration: 'none',
          borderRadius: '5px',
          fontSize: '0.9rem',
          fontWeight: 'bold'
        }}>
          Ver Detalle
        </Link>
      </div>
    </div>
  );
}