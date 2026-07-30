import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Calendar,
  CreditCard,
  DollarSign,
  Clock,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ChevronRight,
  Plus
} from 'lucide-react';

export const DashboardView = () => {
  const {
    patients,
    appointments,
    payments,
    healthInsurances,
    updateAppointmentStatus,
    setActiveModule
  } = useApp();

  const todayStr = '2026-07-22'; // demo current date

  // Metrics calculation
  const activePatientsCount = patients.filter(p => p.status === 'activo').length;
  
  const weekAppointmentsCount = appointments.length;
  const todayAppointments = appointments.filter(a => a.date === todayStr);

  const pendingPaymentsList = payments.filter(p => p.status === 'pendiente');
  const totalPendingAmount = pendingPaymentsList.reduce((acc, p) => acc + p.totalAmount, 0);
  const familiesOwingCount = new Set(pendingPaymentsList.map(p => p.patientId)).size;

  const totalMonthlyCollected = payments
    .filter(p => p.status === 'cobrado')
    .reduce((acc, p) => acc + p.totalAmount, 0);

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Panel Principal</h1>
          <p className="page-subtitle">Resumen general del consultorio psicopedagógico</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-secondary" onClick={() => setActiveModule('agenda')}>
            <Calendar size={18} />
            <span>Ver Agenda</span>
          </button>
          <button className="btn-primary" onClick={() => setActiveModule('patients')}>
            <Plus size={18} />
            <span>Nuevo Paciente</span>
          </button>
        </div>
      </div>

      {/* 4 Metrics Cards */}
      <div className="metrics-grid">
        <div className="metric-card indigo">
          <div className="metric-icon">
            <Users size={26} />
          </div>
          <div className="metric-data">
            <div className="metric-value">{activePatientsCount}</div>
            <div className="metric-label">Pacientes activos</div>
            <div className="metric-sub">Total registrados en el consultorio</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <Calendar size={26} />
          </div>
          <div className="metric-data">
            <div className="metric-value">{weekAppointmentsCount}</div>
            <div className="metric-label">Turnos esta semana</div>
            <div className="metric-sub">{todayAppointments.length} turnos programados para hoy</div>
          </div>
        </div>

        <div className="metric-card amber">
          <div className="metric-icon">
            <CreditCard size={26} />
          </div>
          <div className="metric-data">
            <div className="metric-value">${totalPendingAmount.toLocaleString('es-AR')}</div>
            <div className="metric-label">Cobros pendientes</div>
            <div className="metric-sub">{familiesOwingCount} familias con saldo pendiente</div>
          </div>
        </div>

        <div className="metric-card emerald">
          <div className="metric-icon">
            <DollarSign size={26} />
          </div>
          <div className="metric-data">
            <div className="metric-value">${totalMonthlyCollected.toLocaleString('es-AR')}</div>
            <div className="metric-label">Ingreso del mes</div>
            <div className="metric-sub">Total cobrado en el mes actual</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Turnos de hoy & Pacientes Recientes */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        
        {/* Próximos turnos del día */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Clock size={20} color="var(--primary)" />
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Próximos turnos del día</h2>
            </div>
            <span className="badge badge-info">{todayAppointments.length} hoy</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {todayAppointments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-muted)' }}>
                No hay turnos agendados para la fecha de hoy.
              </div>
            ) : (
              todayAppointments.map((apt) => (
                <div
                  key={apt.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    background: '#f8fafc'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      fontWeight: 800,
                      fontSize: '1rem',
                      color: 'var(--primary)',
                      background: 'white',
                      padding: '0.4rem 0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)'
                    }}>
                      {apt.time}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{apt.patientName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{apt.type} • {apt.healthInsuranceName}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className={`badge ${
                      apt.status === 'confirmado' ? 'badge-success' :
                      apt.status === 'pendiente' ? 'badge-warning' :
                      apt.status === 'realizado' ? 'badge-info' : 'badge-danger'
                    }`}>
                      {apt.status}
                    </span>

                    {apt.status === 'pendiente' && (
                      <button
                        className="icon-btn"
                        onClick={() => updateAppointmentStatus(apt.id, 'confirmado')}
                        title="Confirmar turno"
                        style={{ color: 'var(--success)' }}
                      >
                        <CheckCircle2 size={18} />
                      </button>
                    )}
                    {apt.status !== 'cancelado' && (
                      <button
                        className="icon-btn"
                        onClick={() => updateAppointmentStatus(apt.id, 'cancelado')}
                        title="Cancelar turno"
                        style={{ color: 'var(--danger)' }}
                      >
                        <XCircle size={18} />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pacientes Recientes */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Users size={20} color="var(--secondary)" />
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Pacientes recientes</h2>
            </div>
            <button
              onClick={() => setActiveModule('patients')}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              Ver todos <ChevronRight size={16} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {patients.slice(0, 4).map((patient) => (
              <div
                key={patient.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: 'white'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <img
                    src={patient.avatar}
                    alt={patient.name}
                    style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{patient.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{patient.tutor} • {patient.school}</div>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span className="badge badge-info">{patient.healthInsuranceName}</span>
                  <div style={{ marginTop: '0.2rem' }}>
                    <span className={`badge ${patient.paymentStatus === 'al_dia' ? 'badge-success' : 'badge-warning'}`}>
                      {patient.paymentStatus === 'al_dia' ? 'Al día' : 'Pendiente'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Obras Sociales Activas */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShieldCheck size={20} color="var(--primary)" />
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Obras sociales activas</h2>
          </div>
          <button
            onClick={() => setActiveModule('health_insurance')}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            Gestionar Obras Sociales <ChevronRight size={16} />
          </button>
        </div>

        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Obra Social</th>
                <th>Planes</th>
                <th>Arancel por sesión</th>
                <th>Pacientes activos</th>
                <th>Estado de autorizaciones</th>
              </tr>
            </thead>
            <tbody>
              {healthInsurances.map((os) => (
                <tr key={os.id}>
                  <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{os.name}</td>
                  <td>{os.plan}</td>
                  <td style={{ fontWeight: 700 }}>${os.tariffPerSession.toLocaleString('es-AR')}</td>
                  <td>
                    <span className="badge badge-neutral">{os.activePatientsCount} pacientes</span>
                  </td>
                  <td>
                    <span className={`badge ${os.authorizationRequired ? 'badge-success' : 'badge-neutral'}`}>
                      {os.authStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
