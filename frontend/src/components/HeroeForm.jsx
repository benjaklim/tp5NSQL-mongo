import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

export default function HeroeForm({ heroeEditando, alTerminar }) {
  const [datos, setDatos] = useState({
    nombre: '',
    nombreReal: '',
    anioAparicion: '',
    casa: 'Marvel',
    biografia: '',
    equipamiento: '',
    imagenes: ''
  });

  useEffect(() => {
    if (heroeEditando) {
      setDatos({
        ...heroeEditando,
        equipamiento: heroeEditando.equipamiento.join(', '),
        imagenes: heroeEditando.imagenes.join(', ')
      });
    }
  }, [heroeEditando]);

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const payload = {
      ...datos,
      equipamiento: datos.equipamiento.split(',').map(item => item.trim()),
      imagenes: datos.imagenes.split(',').map(item => item.trim())
    };

    try {
      if (heroeEditando) {
        await axios.put(`http://localhost:3000/api/superheroes/${heroeEditando._id}`, payload);
        toast.success(`¡${datos.nombre} actualizado correctamente!`);
      } else {
        await axios.post('http://localhost:3000/api/superheroes', payload);
        toast.success(`¡${datos.nombre} creado con éxito!`);
      }
      alTerminar(); 
    } catch (error) {
      toast.error("Error al procesar la solicitud");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formEstilo}>
      <h2 style={{ marginBottom: '20px', color: '#fff', textAlign: 'center' }}>
        {heroeEditando ? 'Editar Héroe' : 'Nuevo Héroe'}
      </h2>
      
      {/* Fila 1: Nombre y Nombre Real */}
      <div style={inputGroup}>
        <input name="nombre" placeholder="Nombre de Héroe (ej: Spider-Man)" value={datos.nombre} onChange={handleChange} required style={inputEstilo} />
        <input name="nombreReal" placeholder="Nombre Real (ej: Peter Parker)" value={datos.nombreReal} onChange={handleChange} style={inputEstilo} />
      </div>

      {/* Fila 2: Año y Casa */}
      <div style={inputGroup}>
        <input name="anioAparicion" type="number" placeholder="Año de Aparición (ej: 1962)" value={datos.anioAparicion} onChange={handleChange} required style={inputEstilo} />
        <select name="casa" value={datos.casa} onChange={handleChange} style={inputEstilo}>
          <option value="Marvel">Marvel</option>
          <option value="DC">DC</option>
        </select>
      </div>

      <textarea 
        name="biografia" 
        placeholder="Breve biografía del personaje..." 
        value={datos.biografia} 
        onChange={handleChange} 
        required 
        style={textareaEstilo} 
      />
      
      <input 
        name="equipamiento" 
        placeholder="Equipamiento / Poderes (separados por comas: Lanzatelarañas, Traje, Rastreador)" 
        value={datos.equipamiento} 
        onChange={handleChange} 
        style={inputEstiloIndividual} 
      />
      
      <input 
        name="imagenes" 
        placeholder="URLs de imágenes (separadas por comas: https://link1.jpg, https://link2.jpg)" 
        value={datos.imagenes} 
        onChange={handleChange} 
        required 
        style={inputEstiloIndividual} 
      />

      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '30px' }}>
        <button type="submit" style={btnGuardar}>
          {heroeEditando ? 'Guardar Cambios' : 'Crear Personaje'}
        </button>
        <button type="button" onClick={alTerminar} style={btnCancelar}>Cancelar</button>
      </div>
    </form>
  );
}


// ESTILOS EN LÍNEA 

const formEstilo = { 
  background: '#1e1e1e',
  padding: '30px', 
  borderRadius: '10px', 
  margin: '0 auto 60px auto', 
  border: '1px solid #333',
  maxWidth: '800px', 
  boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
};

const inputGroup = { 
  display: 'flex', 
  gap: '15px', 
  marginBottom: '15px' 
};

const inputBase = {
  padding: '12px 15px', 
  background: '#2a2a2a', 
  border: '1px solid #444', 
  color: 'white', 
  borderRadius: '5px', 
  fontSize: '1rem',
  outline: 'none',
  transition: 'border-color 0.2s',
};

const inputEstilo = { 
  ...inputBase,
  flex: 1, 
};

const inputEstiloIndividual = {
  ...inputBase,
  width: '100%',
  marginBottom: '15px',
  display: 'block', 
};

const textareaEstilo = {
  ...inputEstiloIndividual, 
  height: '140px',
  resize: 'none', 
  overflow: 'hidden', 
  lineHeight: '1.5',
};

const btnGuardar = { background: '#28a745', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', transition: 'background 0.2s' };
const btnCancelar = { background: '#444', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', transition: 'background 0.2s' };