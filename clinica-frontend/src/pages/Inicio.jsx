import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Bell, Calendar, CheckCircle, Clock } from 'lucide-react';
import './Inicio.css'; 

const Inicio = () => {
  const [recordatorios, setRecordatorios] = useState([]);

  const cargarRecordatorios = async () => {
    try {
      const res = await api.get('/vacunacion/recordatorios');
      // Filtramos para mostrar solo los que no han sido enviados/atendidos
      const pendientes = res.data.filter(r => !r.enviado);
      setRecordatorios(pendientes);
    } catch (error) {
      console.error("Error al cargar recordatorios:", error);
    }
  };

  useEffect(() => { cargarRecordatorios(); }, []);

  const marcarComoAtendido = async (id) => {
    try {
      // Necesitaremos el endpoint en el backend si quieres marcarlos como listos
      alert("Recordatorio marcado como atendido");
      // cargarRecordatorios(); 
    } catch (error) { console.error(error); }
  };

  return (
    <div className="inicio-container">
      <div className="welcome-banner">
        <h1 className="neon-text-cyan">Panel de Control General</h1>
        <p>Gestión de salud preventiva y seguimiento clínico.</p>
      </div>

      <div className="dashboard-grid">
        <div className="stats-card">
          <Bell className="icon-cyan" size={40} />
          <div className="stats-info">
            <h3>{recordatorios.length}</h3>
            <p>Recordatorios Pendientes</p>
          </div>
        </div>
      </div>

      <h2 className="section-title"><Clock size={24} /> Próximas Vacunas y Citas</h2>
      
      <div className="recordatorios-list">
        {recordatorios.length > 0 ? (
          recordatorios.map((r) => (
            <div key={r.id_recordatorio} className="recordatorio-card">
              <div className="card-accent"></div>
              <div className="card-content">
                <div className="card-main-info">
                  <span className="pet-name">{r.vacunaAplicada?.expediente?.mascota?.nombre}</span>
                  <span className="vacuna-name">{r.vacunaAplicada?.vacuna?.nombre_vacuna}</span>
                </div>
                <div className="card-date-info">
                  <Calendar size={16} />
                  <span>Programado para: <strong>{r.fecha_recordatorio}</strong></span>
                </div>
                <div className="card-footer">
                  <span className="medio-tag">{r.medio}</span>
                  <button onClick={() => marcarComoAtendido(r.id_recordatorio)} className="btn-done">
                    <CheckCircle size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-data">No hay recordatorios próximos. ¡Todo al día!</p>
        )}
      </div>
    </div>
  );
};

export default Inicio;