// Validaciones para Categorías
export const validacionesCategoria = {
  validarNombre: (nombre) => {
    if (!nombre || nombre.trim() === '') {
      return 'El nombre de la categoría es requerido';
    }
    if (nombre.length < 3) {
      return 'El nombre debe tener al menos 3 caracteres';
    }
    if (nombre.length > 100) {
      return 'El nombre no puede exceder 100 caracteres';
    }
    return null;
  },

  validarDescripcion: (descripcion) => {
    if (descripcion && descripcion.length > 500) {
      return 'La descripción no puede exceder 500 caracteres';
    }
    return null;
  },

  validarCategoriaCompleta: (categoria) => {
    const errores = {};
    
    const errorNombre = validacionesCategoria.validarNombre(categoria.nombre);
    if (errorNombre) errores.nombre = errorNombre;

    const errorDescripcion = validacionesCategoria.validarDescripcion(categoria.descripcion);
    if (errorDescripcion) errores.descripcion = errorDescripcion;

    return Object.keys(errores).length > 0 ? errores : null;
  },
};

// Validaciones para Productos
export const validacionesProducto = {
  validarNombre: (nombre) => {
    if (!nombre || nombre.trim() === '') {
      return 'El nombre del producto es requerido';
    }
    if (nombre.length < 3) {
      return 'El nombre debe tener al menos 3 caracteres';
    }
    if (nombre.length > 100) {
      return 'El nombre no puede exceder 100 caracteres';
    }
    return null;
  },

  validarPrecio: (precio) => {
    if (precio === null || precio === undefined || precio === '') {
      return 'El precio es requerido';
    }
    const precioNum = parseFloat(precio);
    if (isNaN(precioNum)) {
      return 'El precio debe ser un número válido';
    }
    if (precioNum <= 0) {
      return 'El precio debe ser mayor a 0';
    }
    if (precioNum > 999999.99) {
      return 'El precio no puede exceder 999999.99';
    }
    return null;
  },

  validarStock: (stock) => {
    if (stock === null || stock === undefined || stock === '') {
      return 'El stock es requerido';
    }
    const stockNum = parseInt(stock, 10);
    if (isNaN(stockNum)) {
      return 'El stock debe ser un número entero válido';
    }
    if (stockNum < 0) {
      return 'El stock no puede ser negativo';
    }
    if (stockNum > 999999) {
      return 'El stock no puede exceder 999999';
    }
    return null;
  },

  validarCategoria: (categoria) => {
    if (!categoria || categoria === '') {
      return 'La categoría es requerida';
    }
    return null;
  },

  validarDescripcion: (descripcion) => {
    if (descripcion && descripcion.length > 500) {
      return 'La descripción no puede exceder 500 caracteres';
    }
    return null;
  },

  validarProductoCompleto: (producto) => {
    const errores = {};

    const errorNombre = validacionesProducto.validarNombre(producto.nombre);
    if (errorNombre) errores.nombre = errorNombre;

    const errorPrecio = validacionesProducto.validarPrecio(producto.precio);
    if (errorPrecio) errores.precio = errorPrecio;

    const errorStock = validacionesProducto.validarStock(producto.stock);
    if (errorStock) errores.stock = errorStock;

    const errorCategoria = validacionesProducto.validarCategoria(producto.categoriaId);
    if (errorCategoria) errores.categoriaId = errorCategoria;

    const errorDescripcion = validacionesProducto.validarDescripcion(producto.descripcion);
    if (errorDescripcion) errores.descripcion = errorDescripcion;

    return Object.keys(errores).length > 0 ? errores : null;
  },
};
