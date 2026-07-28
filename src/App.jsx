import { useCallback, useEffect, useMemo, useState } from 'react';
import './App.css';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';
import ProductoDetailModal from './components/ProductoDetailModal';
import ProductoFormModal from './components/ProductoFormModal';
import InicioView from './views/InicioView';
import ProductosView from './views/ProductosView';
import {
  actualizarProducto,
  crearProducto,
  eliminarProducto,
  listarProductos,
  obtenerProducto,
} from './services/productoApi';

function App() {
  // Controla las dos vistas principales solicitadas: Inicio y Gestion.
  const [activeView, setActiveView] = useState('inicio');

  // Estado global de datos y mensajes para toda la interfaz.
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Estado de modales (detalle, formulario y confirmacion de eliminado).
  const [productoDetalle, setProductoDetalle] = useState(null);
  const [productoEliminar, setProductoEliminar] = useState(null);
  const [formModal, setFormModal] = useState({ open: false, mode: 'create', data: null });

  // Carga la lista de productos desde Spring y actualiza la tabla.
  const cargarProductos = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await listarProductos();
      setProductos(data);
    } catch (err) {
      setError(err.message || 'No fue posible consultar productos.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Primera carga cuando se monta el componente principal.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargarProductos();
  }, [cargarProductos]);

  // Calcula un resumen para la vista Inicio.
  const promedioPrecio = useMemo(() => {
    if (productos.length === 0) return 0;
    const suma = productos.reduce((acc, p) => acc + Number(p.precio || 0), 0);
    return Number((suma / productos.length).toFixed(2));
  }, [productos]);

  const abrirModalCrear = () => {
    setFormModal({ open: true, mode: 'create', data: null });
    setMessage('');
    setError('');
  };

  const abrirModalEditar = async (id) => {
    try {
      const producto = await obtenerProducto(id);
      setFormModal({ open: true, mode: 'edit', data: producto });
      setMessage('');
      setError('');
    } catch (err) {
      setError(err.message || 'No fue posible cargar el producto.');
    }
  };

  const abrirModalDetalle = async (id) => {
    try {
      const producto = await obtenerProducto(id);
      setProductoDetalle(producto);
      setError('');
    } catch (err) {
      setError(err.message || 'No fue posible obtener el detalle.');
    }
  };

  const abrirModalEliminar = (id) => {
    const encontrado = productos.find((p) => p.id === id);
    if (encontrado) {
      setProductoEliminar(encontrado);
    }
  };

  // Decide si crea o actualiza segun el modo del modal y luego refresca la lista.
  const guardarProducto = async (data) => {
    try {
      if (formModal.mode === 'create') {
        await crearProducto(data);
        setMessage('Producto guardado correctamente.');
      } else {
        await actualizarProducto(formModal.data.id, data);
        setMessage('Producto actualizado correctamente.');
      }

      setFormModal({ open: false, mode: 'create', data: null });
      await cargarProductos();
    } catch (err) {
      setError(err.message || 'No fue posible guardar el producto.');
    }
  };

  const confirmarEliminar = async (id) => {
    try {
      await eliminarProducto(id);
      setProductoEliminar(null);
      setMessage('Producto eliminado correctamente.');
      await cargarProductos();
    } catch (err) {
      setError(err.message || 'No fue posible eliminar el producto.');
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <h1>Inventario Productos</h1>
          <p>Frontend React conectado al CRUD del backend Spring.</p>
        </div>

        {/* Menu principal para cambiar entre las dos vistas basicas. */}
        <nav className="menu">
          <button
            type="button"
            className={`btn ${activeView === 'inicio' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveView('inicio')}
          >
            Inicio
          </button>
          <button
            type="button"
            className={`btn ${activeView === 'productos' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveView('productos')}
          >
            Gestion
          </button>
        </nav>
      </header>

      <main className="content">
        {message && <p className="message success">{message}</p>}
        {error && <p className="message error">{error}</p>}

        {activeView === 'inicio' ? (
          <InicioView
            totalProductos={productos.length}
            promedioPrecio={promedioPrecio}
            onIrGestion={() => setActiveView('productos')}
            onNuevo={abrirModalCrear}
          />
        ) : (
          <ProductosView
            productos={productos}
            loading={loading}
            onReload={cargarProductos}
            onNuevo={abrirModalCrear}
            onVer={abrirModalDetalle}
            onEditar={abrirModalEditar}
            onEliminar={abrirModalEliminar}
          />
        )}
      </main>

      {formModal.open && (
        <ProductoFormModal
          mode={formModal.mode}
          initialData={formModal.data}
          onSave={guardarProducto}
          onClose={() => setFormModal({ open: false, mode: 'create', data: null })}
        />
      )}

      {productoDetalle && (
        <ProductoDetailModal
          producto={productoDetalle}
          onClose={() => setProductoDetalle(null)}
        />
      )}

      {productoEliminar && (
        <ConfirmDeleteModal
          producto={productoEliminar}
          onConfirm={confirmarEliminar}
          onClose={() => setProductoEliminar(null)}
        />
      )}
    </div>
  );
}

export default App;
