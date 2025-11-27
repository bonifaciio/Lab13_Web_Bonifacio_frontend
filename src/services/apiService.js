import axios from 'axios';
import { categoriasMock, productosConCategoria } from '../data/mockData';

// Modo de desarrollo con datos mock (cambiar a false cuando el backend esté disponible)
const USE_MOCK_DATA = true;

// Configurar la URL base del API Gateway
const API_BASE_URL = import.meta.env.PROD ? 'http://localhost:8080' : '';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Storage local para simular persistencia con mock data
let mockCategorias = [...categoriasMock];
let mockProductos = [...productosConCategoria];
let nextCategoriaId = Math.max(...mockCategorias.map(c => c.id)) + 1;
let nextProductoId = Math.max(...mockProductos.map(p => p.id)) + 1;

// Servicios para Categorías
export const categoriaService = {
  getAllCategorias: async () => {
    if (USE_MOCK_DATA) {
      return Promise.resolve([...mockCategorias]);
    }
    try {
      const response = await apiClient.get('/api/categorias');
      return response.data;
    } catch (error) {
      console.error('Error obteniendo categorías:', error);
      throw error;
    }
  },

  getCategoriaPorId: async (id) => {
    if (USE_MOCK_DATA) {
      const categoria = mockCategorias.find(c => c.id === parseInt(id));
      return Promise.resolve(categoria);
    }
    try {
      const response = await apiClient.get(`/api/categorias/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error obteniendo categoría ${id}:`, error);
      throw error;
    }
  },

  crearCategoria: async (categoria) => {
    if (USE_MOCK_DATA) {
      const nuevaCategoria = { ...categoria, id: nextCategoriaId++ };
      mockCategorias.push(nuevaCategoria);
      return Promise.resolve(nuevaCategoria);
    }
    try {
      const response = await apiClient.post('/api/categorias', categoria);
      return response.data;
    } catch (error) {
      console.error('Error creando categoría:', error);
      throw error;
    }
  },

  actualizarCategoria: async (id, categoria) => {
    if (USE_MOCK_DATA) {
      const index = mockCategorias.findIndex(c => c.id === parseInt(id));
      if (index !== -1) {
        mockCategorias[index] = { ...mockCategorias[index], ...categoria };
        return Promise.resolve(mockCategorias[index]);
      }
      return Promise.reject(new Error('Categoría no encontrada'));
    }
    try {
      const response = await apiClient.put(`/api/categorias/${id}`, categoria);
      return response.data;
    } catch (error) {
      console.error(`Error actualizando categoría ${id}:`, error);
      throw error;
    }
  },

  eliminarCategoria: async (id) => {
    if (USE_MOCK_DATA) {
      mockCategorias = mockCategorias.filter(c => c.id !== parseInt(id));
      return Promise.resolve();
    }
    try {
      await apiClient.delete(`/api/categorias/${id}`);
    } catch (error) {
      console.error(`Error eliminando categoría ${id}:`, error);
      throw error;
    }
  },
};

// Servicios para Productos
export const productoService = {
  getAllProductos: async () => {
    if (USE_MOCK_DATA) {
      return Promise.resolve([...mockProductos]);
    }
    try {
      const response = await apiClient.get('/api/productos');
      return response.data;
    } catch (error) {
      console.error('Error obteniendo productos:', error);
      throw error;
    }
  },

  getProductoPorId: async (id) => {
    if (USE_MOCK_DATA) {
      const producto = mockProductos.find(p => p.id === parseInt(id));
      return Promise.resolve(producto);
    }
    try {
      const response = await apiClient.get(`/api/productos/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error obteniendo producto ${id}:`, error);
      throw error;
    }
  },

  crearProducto: async (producto) => {
    if (USE_MOCK_DATA) {
      const categoria = mockCategorias.find(c => c.id === parseInt(producto.categoriaId));
      const nuevoProducto = { 
        ...producto, 
        id: nextProductoId++,
        categoria: categoria
      };
      mockProductos.push(nuevoProducto);
      return Promise.resolve(nuevoProducto);
    }
    try {
      const response = await apiClient.post('/api/productos', producto);
      return response.data;
    } catch (error) {
      console.error('Error creando producto:', error);
      throw error;
    }
  },

  actualizarProducto: async (id, producto) => {
    if (USE_MOCK_DATA) {
      const index = mockProductos.findIndex(p => p.id === parseInt(id));
      if (index !== -1) {
        const categoria = mockCategorias.find(c => c.id === parseInt(producto.categoriaId));
        mockProductos[index] = { ...mockProductos[index], ...producto, categoria };
        return Promise.resolve(mockProductos[index]);
      }
      return Promise.reject(new Error('Producto no encontrado'));
    }
    try {
      const response = await apiClient.put(`/api/productos/${id}`, producto);
      return response.data;
    } catch (error) {
      console.error(`Error actualizando producto ${id}:`, error);
      throw error;
    }
  },

  eliminarProducto: async (id) => {
    if (USE_MOCK_DATA) {
      mockProductos = mockProductos.filter(p => p.id !== parseInt(id));
      return Promise.resolve();
    }
    try {
      await apiClient.delete(`/api/productos/${id}`);
    } catch (error) {
      console.error(`Error eliminando producto ${id}:`, error);
      throw error;
    }
  },
};
