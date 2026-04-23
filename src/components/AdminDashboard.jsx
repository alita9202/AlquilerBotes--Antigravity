import React, { useMemo } from 'react';
import { BarChart3, DollarSign, Group, TrendingUp } from 'lucide-react';

const AdminDashboard = ({ reportData, onClose }) => {
  const stats = useMemo(() => {
    if (!reportData) return { total: 0, count: 0, avg: 0 };
    
    const total = reportData.reduce((acc, curr) => acc + Number(curr.monto_total), 0);
    const count = reportData.length;
    const avg = count > 0 ? (total / count).toFixed(2) : 0;
    
    return { total, count, avg };
  }, [reportData]);

  return (
    <div className="glass-card fade-in" style={{ marginTop: '3rem', borderLeft: '4px solid var(--primary)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Reporte de Recaudación</h2>
          <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Resumen de las últimas 24 horas</p>
        </div>
        <div style={{ background: 'rgba(56, 189, 248, 0.1)', color: 'var(--primary)', padding: '10px', borderRadius: '12px' }}>
          <BarChart3 size={24} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
          <div style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>
            <DollarSign size={20} />
          </div>
          <p style={{ color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Total Recaudado</p>
          <p style={{ fontSize: '1.75rem', fontWeight: 700 }}>{stats.total} Bs</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
          <div style={{ color: 'var(--success)', marginBottom: '0.5rem' }}>
            <TrendingUp size={20} />
          </div>
          <p style={{ color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Alquileres Finalizados</p>
          <p style={{ fontSize: '1.75rem', fontWeight: 700 }}>{stats.count}</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
          <div style={{ color: 'var(--warning)', marginBottom: '0.5rem' }}>
            <Group size={20} />
          </div>
          <p style={{ color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Promedio por Bote</p>
          <p style={{ fontSize: '1.75rem', fontWeight: 700 }}>{stats.avg} Bs</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
