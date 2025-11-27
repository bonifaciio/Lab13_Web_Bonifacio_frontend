// Datos de prueba para desarrollo
export const categoriasMock = [
  { id: 1, nombre: 'Electrónica', descripcion: 'Dispositivos electrónicos y gadgets' },
  { id: 2, nombre: 'Ropa', descripcion: 'Vestimenta y accesorios de moda' },
  { id: 3, nombre: 'Hogar', descripcion: 'Artículos para el hogar y decoración' },
  { id: 4, nombre: 'Deportes', descripcion: 'Equipamiento y ropa deportiva' },
  { id: 5, nombre: 'Alimentos', descripcion: 'Productos alimenticios y bebidas' },
  { id: 6, nombre: 'Libros', descripcion: 'Libros, revistas y material educativo' },
  { id: 7, nombre: 'Juguetes', descripcion: 'Juguetes y juegos para todas las edades' },
  { id: 8, nombre: 'Salud', descripcion: 'Productos de salud y cuidado personal' },
];

export const productosMock = [
  { id: 1, nombre: 'iPhone 15 Pro', precio: 1199.99, stock: 25, categoriaId: 1, descripcion: 'Smartphone Apple última generación' },
  { id: 2, nombre: 'Samsung Galaxy S24', precio: 999.99, stock: 30, categoriaId: 1, descripcion: 'Smartphone Samsung con IA' },
  { id: 3, nombre: 'MacBook Pro M3', precio: 2499.00, stock: 15, categoriaId: 1, descripcion: 'Laptop profesional Apple' },
  { id: 4, nombre: 'Camiseta Nike Dri-FIT', precio: 45.00, stock: 100, categoriaId: 2, descripcion: 'Camiseta deportiva transpirable' },
  { id: 5, nombre: 'Jeans Levi\'s 501', precio: 89.99, stock: 50, categoriaId: 2, descripcion: 'Jeans clásicos originales' },
  { id: 6, nombre: 'Zapatillas Adidas', precio: 120.00, stock: 40, categoriaId: 4, descripcion: 'Zapatillas running ultraboost' },
  { id: 7, nombre: 'Sofá 3 plazas', precio: 599.00, stock: 8, categoriaId: 3, descripcion: 'Sofá moderno tapizado en tela' },
  { id: 8, nombre: 'Lámpara LED', precio: 35.00, stock: 60, categoriaId: 3, descripcion: 'Lámpara de escritorio ajustable' },
  { id: 9, nombre: 'Balón de fútbol', precio: 29.99, stock: 75, categoriaId: 4, descripcion: 'Balón oficial FIFA' },
  { id: 10, nombre: 'Proteína Whey', precio: 45.00, stock: 35, categoriaId: 8, descripcion: 'Proteína isolada 2kg' },
  { id: 11, nombre: 'Café Premium', precio: 18.50, stock: 200, categoriaId: 5, descripcion: 'Café molido 100% arábica' },
  { id: 12, nombre: 'Harry Potter Box Set', precio: 75.00, stock: 20, categoriaId: 6, descripcion: 'Colección completa 7 libros' },
];

// Función para obtener categoría por ID
export const getCategoriaById = (id) => {
  return categoriasMock.find(cat => cat.id === id);
};

// Productos con información de categoría incluida
export const productosConCategoria = productosMock.map(producto => ({
  ...producto,
  categoria: getCategoriaById(producto.categoriaId)
}));
