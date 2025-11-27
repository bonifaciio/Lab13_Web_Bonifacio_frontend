import React, { useState } from 'react';
import { categoriaService } from '../services/apiService';
import { validacionesCategoria } from '../services/validacionesService';
import '../styles/FormularioCategoria.css';

export default function FormularioCategoria({ onCategoriaCreada }) {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
  });

  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);
  const [exito, setExito] = useState(false);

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
    const erroresValidacion = validacionesCategoria.validarCategoriaCompleta(formData);
    if (erroresValidacion) {
      setErrores(erroresValidacion);
      return;
    }

    setCargando(true);
    try {
      const nuevaCategoria = await categoriaService.crearCategoria(formData);
      setExito(true);
      setErrores({});
      setFormData({
        nombre: '',
        descripcion: '',
      });
      
      // Notificar al componente padre
      if (onCategoriaCreada) {
        onCategoriaCreada(nuevaCategoria);
      }

      // Limpiar mensaje de éxito después de 3 segundos
      setTimeout(() => setExito(false), 3000);
    } catch (err) {
      setErrores({ general: 'Error al crear la categoría. Intente de nuevo.' });
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="formulario-contenedor">
      <h2>Registrar Nueva Categoría</h2>
      
      {exito && <div className="exito-mensaje">¡Categoría creada exitosamente!</div>}
      {errores.general && <div className="error-mensaje">{errores.general}</div>}

      <form onSubmit={handleSubmit} className="formulario">
        <div className="grupo-campo">
          <label htmlFor="nombre">Nombre de la Categoría *</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ingrese el nombre de la categoría"
            className={errores.nombre ? 'input-error' : ''}
            maxLength="100"
          />
          {errores.nombre && <span className="error-texto">{errores.nombre}</span>}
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
          {cargando ? 'Guardando...' : 'Guardar Categoría'}
        </button>
      </form>
    </div>
  );
}
