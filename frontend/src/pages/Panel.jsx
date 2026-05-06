import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import HeroeForm from '../components/HeroeForm';

export default function Panel() {
  const [superheroes, setSuperheroes] = useState([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [heroeAEditar, setHeroeAEditar] = useState(null);

  const cargarSuperheroes = () => {
    axios.get('http://localhost:3000/api/superheroes')
      .then(res => setSuperheroes(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => { cargarSuperheroes(); }, []);

  const abrirFormNuevo = () => {
    setHeroeAEditar(null);
    setMostrarForm(true);
  };

  const abrirFormEditar = (heroe) => {
    setHeroeAEditar(heroe);
    setMostrarForm(true);
  };

  const cerrarForm = () => {
    setMostrarForm(false);
    cargarSuperheroes();
  };

  const eliminarHeroe = async (id, nombre) => {
    if (!window.confirm(`¿Eliminar a ${nombre}?`)) return;
    try {
      await axios.delete(`http://localhost:3000/api/superheroes/${id}`);
      toast.success("Eliminado correctamente");
      cargarSuperheroes();
    } catch (e) { toast.error("Error al eliminar"); }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto', color: 'white' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
        <h1>Panel de Control</h1>
        {!mostrarForm && <button onClick={abrirFormNuevo} style={btnCrear}>+ Nuevo Personaje</button>}
      </div>

      {mostrarForm && (
        <HeroeForm heroeEditando={heroeAEditar} alTerminar={cerrarForm} />
      )}

      <div style={{ background: '#1e1e1e', borderRadius: '10px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#333', textAlign: 'left' }}>
              <th style={{ padding: '15px' }}>Héroe</th>
              <th style={{ padding: '15px' }}>Casa</th>
              <th style={{ padding: '15px' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {superheroes.map(heroe => (
              <tr key={heroe._id} style={{ borderBottom: '1px solid #333' }}>
                <td style={{ padding: '15px' }}>{heroe.nombre}</td>
                <td style={{ padding: '15px' }}>{heroe.casa}</td>
                <td style={{ padding: '15px' }}>
                  <button onClick={() => abrirFormEditar(heroe)} style={btnEditar}>Editar</button>
                  <button onClick={() => eliminarHeroe(heroe._id, heroe.nombre)} style={btnBorrar}>Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const btnCrear = { background: '#28a745', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };
const btnEditar = { background: '#ffc107', color: 'black', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', marginRight: '10px' };
const btnBorrar = { background: '#dc3545', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' };