function ProductosView({ productos, loading, onReload, onNuevo, onVer, onEditar, onEliminar }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Gestion de productos</h2>
          <p>Consulta, crea, actualiza y elimina registros usando modales.</p>
        </div>
        <div className="toolbar">
          <button type="button" className="btn btn-secondary" onClick={onReload}>
            Recargar
          </button>
          <button type="button" className="btn btn-primary" onClick={onNuevo}>
            Nuevo
          </button>
        </div>
      </div>

      {loading ? (
        <p>Cargando productos...</p>
      ) : productos.length === 0 ? (
        <p>No hay productos registrados todavia.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id}>
                  <td>{producto.id}</td>
                  <td>{producto.nombre}</td>
                  <td>${Number(producto.precio).toLocaleString('es-CO')}</td>
                  <td className="actions-cell">
                    <button type="button" className="btn btn-ghost" onClick={() => onVer(producto.id)}>
                      Ver
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={() => onEditar(producto.id)}>
                      Editar
                    </button>
                    <button type="button" className="btn btn-danger" onClick={() => onEliminar(producto.id)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ProductosView;
