import React from 'react';
import { CheckCircle, Printer, X, Ship, User, Clock, Calendar } from 'lucide-react';
import { format, differenceInMinutes } from 'date-fns';
import { es } from 'date-fns/locale';

const ReceiptView = ({ rental, onFinish }) => {
  if (!rental) return null;

  const duration = differenceInMinutes(new Date(rental.hora_fin), new Date(rental.hora_inicio));

  return (
    <div className="modal-overlay" style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.95)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 150,
      padding: '1rem'
    }}>
      <style>
        {`
          @media print {
            body * { visibility: hidden; }
            .printable-receipt, .printable-receipt * { visibility: visible; }
            .printable-receipt { 
              position: absolute; 
              left: 0; 
              top: 0; 
              width: 100%;
              color: #000 !important;
              background: #fff !important;
              box-shadow: none !important;
              border: none !important;
            }
            .no-print { display: none !important; }
          }
        `}
      </style>

      <div className="glass-card fade-in printable-receipt" style={{ 
        width: '100%', 
        maxWidth: '480px', 
        position: 'relative',
        background: '#fff',
        color: '#0f172a',
        padding: '2.5rem',
        borderRadius: '16px'
      }}>
        {/* Header de Recibo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="no-print" style={{ 
            background: 'rgba(16, 185, 129, 0.1)', 
            color: '#059669', 
            width: '64px', 
            height: '64px', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            margin: '0 auto 1.5rem'
          }}>
            <CheckCircle size={40} />
          </div>
          <h2 style={{ fontSize: '1.8rem', margin: 0, color: '#0f172a', background: 'none', WebkitTextFillColor: 'initial' }}>
            Recibo de Alquiler
          </h2>
          <p style={{ color: '#64748b', marginTop: '0.5rem' }}>BoatRental Pro - Servicio de Calidad</p>
        </div>

        {/* Detalles */}
        <div style={{ 
          borderTop: '2px dashed #e2e8f0', 
          borderBottom: '2px dashed #e2e8f0', 
          padding: '2rem 0', 
          marginBottom: '2rem',
          display: 'grid',
          gap: '1.2rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
              <User size={16} /> <span>Cliente</span>
            </div>
            <span style={{ fontWeight: 700 }}>{rental.nombre_cliente}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
              <Ship size={16} /> <span>Bote</span>
            </div>
            <span>{rental.botes?.nombre} <small style={{ color: '#94a3b8' }}>({rental.botes?.tipo})</small></span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
              <Clock size={16} /> <span>Horario</span>
            </div>
            <span style={{ fontSize: '0.9rem' }}>
              {format(new Date(rental.hora_inicio), 'HH:mm')} - {format(new Date(rental.hora_fin), 'HH:mm')}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
              <Clock size={16} /> <span>Duración</span>
            </div>
            <span style={{ fontWeight: 600 }}>{duration} min</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
              <Calendar size={16} /> <span>Emisión</span>
            </div>
            <span>{format(new Date(), "dd 'de' MMMM, yyyy", { locale: es })}</span>
          </div>
        </div>

        {/* Total */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '2.5rem',
          background: '#f8fafc',
          padding: '1.5rem',
          borderRadius: '12px'
        }}>
          <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Total Cobrado</span>
          <span style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a' }}>
            {rental.monto_total} Bs
          </span>
        </div>

        {/* Botones (No print) */}
        <div className="no-print" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <button 
            style={{ 
              background: '#f1f5f9', 
              color: '#334155', 
              border: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
            onClick={() => window.print()}
          >
            <Printer size={18} /> Imprimir
          </button>
          <button 
            className="primary" 
            onClick={onFinish}
            style={{ background: '#0f172a', color: '#fff' }}
          >
            Cerrar
          </button>
        </div>

        <div className="no-print" style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <p style={{ color: '#94a3b8', fontSize: '0.8rem', margin: 0 }}>ID Alquiler: {rental.id_alquiler}</p>
        </div>
      </div>
    </div>
  );
};

export default ReceiptView;
