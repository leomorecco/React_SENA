import Modal from './Modal';

function ProductoDetailModal({ producto, onClose }) {
  if (!producto) return null;

  return (
    <Modal title="Detalle del producto" onClose={onClose}>
      <div className="modal-body">
        <p>
          <strong>ID:</strong> {producto.id}
        </p>
        <p>
          <strong>Nombre:</strong> {producto.nombre}
        </p>
        <p>
          <strong>Precio:</strong> ${Number(producto.precio).toLocaleString('es-CO')}
        </p>
      </div>
    </Modal>
  );
}

export default ProductoDetailModal;
