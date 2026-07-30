import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ClipboardList,
  Plus,
  Search,
  FileText,
  Calendar,
  CreditCard,
  Eye,
  X,
  Link
} from 'lucide-react';

export const SessionsView = () => {
  const { sessions, addSession, patients, appointments } = useApp();

  const [filterPatient, setFilterPatient] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  // New session state
  const [newSes, setNewSes] = useState({
    patientId: patients[0]?.id || '',
    date: '2026-07-22',
    type: 'Tratamiento Psicopedagógico',
    duration: '45 min',
    clinicalNotes: '',
    originAppointmentId: '',
    amount: 18000
  });

  const filteredSessions = sessions.filter(s => {
    const matchesPatient = filterPatient === 'all' || s.patientId === filterPatient;
    const matchesType = filterType === 'all' || s.type === filterType;
    return matchesPatient && matchesType;
  });

  const handleCreateSession = (e) => {
    e.preventDefault();
    const patObj = patients.find(p => p.id === newSes.patientId);
    addSession({
      ...newSes,
      patientName: patObj ? patObj.name : 'Paciente',
      amount: parseInt(newSes.amount) || 18000
    });
    setShowAddModal(false);
    setNewSes({
      patientId: patients[0]?.id || '',
      date: '2026-07-22',
      type: 'Tratamiento Psicopedagógico',
      duration: '45 min',
      clinicalNotes: '',
      originAppointmentId: '',
      amount: 18000
    });
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Registro de Sesiones</h1>
          <p className="page-subtitle">Historial clínico y notas de evolución psicopedagógica</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          <span>+ Registrar nueva sesión</span>
        </button>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Filtrar por paciente</label>
            <select
              className="form-control"
              value={filterPatient}
              onChange={(e) => setFilterPatient(e.target.value)}
            >
              <option value="all">Todos los pacientes</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Filtrar por tipo de sesión</label>
            <select
              className="form-control"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">Todos los tipos</option>
              <option value="Tratamiento Psicopedagógico">Tratamiento Psicopedagógico</option>
              <option value="Sesión de Evaluación">Sesión de Evaluación</option>
              <option value="Orientación a Padres">Orientación a Padres</option>
              <option value="Técnicas de Estudio">Técnicas de Estudio</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sessions Table */}
      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Paciente</th>
              <th>Tipo de Sesión</th>
              <th>Duración</th>
              <th>Notas Clínicas</th>
              <th>Estado Pago</th>
              <th style={{ textAlign: 'right' }}>Detalle</th>
            </tr>
          </thead>
          <tbody>
            {filteredSessions.map((s) => (
              <tr key={s.id}>
                <td style={{ fontWeight: 600 }}>{s.date}</td>
                <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{s.patientName}</td>
                <td>{s.type}</td>
                <td>{s.duration}</td>
                <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--text-muted)' }}>
                  {s.clinicalNotes}
                </td>
                <td>
                  <span className={`badge ${s.paymentStatus === 'cobrado' ? 'badge-success' : 'badge-warning'}`}>
                    {s.paymentStatus} (${s.amount.toLocaleString('es-AR')})
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    className="btn-secondary"
                    style={{ padding: '0.4rem 0.75rem', fontSize: '0.82rem', display: 'inline-flex' }}
                    onClick={() => setSelectedSession(s)}
                  >
                    <Eye size={14} />
                    <span>Ver Notas</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Detalle de Sesión */}
      {selectedSession && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Detalle de Sesión Clínica</h2>
              <button className="icon-btn" onClick={() => setSelectedSession(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>PACIENTE</div>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>{selectedSession.patientName}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>FECHA Y DURACIÓN</div>
                  <div style={{ fontWeight: 700 }}>{selectedSession.date} ({selectedSession.duration})</div>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem' }}>Notas de Evolución Clínica</h3>
                <div style={{ background: '#ecfeff', padding: '1rem', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary)', color: '#0891b2', fontSize: '0.92rem', lineHeight: 1.5 }}>
                  {selectedSession.clinicalNotes}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1, padding: '0.85rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Link size={14} /> TURNO DE ORIGEN
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', marginTop: '0.2rem' }}>
                    {selectedSession.originAppointmentId ? `Turno ${selectedSession.originAppointmentId}` : 'Sesión directa (Sin turno previo)'}
                  </div>
                </div>

                <div style={{ flex: 1, padding: '0.85rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <CreditCard size={14} /> PAGO ASOCIADO
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', marginTop: '0.2rem' }}>
                    ${selectedSession.amount.toLocaleString('es-AR')} • {selectedSession.paymentStatus}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal "+ Registrar Nueva Sesión" */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>+ Registrar Sesión Realizada</h2>
              <button className="icon-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateSession}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Paciente *</label>
                  <select
                    className="form-control"
                    value={newSes.patientId}
                    onChange={(e) => setNewSes({ ...newSes, patientId: e.target.value })}
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Fecha de la sesión *</label>
                    <input
                      type="date"
                      className="form-control"
                      value={newSes.date}
                      onChange={(e) => setNewSes({ ...newSes, date: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Duración</label>
                    <select
                      className="form-control"
                      value={newSes.duration}
                      onChange={(e) => setNewSes({ ...newSes, duration: e.target.value })}
                    >
                      <option value="45 min">45 min</option>
                      <option value="60 min">60 min</option>
                      <option value="30 min">30 min</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Vincular a Turno Existente (Opcional)</label>
                  <select
                    className="form-control"
                    value={newSes.originAppointmentId}
                    onChange={(e) => setNewSes({ ...newSes, originAppointmentId: e.target.value })}
                  >
                    <option value="">Sin turno previo (Sesión independiente)</option>
                    {appointments.map(a => (
                      <option key={a.id} value={a.id}>{a.date} {a.time} - {a.patientName} ({a.type})</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Notas Clínicas / Evolución *</label>
                  <textarea
                    className="form-control"
                    rows={4}
                    placeholder="Detallar consignas trabajadas, respuesta del paciente, observaciones del desarrollo..."
                    required
                    value={newSes.clinicalNotes}
                    onChange={(e) => setNewSes({ ...newSes, clinicalNotes: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar Sesión
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
