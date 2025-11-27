import React, { useState, useEffect, useMemo } from 'react';
import { productoService, categoriaService } from '../services/apiService';
import '../styles/ListadoProductos.css';

export default function ListadoProductos({ compact = false }) {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todas');
  const [precioMin, setPrecioMin] = useState('');
  const [precioMax, setPrecioMax] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setCargando(true);
      setError(null);
      const [datosProductos, datosCategorias] = await Promise.all([
        productoService.getAllProductos(),
        categoriaService.getAllCategorias()
      ]);
      setProductos(datosProductos);
      setCategorias(datosCategorias);
    } catch (err) {
      setError('Error al cargar los datos. Por favor, intente de nuevo.');
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  const cargarProductos = async () => {
    try {
      setCargando(true);
      setError(null);
      const datos = await productoService.getAllProductos();
      setProductos(datos);
    } catch (err) {
      setError('Error al cargar los productos. Por favor, intente de nuevo.');
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  // Filtrar productos por categoría y precio
  const productosFiltrados = useMemo(() => {
    return productos.filter(p => {
      // Filtro por categoría
      if (categoriaSeleccionada !== 'todas') {
        const catId = p.categoria?.id || p.categoriaId;
        if (catId !== parseInt(categoriaSeleccionada)) return false;
      }
      
      // Filtro por precio mínimo
      if (precioMin !== '' && p.precio < parseFloat(precioMin)) return false;
      
      // Filtro por precio máximo
      if (precioMax !== '' && p.precio > parseFloat(precioMax)) return false;
      
      return true;
    });
  }, [productos, categoriaSeleccionada, precioMin, precioMax]);

  // Limpiar filtros
  const limpiarFiltros = () => {
    setCategoriaSeleccionada('todas');
    setPrecioMin('');
    setPrecioMax('');
  };

  const eliminarProducto = async (id) => {
    if (window.confirm('¿Está seguro de que desea eliminar este producto?')) {
      try {
        await productoService.eliminarProducto(id);
        setProductos(productos.filter(prod => prod.id !== id));
      } catch (err) {
        alert('Error al eliminar el producto');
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

  const datosAMostrar = compact ? productosFiltrados.slice(0, 5) : productosFiltrados;

  return (
    <div className={`listado-productos ${compact ? 'compact' : ''}`}>
      {!compact && <h2>Listado de Productos</h2>}
      
      {/* Filtros */}
      {!compact && (
        <div className="filtros-wrapper">
          <div className="filtro-container">
            <div className="filtro-grupo">
              <label htmlFor="filtro-categoria">Categoría:</label>
              <select
                id="filtro-categoria"
                value={categoriaSeleccionada}
                onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                className="filtro-select"
              >
                <option value="todas">Todas las categorías</option>
                {categorias.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="filtro-grupo filtro-precios">
              <label>Rango de precio:</label>
              <div className="precio-inputs">
                <input
                  type="number"
                  placeholder="Mín"
                  value={precioMin}
                  onChange={(e) => setPrecioMin(e.target.value)}
                  className="filtro-input-precio"
                  min="0"
                  step="0.01"
                />
                <span className="precio-separador">-</span>
                <input
                  type="number"
                  placeholder="Máx"
                  value={precioMax}
                  onChange={(e) => setPrecioMax(e.target.value)}
                  className="filtro-input-precio"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>
            
            <button className="btn-limpiar" onClick={limpiarFiltros}>
              Limpiar filtros
            </button>
          </div>
          
          <div className="filtro-resultados">
            <span className="filtro-contador">
              {productosFiltrados.length} producto(s) encontrado(s)
            </span>
          </div>
        </div>
      )}
      
      {productosFiltrados.length === 0 ? (
        <div className="sin-datos">
          {productos.length === 0 
            ? 'No hay productos registrados' 
            : 'No hay productos que coincidan con los filtros aplicados'}
        </div>
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Precio</th>
                {!compact && <th>Stock</th>}
                {!compact && <th>Categoría</th>}
                {!compact && <th>Descripción</th>}
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {datosAMostrar.map(producto => (
                <tr key={producto.id}>
                  <td>{producto.id}</td>
                  <td>{producto.nombre}</td>
                  <td className="precio">${producto.precio?.toFixed(2) || '0.00'}</td>
                  {!compact && <td>{producto.stock || 0}</td>}
                  {!compact && <td>{producto.categoria?.nombre || producto.categoriaId || '-'}</td>}
                  {!compact && <td>{producto.descripcion || '-'}</td>}
                  <td>
                    <button 
                      className="btn-eliminar"
                      onClick={() => eliminarProducto(producto.id)}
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
        <button className="btn-recargar" onClick={cargarProductos}>
          Recargar
        </button>
      )}
    </div>
  );
}
