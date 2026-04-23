import React, { useEffect, useState } from 'react';
import { getBotes } from '../services/boatService';
import BoatCard from './BoatCard';
import { RefreshCcw, Ship } from 'lucide-react';

const BoatList = ({ onRent }) => {
  const [botes, setBotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBotesData = async () => {
    setLoading(true);
    try {
      const data = await getBotes();
      setBotes(data);
    } catch (error) {
      alert('Error de conexión: No se pudo cargar la flota real.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBotesData();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
        <RefreshCcw size={32} className="animate-spin" style={{ marginBottom: '1rem' }} />
        <p>Conectando con la flota real...</p>
      </div>
    );
  }

  return (
    <section className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Ship size={24} color="var(--primary)" />
          <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Flota en Tiempo Real</h2>
        </div>
        <button
          onClick={fetchBotesData}
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', padding: '8px 12px' }}
        >
          <RefreshCcw size={16} />
        </button>
      </div>

      <div className="grid-botes">
        {botes.length > 0 ? (
          botes.map((bote) => (
            <BoatCard
              key={bote.id_bote}
              bote={bote}
              onRent={onRent}
            />
          ))
        ) : (
          <p style={{ color: '#94a3b8' }}>No hay botes registrados en la base de datos.</p>
        )}
      </div>
    </section>
  );
};

export default BoatList;
