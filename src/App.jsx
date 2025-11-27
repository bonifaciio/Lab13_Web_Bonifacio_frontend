import React, { useState, useEffect } from 'react';
import './styles/global.css';
import './App.css';
import { FiHome, FiFolder, FiPackage, FiSettings, FiUser, FiLogOut, FiSearch, FiBell, FiPlus, FiTrendingUp, FiUsers, FiShoppingCart, FiDollarSign } from 'react-icons/fi';
import FormularioCategoria from './components/FormularioCategoria';
import ListadoCategorias from './components/ListadoCategorias';
import FormularioProducto from './components/FormularioProducto';
import ListadoProductos from './components/ListadoProductos';
import { categoriaService, productoService } from './services/apiService';

function App() {
  const [vistaActual, setVistaActual] = useState('dashboard');
  const [recargarListados, setRecargarListados] = useState(false);
  const [mostrarFormCategoria, setMostrarFormCategoria] = useState(false);
  const [mostrarFormProducto, setMostrarFormProducto] = useState(false);
  const [estadisticas, setEstadisticas] = useState({
    totalCategorias: 0,
    totalProductos: 0,
    valorInventario: 0,
    stockTotal: 0
  });

  useEffect(() => {
    cargarEstadisticas();
  }, [recargarListados]);

  const cargarEstadisticas = async () => {
    try {
      const [categorias, productos] = await Promise.all([
        categoriaService.getAllCategorias().catch(() => []),
        productoService.getAllProductos().catch(() => [])
      ]);
      
      const valorTotal = productos.reduce((acc, p) => acc + (p.precio * (p.stock || 1)), 0);
      const stockTotal = productos.reduce((acc, p) => acc + (p.stock || 0), 0);
      
      setEstadisticas({
        totalCategorias: categorias.length,
        totalProductos: productos.length,
        valorInventario: valorTotal,
        stockTotal: stockTotal
      });
    } catch (error) {
      console.error('Error cargando estadísticas:', error);
    }
  };

  const handleCategoriaCreada = () => {
    setRecargarListados(!recargarListados);
    setMostrarFormCategoria(false);
  };

  const handleProductoCreado = () => {
    setRecargarListados(!recargarListados);
    setMostrarFormProducto(false);
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">🛒</div>
            <span className="logo-text">Material Dashboard</span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${vistaActual === 'dashboard' ? 'active' : ''}`}
            onClick={() => setVistaActual('dashboard')}
          >
            <FiHome className="nav-icon" />
            <span>Dashboard</span>
          </button>
          <button 
            className={`nav-item ${vistaActual === 'categorias' ? 'active' : ''}`}
            onClick={() => setVistaActual('categorias')}
          >
            <FiFolder className="nav-icon" />
            <span>Categorías</span>
          </button>
          <button 
            className={`nav-item ${vistaActual === 'productos' ? 'active' : ''}`}
            onClick={() => setVistaActual('productos')}
          >
            <FiPackage className="nav-icon" />
            <span>Productos</span>
          </button>
          
          <div className="nav-divider"></div>
          <p className="nav-section-title">CUENTA</p>
          
          <button className="nav-item">
            <FiUser className="nav-icon" />
            <span>Perfil</span>
          </button>
          <button className="nav-item">
            <FiSettings className="nav-icon" />
            <span>Configuración</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="upgrade-card">
            <p>¿Necesitas más funciones?</p>
            <button className="upgrade-btn">Actualizar a PRO</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Bar */}
        <header className="topbar">
          <div className="topbar-left">
            <nav className="breadcrumb">
              <span>📄 Páginas</span>
              <span>/</span>
              <span className="current">
                {vistaActual === 'dashboard' && 'Dashboard'}
                {vistaActual === 'categorias' && 'Categorías'}
                {vistaActual === 'productos' && 'Productos'}
              </span>
            </nav>
            <h1 className="page-title">
              {vistaActual === 'dashboard' && 'Dashboard'}
              {vistaActual === 'categorias' && 'Categorías'}
              {vistaActual === 'productos' && 'Productos'}
            </h1>
          </div>
          <div className="topbar-right">
            <div className="search-box">
              <FiSearch className="search-icon" />
              <input type="text" placeholder="Buscar aquí" />
            </div>
            <button className="topbar-btn">
              <FiBell />
            </button>
            <button className="topbar-btn user-btn">
              <FiUser />
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="content-area">
          {vistaActual === 'dashboard' && (
            <>
              {/* Stats Cards */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon blue">
                    <FiFolder />
                  </div>
                  <div className="stat-info">
                    <p className="stat-label">Categorías</p>
                    <h3 className="stat-value">{estadisticas.totalCategorias}</h3>
                  </div>
                  <p className="stat-change positive">+10% esta semana</p>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon green">
                    <FiPackage />
                  </div>
                  <div className="stat-info">
                    <p className="stat-label">Productos</p>
                    <h3 className="stat-value">{estadisticas.totalProductos}</h3>
                  </div>
                  <p className="stat-change positive">+5% este mes</p>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon orange">
                    <FiDollarSign />
                  </div>
                  <div className="stat-info">
                    <p className="stat-label">Valor Inventario</p>
                    <h3 className="stat-value">${estadisticas.valorInventario.toLocaleString()}</h3>
                  </div>
                  <p className="stat-change positive">+12% hoy</p>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon dark">
                    <FiShoppingCart />
                  </div>
                  <div className="stat-info">
                    <p className="stat-label">Stock Total</p>
                    <h3 className="stat-value">{estadisticas.stockTotal.toLocaleString()}</h3>
                  </div>
                  <p className="stat-change">Actualizado</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="quick-actions">
                <h2>Acciones Rápidas</h2>
                <div className="actions-grid">
                  <button className="action-card" onClick={() => { setVistaActual('categorias'); setMostrarFormCategoria(true); }}>
                    <div className="action-icon blue">
                      <FiPlus />
                    </div>
                    <span>Nueva Categoría</span>
                  </button>
                  <button className="action-card" onClick={() => { setVistaActual('productos'); setMostrarFormProducto(true); }}>
                    <div className="action-icon green">
                      <FiPlus />
                    </div>
                    <span>Nuevo Producto</span>
                  </button>
                  <button className="action-card" onClick={() => setVistaActual('categorias')}>
                    <div className="action-icon orange">
                      <FiFolder />
                    </div>
                    <span>Ver Categorías</span>
                  </button>
                  <button className="action-card" onClick={() => setVistaActual('productos')}>
                    <div className="action-icon purple">
                      <FiPackage />
                    </div>
                    <span>Ver Productos</span>
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="dashboard-grid">
                <div className="card recent-categories">
                  <div className="card-header">
                    <h3>Resumen de Categorías</h3>
                    <button className="card-action" onClick={() => setVistaActual('categorias')}>Ver todo</button>
                  </div>
                  <ListadoCategorias compact={true} />
                </div>
                <div className="card recent-products">
                  <div className="card-header">
                    <h3>Resumen de Productos</h3>
                    <button className="card-action" onClick={() => setVistaActual('productos')}>Ver todo</button>
                  </div>
                  <ListadoProductos compact={true} />
                </div>
              </div>
            </>
          )}

          {vistaActual === 'categorias' && (
            <div className="section-content">
              <div className="section-header">
                <h2>Gestión de Categorías</h2>
                <button 
                  className="btn-primary"
                  onClick={() => setMostrarFormCategoria(!mostrarFormCategoria)}
                >
                  <FiPlus /> {mostrarFormCategoria ? 'Cerrar' : 'Nueva Categoría'}
                </button>
              </div>
              
              {mostrarFormCategoria && (
                <div className="form-card">
                  <FormularioCategoria onCategoriaCreada={handleCategoriaCreada} />
                </div>
              )}
              
              <div className="card" key={recargarListados}>
                <ListadoCategorias />
              </div>
            </div>
          )}

          {vistaActual === 'productos' && (
            <div className="section-content">
              <div className="section-header">
                <h2>Gestión de Productos</h2>
                <button 
                  className="btn-primary"
                  onClick={() => setMostrarFormProducto(!mostrarFormProducto)}
                >
                  <FiPlus /> {mostrarFormProducto ? 'Cerrar' : 'Nuevo Producto'}
                </button>
              </div>
              
              {mostrarFormProducto && (
                <div className="form-card">
                  <FormularioProducto onProductoCreado={handleProductoCreado} />
                </div>
              )}
              
              <div className="card" key={recargarListados}>
                <ListadoProductos />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
