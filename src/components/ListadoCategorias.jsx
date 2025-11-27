import React, { useState, useEffect } from 'react';
import { categoriaService } from '../services/apiService';
import '../styles/ListadoCategorias.css';

export default function ListadoCategorias({ compact = false }) {
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    try {
      setCargando(true);
      setError(null);
      const datos = await categoriaService.getAllCategorias();
      setCategorias(datos);
    } catch (err) {
      setError('Error al cargar las categorías. Por favor, intente de nuevo.');
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  const eliminarCategoria = async (id) => {
    if (window.confirm('¿Está seguro de que desea eliminar esta categoría?')) {
      try {
        await categoriaService.eliminarCategoria(id);
        setCategorias(categorias.filter(cat => cat.id !== id));
      } catch (err) {
        alert('Error al eliminar la categoría');
        console.error(err);
      }
    }
  };

  if (cargando) {
    return <div className="cargando-mini">Cargando...</div>;
  }

  if (error) {
    return <div className="error-mini">{error}</div>;
  }

  const datosAMostrar = compact ? categorias.slice(0, 5) : categorias;

  return (
    <div className={`listado-categorias ${compact ? 'compact' : ''}`}>
      {!compact && <h2>Listado de Categorías</h2>}
      
      {categorias.length === 0 ? (
        <div className="sin-datos">No hay categorías registradas</div>
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                {!compact && <th>Descripción</th>}
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {datosAMostrar.map(categoria => (
                <tr key={categoria.id}>
                  <td>{categoria.id}</td>
                  <td>{categoria.nombre}</td>
                  {!compact && <td>{categoria.descripcion || '-'}</td>}
                  <td>
                    <button 
                      className="btn-eliminar"
                      onClick={() => eliminarCategoria(categoria.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {!compact && (
        <button className="btn-recargar" onClick={cargarCategorias}>
          Recargar
        </button>
      )}
    </div>
  );
}
