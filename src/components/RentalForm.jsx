import React, { useState } from 'react';
import { User, X } from 'lucide-react';

const RentalForm = ({ bote, onSubmit, onCancel }) => {
  const [nombre, setNombre] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nombre.trim()) {
      onSubmit(bote.id_bote, nombre);
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', zIndex: 50, padding: '1rem'
    }}>
      <div className="glass-card fade-in" style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Nuevo Alquiler</h2>
          <button onClick={onCancel} style={{ background: 'none', color: '#94a3b8' }}>
            <X size={24} />
          </button>
        </div>

        <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
          Alquilando: <strong>{bote.nombre}</strong> ({bote.tipo})
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', color: '#fff', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
              Nombre del Cliente
            </label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                autoFocus type="text" required value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Carlos Mendoza"
                style={{
                  width: '100%', background: 'rgba(30, 41, 59, 0.5)', border: '1px solid var(--glass-border)',
                  borderRadius: '12px', padding: '0.75rem 0.75rem 0.75rem 2.5rem', color: '#fff', outline: 'none'
                }}
              />
            </div>
          </div>

          <button type="submit" className="primary" style={{ width: '100%' }}>
            Confirmar Alquiler
          </button>
        </form>
      </div>
    </div>
  );
};

export default RentalForm;
