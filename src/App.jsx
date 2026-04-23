import React, { useState } from 'react';
import BoatList from './components/BoatList';
import RentalForm from './components/RentalForm';
import ActiveRentals from './components/ActiveRentals';
import ReportsView from './components/ReportsView';
import ReceiptView from './components/ReceiptView';
import { iniciarAlquiler } from './services/rentalService';
import { Anchor, LayoutDashboard, FileText } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('gestion'); // 'gestion' o 'reportes'
  const [showForm, setShowForm] = useState(null);
  const [finishedRental, setFinishedRental] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // Función para recargar los datos
  const refreshData = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleSaveRental = async (idBote, nombreCliente) => {
    try {
      await iniciarAlquiler(idBote, nombreCliente);
      setShowForm(null);
      refreshData();
      alert('¡Alquiler iniciado exitosamente!');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleRentalFinished = (rental) => {
    setFinishedRental(rental);
    refreshData();
  };

  const handleCloseReceipt = () => {
    setFinishedRental(null);
  };

  return (
    <div className="container">
      {/* Navbar Superior */}
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '3rem',
        background: 'var(--glass)',
        backdropFilter: 'blur(10px)',
        padding: '1rem 2rem',
        borderRadius: '20px',
        border: '1px solid var(--glass-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '12px', color: '#0f172a' }}>
            <Anchor size={24} />
          </div>
          <span style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: '-0.5px' }}>BoatRental Pro</span>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => setActiveTab('gestion')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              background: activeTab === 'gestion' ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
              color: activeTab === 'gestion' ? 'var(--primary)' : '#94a3b8',
              border: activeTab === 'gestion' ? '1px solid rgba(56, 189, 248, 0.3)' : '1px solid transparent',
              padding: '0.6rem 1.2rem'
            }}
          >
            <LayoutDashboard size={18} /> Gestión
          </button>
          <button 
            onClick={() => setActiveTab('reportes')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              background: activeTab === 'reportes' ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
              color: activeTab === 'reportes' ? 'var(--primary)' : '#94a3b8',
              border: activeTab === 'reportes' ? '1px solid rgba(56, 189, 248, 0.3)' : '1px solid transparent',
              padding: '0.6rem 1.2rem'
            }}
          >
            <FileText size={18} /> Reportes
          </button>
        </div>
      </nav>

      <main>
        {activeTab === 'gestion' ? (
          <>
            {/* Gestión: Alquileres Activos y Listado de Botes */}
            <ActiveRentals 
              refreshKey={refreshKey} 
              onRentalFinished={handleRentalFinished} 
            />
            
            <div style={{ marginTop: '4rem' }}>
              <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Nuestros Botes</h2>
                <p style={{ color: '#94a3b8', margin: 0 }}>Selecciona un bote libre para iniciar un nuevo alquiler.</p>
              </div>
              <BoatList 
                key={refreshKey} 
                onRent={(bote) => setShowForm(bote)} 
              />
            </div>
          </>
        ) : (
          /* Vista de Reportes */
          <ReportsView key={refreshKey} />
        )}
      </main>

      {/* Modales y Superposiciones */}
      
      {/* Formulario para iniciar nuevo alquiler */}
      {showForm && (
        <RentalForm 
          bote={showForm} 
          onSubmit={handleSaveRental} 
          onCancel={() => setShowForm(null)} 
        />
      )}

      {/* Vista de Recibo al finalizar */}
      {finishedRental && (
        <ReceiptView 
          rental={finishedRental} 
          onFinish={handleCloseReceipt} 
        />
      )}

      <footer style={{ marginTop: '6rem', textAlign: 'center', color: '#64748b', paddingBottom: '2rem' }}>
        &copy; 2026 BoatRental Pro &bull; Sistema de Gestión de Alquiler de Botes
      </footer>
    </div>
  );
}

export default App;
