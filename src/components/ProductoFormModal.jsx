import { useEffect, useState } from 'react';
import Modal from './Modal';

function ProductoFormModal({ mode, initialData, onSave, onClose }) {
  // Estado local del formulario para controlar inputs y validaciones.
  const [formData, setFormData] = useState({ nombre: '', precio: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFormData({
      nombre: initialData?.nombre ?? '',
      precio: initialData?.precio ?? '',
    });
    setError('');
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.nombre.trim()) {
      setError('El nombre es obligatorio.');
      return;
    }

    if (!formData.precio || Number(formData.precio) <= 0) {
      setError('El precio debe ser mayor a 0.');
      return;
    }

    await onSave({
      nombre: formData.nombre.trim(),
      precio: Number(formData.precio),
    });
  };

  return (
    <Modal
      title={mode === 'create' ? 'Nuevo producto' : 'Actualizar producto'}
      onClose={onClose}
    >
      <form className="modal-body" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="nombre">
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          className="field-input"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Ej: Portatil gamer"
        />

        <label className="field-label" htmlFor="precio">
          Precio
        </label>
        <input
          id="precio"
          name="precio"
          type="number"
          min="0"
          step="0.01"
          className="field-input"
          value={formData.precio}
          onChange={handleChange}
          placeholder="Ej: 3500000"
        />

        {error && <p className="message error">{error}</p>}

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            {mode === 'create' ? 'Guardar' : 'Actualizar'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default ProductoFormModal;
