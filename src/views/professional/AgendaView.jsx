import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  CheckCircle2,
  XCircle,
  Check,
  X
} from 'lucide-react';

export const AgendaView = () => {
  const { appointments, addAppointment, updateAppointmentStatus, patients } = useApp();

  const [selectedDate, setSelectedDate] = useState('2026-07-22');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Appointment Form state
  const [newApt, setNewApt] = useState({
    patientId: patients[0]?.id || '',
    date: '2026-07-22',
    time: '15:00',
    type: 'Tratamiento Psicopedagógico',
    notes: ''
  });

  // Calendar days setup (Julio 2026)
  const daysInMonth = Array.from({ length: 31 }, (_, i) => {
    const dayNum = i + 1;
    const dayStr = dayNum < 10 ? `0${dayNum}` : `${dayNum}`;
    const fullDate = `2026-07-${dayStr}`;
    const dayAppointments = appointments.filter(a => a.date === fullDate);
    return {
      dayNum,
      fullDate,
      hasAppointments: dayAppointments.length > 0,
      count: dayAppointments.length
    };
  });

  const selectedDayAppointments = appointments.filter(a => a.date === selectedDate);

  const handleCreateAppointment = (e) => {
    e.preventDefault();
    const patientObj = patients.find(p => p.id === newApt.patientId);
    addAppointment({
      ...newApt,
      patientName: patientObj ? patientObj.name : 'Paciente',
      healthInsuranceName: patientObj ? patientObj.healthInsuranceName : 'OSDE',
      status: 'confirmado'
    });
    setShowAddModal(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Agenda del Consultorio</h1>
          <p className="page-subtitle">Calendario mensual y programación de turnos</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          <span>+ Agregar turno</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem' }}>
        
        {/* Calendar Grid Container */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CalendarIcon size={20} color="var(--primary)" />
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Julio 2026</h2>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="icon-btn" style={{ border: '1px solid var(--border-color)' }}>
                <ChevronLeft size={18} />
              </button>
              <button className="icon-btn" style={{ border: '1px solid var(--border-color)' }}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Days of week header */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', textAlignment: 'center', fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            <div>DOM</div><div>LUN</div><div>MAR</div><div>MIÉ</div><div>JUE</div><div>VIE</div><div>SÁB</div>
          </div>

          {/* Month Days Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem' }}>
            {/* Offset empty slots for Wednesday July 1 */}
            <div style={{ minHeight: '65px', background: '#f8fafc', borderRadius: 'var(--radius-sm)' }}></div>
            <div style={{ minHeight: '65px', background: '#f8fafc', borderRadius: 'var(--radius-sm)' }}></div>

            {daysInMonth.map((day) => {
              const isSelected = day.fullDate === selectedDate;
              return (
                <div
                  key={day.fullDate}
                  onClick={() => setSelectedDate(day.fullDate)}
                  style={{
                    minHeight: '75px',
                    padding: '0.4rem 0.5rem',
                    borderRadius: 'var(--radius-md)',
                    border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    background: isSelected ? '#ecfeff' : 'white',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.15s ease',
                    position: 'relative'
                  }}
                >
                  <div style={{ fontWeight: isSelected ? 800 : 600, fontSize: '0.9rem', color: isSelected ? 'var(--primary)' : 'var(--text-main)' }}>
                    {day.dayNum}
                  </div>

                  {/* Indicator blue dots for days with appointments */}
                  {day.hasAppointments && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }} />
                      <span style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 700 }}>
                        {day.count} {day.count === 1 ? 'turno' : 'turnos'}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Day Agenda Detail List */}
        <div className="card">
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Turnos del {selectedDate}</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {selectedDayAppointments.length} turnos programados
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {selectedDayAppointments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                No hay turnos para este día. Tocá en "+ Agregar turno" para agendar.
              </div>
            ) : (
              selectedDayAppointments.map((apt) => (
                <div
                  key={apt.id}
                  style={{
                    padding: '0.9rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    background: '#f8fafc',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Clock size={16} /> {apt.time} ({apt.duration}m)
                    </div>
                    <span className={`badge ${
                      apt.status === 'confirmado' ? 'badge-success' :
                      apt.status === 'pendiente' ? 'badge-warning' :
                      apt.status === 'realizado' ? 'badge-info' : 'badge-danger'
                    }`}>
                      {apt.status}
                    </span>
                  </div>

                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{apt.patientName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{apt.type} • {apt.healthInsuranceName}</div>
                  </div>

                  {apt.notes && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', background: 'white', padding: '0.4rem 0.6rem', borderRadius: 'var(--radius-sm)' }}>
                      {apt.notes}
                    </div>
                  )}

                  {/* Actions: Confirm / Cancel */}
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.3rem' }}>
                    {apt.status !== 'confirmado' && apt.status !== 'realizado' && (
                      <button
                        className="btn-secondary"
                        style={{ padding: '0.3rem 0.6rem', fontSize: '0.78rem', flex: 1, justifyContent: 'center' }}
                        onClick={() => updateAppointmentStatus(apt.id, 'confirmado')}
                      >
                        <Check size={14} color="var(--success)" /> Confirmar
                      </button>
                    )}
                    {apt.status !== 'cancelado' && (
                      <button
                        className="btn-secondary"
                        style={{ padding: '0.3rem 0.6rem', fontSize: '0.78rem', flex: 1, justifyContent: 'center' }}
                        onClick={() => updateAppointmentStatus(apt.id, 'cancelado')}
                      >
                        <X size={14} color="var(--danger)" /> Cancelar
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Modal "+ Agregar turno" */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>+ Agendar Nuevo Turno</h2>
              <button className="icon-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateAppointment}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Seleccionar Paciente *</label>
                  <select
                    className="form-control"
                    value={newApt.patientId}
                    onChange={(e) => setNewApt({ ...newApt, patientId: e.target.value })}
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.healthInsuranceName})</option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Fecha *</label>
                    <input
                      type="date"
                      className="form-control"
                      value={newApt.date}
                      onChange={(e) => setNewApt({ ...newApt, date: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Hora *</label>
                    <input
                      type="time"
                      className="form-control"
                      value={newApt.time}
                      onChange={(e) => setNewApt({ ...newApt, time: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Tipo de Sesión</label>
                  <select
                    className="form-control"
                    value={newApt.type}
                    onChange={(e) => setNewApt({ ...newApt, type: e.target.value })}
                  >
                    <option value="Tratamiento Psicopedagógico">Tratamiento Psicopedagógico</option>
                    <option value="Sesión de Evaluación">Sesión de Evaluación</option>
                    <option value="Orientación a Padres">Orientación a Padres</option>
                    <option value="Técnicas de Estudio">Técnicas de Estudio</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Notas para el turno</label>
                  <textarea
                    className="form-control"
                    rows={2}
                    placeholder="Objetivo o materiales de la sesión..."
                    value={newApt.notes}
                    onChange={(e) => setNewApt({ ...newApt, notes: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Agendar Turno
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
