import React, { useState, useEffect } from 'react';
import { obtenerReporteDelDia } from '../services/rentalService';
import { BarChart3, TrendingUp, Users, Ship, Calendar, RefreshCcw } from 'lucide-react';
import { format, differenceInMinutes } from 'date-fns';
import { es } from 'date-fns/locale';

const ReportsView = () => {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totals, setTotals] = useState({ revenue: 0, count: 0 });

  const loadReport = async () => {
    setLoading(true);
    try {
      const data = await obtenerReporteDelDia();
      setReportData(data);
      
      const totalRevenue = data.reduce((acc, curr) => acc + (curr.monto_total || 0), 0);
      setTotals({ revenue: totalRevenue, count: data.length });
    } catch (error) {
      console.error('Error al cargar reporte:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReport();
  }, []);

  return (
    <div className="fade-in" style={{ paddingBottom: '4rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', margin: '0 0 0.5rem 0' }}>Reportes de Hoy</h2>
          <p style={{ color: '#94a3b8', margin: 0 }}>
            {format(new Date(), "EEEE, d 'de' MMMM", { locale: es })}
          </p>
        </div>
        <button 
          onClick={loadReport} 
          style={{ background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '0.8rem' }}
        >
          <RefreshCcw size={20} className={loading ? 'spin' : ''} />
        </button>
      </header>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass-card" style={{ borderLeft: '4px solid var(--success)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ display: 'block', color: '#94a3b8', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Recaudado</span>
              <span style={{ fontSize: '2.5rem', fontWeight: 700 }}>{totals.revenue} Bs</span>
            </div>
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '12px', borderRadius: '14px' }}>
              <TrendingUp size={24} color="var(--success)" />
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ borderLeft: '4px solid var(--primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ display: 'block', color: '#94a3b8', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Alquileres Finalizados</span>
              <span style={{ fontSize: '2.5rem', fontWeight: 700 }}>{totals.count}</span>
            </div>
            <div style={{ background: 'rgba(56, 189, 248, 0.1)', padding: '12px', borderRadius: '14px' }}>
              <Users size={24} color="var(--primary)" />
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
          <BarChart3 size={24} color="var(--primary)" />
          <h3 style={{ margin: 0, fontSize: '1.3rem' }}>Historial del Día</h3>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>Cargando datos...</p>
        ) : reportData.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: '#e2e8f0' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                  <th style={{ padding: '1rem', color: '#94a3b8', fontWeight: 500 }}>Cliente</th>
                  <th style={{ padding: '1rem', color: '#94a3b8', fontWeight: 500 }}>Bote</th>
                  <th style={{ padding: '1rem', color: '#94a3b8', fontWeight: 500 }}>Duración</th>
                  <th style={{ padding: '1rem', color: '#94a3b8', fontWeight: 500 }}>Inicio / Fin</th>
                  <th style={{ padding: '1rem', color: '#94a3b8', fontWeight: 500, textAlign: 'right' }}>Monto</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((item) => {
                  const duration = differenceInMinutes(new Date(item.hora_fin), new Date(item.hora_inicio));
                  return (
                    <tr key={item.id_alquiler} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '1.2rem' }}>
                        <div style={{ fontWeight: 600 }}>{item.nombre_cliente}</div>
                      </td>
                      <td style={{ padding: '1.2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Ship size={14} color="#94a3b8" />
                          <span>{item.botes?.nombre}</span>
                        </div>
                      </td>
                      <td style={{ padding: '1.2rem' }}>
                        <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#cbd5e1' }}>
                          {duration} min
                        </span>
                      </td>
                      <td style={{ padding: '1.2rem', fontSize: '0.85rem', color: '#94a3b8' }}>
                         {format(new Date(item.hora_inicio), 'HH:mm')} - {format(new Date(item.hora_fin), 'HH:mm')}
                      </td>
                      <td style={{ padding: '1.2rem', textAlign: 'right', fontWeight: 700, color: '#fff' }}>
                        {item.monto_total} Bs
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <Calendar size={48} color="#1e293b" style={{ marginBottom: '1rem' }} />
            <p style={{ color: '#64748b' }}>Aún no hay alquileres finalizados hoy.</p>
          </div>
        )}
      </div>

      <style>
        {`
          .spin { animation: spin 1s linear infinite; }
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        `}
      </style>
    </div>
  );
};

export default ReportsView;
