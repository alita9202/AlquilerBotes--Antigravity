import React, { useState, useEffect } from 'react';
import { X, Clock, Ship, User, DollarSign, Printer, ArrowLeft } from 'lucide-react';
import { format, differenceInMinutes } from 'date-fns';
import { es } from 'date-fns/locale';
import { calcularMonto } from '../services/feeCalculator';
import { finalizarAlquiler } from '../services/rentalService';

const RentalSummaryModal = ({ rental, onConfirm, onCancel }) => {
  const [horaFin] = useState(new Date().toISOString());
  const [duration, setDuration] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (rental) {
      const mins = Math.max(0, differenceInMinutes(new Date(horaFin), new Date(rental.hora_inicio)));
      setDuration(mins);
      setTotal(calcularMonto(rental.hora_inicio, horaFin));
    }
  }, [rental, horaFin]);

  const handleProcess = async () => {
    setLoading(true);
    try {
      const updatedRental = await finalizarAlquiler(rental.id_alquiler, horaFin, total);
      onConfirm(updatedRental);
    } catch (error) {
      alert('Error al procesar el pago: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!rental) return null;

  return (
    <div className="modal-overlay" style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '1rem'
    }}>
      <div className="glass-card fade-in" style={{ 
        width: '100%', 
        maxWidth: '500px', 
        position: 'relative',
        padding: '2.5rem'
      }}>
        {/* Header */}
        <button 
          onClick={onCancel}
          style={{ 
            position: 'absolute', 
            top: '20px', 
            right: '20px', 
            background: 'none', 
            border: 'none', 
            color: '#94a3b8',
            padding: '5px'
          }}
        >
          <X size={24} />
        </button>

        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.8rem', margin: '0 0 0.5rem 0' }}>Resumen de Alquiler</h2>
          <p style={{ color: '#94a3b8', margin: 0 }}>Revisa los detalles antes de procesar el pago final.</p>
        </div>

        {/* Content */}
        <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '10px', borderRadius: '12px' }}>
              <User size={20} color="var(--primary)" />
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8' }}>Cliente</span>
              <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{rental.nombre_cliente}</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '10px', borderRadius: '12px' }}>
              <Ship size={20} color="var(--primary)" />
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8' }}>Bote</span>
              <span style={{ fontWeight: 600 }}>{rental.botes?.nombre}</span>
              <span style={{ color: '#94a3b8', fontSize: '0.9rem', marginLeft: '8px' }}>({rental.botes?.tipo})</span>
            </div>
          </div>

          <div style={{ 
            background: 'rgba(255,255,255,0.03)', 
            padding: '1.5rem', 
            borderRadius: '20px', 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '1rem',
            border: '1px solid var(--glass-border)'
          }}>
            <div>
              <span style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Iniciado</span>
              <span style={{ fontSize: '0.9rem' }}>{format(new Date(rental.hora_inicio), "HH:mm 'hrs'", { locale: es })}</span>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Finalizado</span>
              <span style={{ fontSize: '0.9rem' }}>{format(new Date(horaFin), "HH:mm 'hrs'", { locale: es })}</span>
            </div>
            <div style={{ gridColumn: 'span 2', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e2e8f0' }}>
                <Clock size={16} />
                <span>Duración total:</span>
              </div>
              <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{duration} minutos</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 500 }}>Monto Total</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <DollarSign size={24} color="var(--success)" />
              <span style={{ fontSize: '2.2rem', fontWeight: 700, color: '#fff' }}>{total} Bs</span>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>
          <button 
            onClick={onCancel}
            style={{ 
              background: 'rgba(255,255,255,0.05)', 
              color: '#fff', 
              border: '1px solid var(--glass-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <ArrowLeft size={18} /> Volver
          </button>
          <button 
            className="primary" 
            onClick={handleProcess}
            disabled={loading}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '10px',
              padding: '1rem'
            }}
          >
            <Printer size={20} /> {loading ? 'Procesando...' : 'Imprimir recibo y finalizar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RentalSummaryModal;
