import React, { useState, useEffect } from 'react';
import { obtenerAlquileresActivos } from '../services/rentalService';
import { Clock, User, Ship, CreditCard } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import RentalSummaryModal from './RentalSummaryModal';

const ActiveRentals = ({ refreshKey, onRentalFinished }) => {
  const [alquileres, setAlquileres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRental, setSelectedRental] = useState(null);

  const loadActiveRentals = async () => {
    try {
      const data = await obtenerAlquileresActivos();
      setAlquileres(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActiveRentals();
  }, [refreshKey]);

  const handleFinishClick = (alquiler) => {
    setSelectedRental(alquiler);
  };

  const handleConfirmFinish = (updatedRental) => {
    setSelectedRental(null);
    onRentalFinished(updatedRental); // Comunicar a App.jsx para mostrar el recibo
    loadActiveRentals();
  };

  if (loading && alquileres.length === 0) return null;

  return (
    <section className="fade-in" style={{ marginTop: '3rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem' }}>
        <Clock size={24} color="var(--primary)" />
        <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Alquileres en Curso</h2>
      </div>

      {alquileres.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {alquileres.map((alquiler) => (
            <div key={alquiler.id_alquiler} className="glass-card" style={{ borderLeft: '4px solid var(--primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '8px', borderRadius: '10px' }}>
                  <User size={20} color="var(--primary)" />
                </div>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{alquiler.nombre_cliente}</h3>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#e2e8f0' }}>
                  <Ship size={16} color="#94a3b8" />
                  <span>{alquiler.botes?.nombre}</span>
                  <span style={{ color: '#64748b', fontSize: '0.8rem' }}>• {alquiler.botes?.tipo}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#94a3b8' }}>
                  <Clock size={16} />
                  <span>Salió: {format(new Date(alquiler.hora_inicio), "HH:mm 'hrs' (dd MMM)", { locale: es })}</span>
                </div>
              </div>

              <button 
                className="primary" 
                style={{ 
                  width: '100%', 
                  background: 'rgba(56, 189, 248, 0.1)', 
                  color: 'var(--primary)', 
                  border: '1px solid rgba(56, 189, 248, 0.2)',
                  fontWeight: 600
                }}
                onClick={() => handleFinishClick(alquiler)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <CreditCard size={18} /> Finalizar alquiler y cobrar
                </div>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3rem', background: 'rgba(255,255,255,0.01)' }}>
          <p style={{ color: '#64748b', margin: 0 }}>No hay botes en alquiler en este momento.</p>
        </div>
      )}

      {selectedRental && (
        <RentalSummaryModal 
          rental={selectedRental}
          onConfirm={handleConfirmFinish}
          onCancel={() => setSelectedRental(null)}
        />
      )}
    </section>
  );
};

export default ActiveRentals;
