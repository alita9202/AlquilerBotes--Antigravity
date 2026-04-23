import React from 'react';
import { Anchor, Settings, Ship } from 'lucide-react';

const BoatCard = ({ bote, onRent }) => {
  const isLibre = bote.estado === 'LIBRE';
  const isMantenimiento = bote.estado === 'MANTENIMIENTO';

  return (
    <div className="glass-card fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.25rem' }}>
        <div style={{
          background: 'rgba(56, 189, 248, 0.1)',
          padding: '10px',
          borderRadius: '12px',
          color: 'var(--primary)'
        }}>
          <Ship size={24} />
        </div>
        <span className={`badge badge-${bote.estado.toLowerCase()}`}>
          {bote.estado}
        </span>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.25rem', color: '#fff' }}>
          {bote.nombre}
        </h3>
        <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.875rem' }}>
          {bote.tipo}
        </p>
      </div>

      <div style={{ display: 'grid' }}>
        {isLibre ? (
          <button className="primary" onClick={() => onRent?.(bote)}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Anchor size={18} /> Alquilar Bote
            </div>
          </button>
        ) : (
          <button
            disabled
            style={{
              background: isMantenimiento ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              color: isMantenimiento ? '#fbbf24' : '#f87171',
              border: '1px solid transparent'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              {isMantenimiento ? <Settings size={18} /> : null}
              {isMantenimiento ? 'En Mantenimiento' : 'Ocupado'}
            </div>
          </button>
        )}
      </div>
    </div>
  );
};

export default BoatCard;
