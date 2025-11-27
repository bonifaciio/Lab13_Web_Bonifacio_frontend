import React, { useState, useEffect } from 'react';
import { productoService, categoriaService } from '../services/apiService';
import { validacionesProducto } from '../services/validacionesService';
import '../styles/FormularioProducto.css';

export default function FormularioProducto({ onProductoCreado }) {
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    stock: '',
    categoriaId: '',
    descripcion: '',
  });

  const [errores, setErrores] = useState({});
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [cargandoCategorias, setCargandoCategorias] = useState(true);
  const [exito, setExito] = useState(false);

  // Cargar categorías al montar el componente
  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    try {
      setCargandoCategorias(true);
      const datos = await categoriaService.getAllCategorias();
      setCategorias(datos);
    } catch (err) {
      console.error('Error cargando categorías:', err);
      setErrores(prev => ({
        ...prev,
        general: 'No se pudieron cargar las categorías'
      }));
    } finally {
      setCargandoCategorias(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errores[name]) {
      setErrores(prev => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setExito(false);

    // Validar datos
    const erroresValidacion = validacionesProducto.validarProductoCompleto(formData);
    if (erroresValidacion) {
      setErrores(erroresValidacion);
      return;
    }

    setCargando(true);
    try {
      const nuevoProducto = await productoService.crearProducto({
        ...formData,
        precio: parseFloat(formData.precio),
        stock: parseInt(formData.stock),
        categoriaId: parseInt(formData.categoriaId),
      });
      
      setExito(true);
      setErrores({});
      setFormData({
        nombre: '',
        precio: '',
        stock: '',
        categoriaId: '',
        descripcion: '',
      });
      
      // Notificar al componente padre
      if (onProductoCreado) {
        onProductoCreado(nuevoProducto);
      }

      // Limpiar mensaje de éxito después de 3 segundos
      setTimeout(() => setExito(false), 3000);
    } catch (err) {
      setErrores({ general: 'Error al crear el producto. Intente de nuevo.' });
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  if (cargandoCategorias) {
    return <div className="formulario-contenedor"><div className="cargando">Cargando categorías...</div></div>;
  }

  return (
    <div className="formulario-contenedor">
      <h2>Registrar Nuevo Producto</h2>
      
      {exito && <div className="exito-mensaje">¡Producto creado exitosamente!</div>}
      {errores.general && <div className="error-mensaje">{errores.general}</div>}

      <form onSubmit={handleSubmit} className="formulario">
        <div className="grupo-campo">
          <label htmlFor="nombre">Nombre del Producto *</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ingrese el nombre del producto"
            className={errores.nombre ? 'input-error' : ''}
            maxLength="100"
          />
          {errores.nombre && <span className="error-texto">{errores.nombre}</span>}
        </div>

        <div className="fila-campos">
          <div className="grupo-campo">
            <label htmlFor="precio">Precio *</label>
            <input
              type="number"
              id="precio"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={errores.precio ? 'input-error' : ''}
            />
            {errores.precio && <span className="error-texto">{errores.precio}</span>}
          </div>

          <div className="grupo-campo">
            <label htmlFor="stock">Stock *</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="0"
              min="0"
              className={errores.stock ? 'input-error' : ''}
            />
            {errores.stock && <span className="error-texto">{errores.stock}</span>}
          </div>
        </div>

        <div className="grupo-campo">
          <label htmlFor="categoriaId">Categoría *</label>
          <select
            id="categoriaId"
            name="categoriaId"
            value={formData.categoriaId}
            onChange={handleChange}
            className={errores.categoriaId ? 'input-error' : ''}
          >
            <option value="">Seleccione una categoría</option>
            {categorias.map(categoria => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.nombre}
              </option>
            ))}
          </select>
          {errores.categoriaId && <span className="error-texto">{errores.categoriaId}</span>}
        </div>

        <div className="grupo-campo">
          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            placeholder="Ingrese una descripción (opcional)"
            className={errores.descripcion ? 'input-error' : ''}
            rows="4"
            maxLength="500"
          ></textarea>
          <span className="contador-caracteres">
            {formData.descripcion.length}/500
          </span>
          {errores.descripcion && <span className="error-texto">{errores.descripcion}</span>}
        </div>

        <button 
          type="submit" 
          className="btn-enviar"
          disabled={cargando}
        >
          {cargando ? 'Guardando...' : 'Guardar Producto'}
        </button>
      </form>
    </div>
  );
}
