import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FacturaCModal } from '../../components/FacturaCModal';
import {
  Calendar,
  FileText,
  CreditCard,
  MessageSquare,
  Clock,
  Download,
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  UserCheck,
  Key,
  Check,
  Lock,
  Plus,
  X,
  Sparkles,
  Printer,
  FileCheck
} from 'lucide-react';

export const FamilyPortalView = () => {
  const {
    patients,
    activeFamilyPatientId,
    appointments,
    addAppointment,
    documents,
    payments,
    messages,
    sendMessage,
    updateFamilyPassword,
    settings,
    logout
  } = useApp();

  const [activeTab, setActiveTab] = useState('inicio'); // 'inicio' | 'turnos' | 'documentos' | 'pagos' | 'mensajes' | 'seguridad'
  const [msgInput, setMsgInput] = useState('');

  // Password Change state
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passSuccess, setPassSuccess] = useState(false);
  const [passError, setPassError] = useState('');

  // Appointment Booking Modal state
  const [showBookModal, setShowBookModal] = useState(false);
  const [bookDate, setBookDate] = useState('2026-07-23');
  const [bookType, setBookType] = useState('Tratamiento Psicopedagógico');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('15:00');
  const [bookNotes, setBookNotes] = useState('');
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState(false);

  // Official Factura C Viewer State for Family
  const [selectedFamilyFactura, setSelectedFamilyFactura] = useState(null);

  // Logged-in patient object
  const patient = patients.find(p => p.id === activeFamilyPatientId) || patients[0];

  if (!patient) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1.5rem', background: 'white', borderRadius: '18px', border: '1px solid var(--border-color)' }}>
        <UserCheck size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Bienvenido al Portal de Familias</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', maxWidth: '480px', margin: '0.5rem auto 1.5rem' }}>
          El profesional aún no ha registrado la ficha clínica de tu hijo/a. Comunicale su DNI a la Lic. Natalia para que habilite tu usuario.
        </p>
        <button className="btn-secondary" onClick={logout} style={{ margin: '0 auto' }}>
          Volver a la pantalla de Login
        </button>
      </div>
    );
  }

  const familyAppointments = appointments.filter(a => a.patientId === patient.id);
  const nextAppointment = familyAppointments.find(a => a.status === 'confirmado' || a.status === 'pendiente');
  const sharedDocs = documents.filter(d => d.patientId === patient.id && d.sharedWithFamily);
  const familyPayments = payments.filter(p => p.patientId === patient.id);
  const familyMessages = messages.filter(m => m.patientId === patient.id);

  // Psychopedagogist's standard working hours for availability calculation
  const standardTimeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  
  const bookedSlotsOnDate = appointments
    .filter(a => a.date === bookDate && a.status !== 'cancelado')
    .map(a => a.time);

  const availableSlots = standardTimeSlots.map(slot => ({
    time: slot,
    isAvailable: !bookedSlotsOnDate.includes(slot)
  }));

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    sendMessage(patient.id, 'family', patient.tutor, msgInput);
    setMsgInput('');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setPassError('');
    setPassSuccess(false);

    if (newPass.length < 4) {
      setPassError('La contraseña debe tener al menos 4 caracteres.');
      return;
    }
    if (newPass !== confirmPass) {
      setPassError('Las contraseñas no coinciden.');
      return;
    }

    updateFamilyPassword(patient.id, newPass);
    setPassSuccess(true);
    setNewPass('');
    setConfirmPass('');
  };

  const handleBookAppointmentSubmit = (e) => {
    e.preventDefault();
    if (!selectedTimeSlot) return;

    addAppointment({
      patientId: patient.id,
      patientName: patient.name,
      date: bookDate,
      time: selectedTimeSlot,
      duration: 45,
      type: bookType,
      status: 'pendiente',
      healthInsuranceName: patient.healthInsuranceName || 'Particular',
      notes: bookNotes ? `[Solicitud de Familia] ${bookNotes}` : '[Solicitado desde Portal de Familias]'
    });

    setBookingSuccessMsg(true);
    setTimeout(() => {
      setBookingSuccessMsg(false);
      setShowBookModal(false);
      setBookNotes('');
    }, 2000);
  };

  return (
    <div style={{ paddingBottom: '3rem' }}>
      {/* Hero Header */}
      <div className="family-hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.9, fontSize: '0.9rem', marginBottom: '0.2rem' }}>
              <UserCheck size={18} /> Portal de Familias • Consultorio Lic. Natalia González
            </div>
            <h2>Bienvenida/o, {patient.tutor}</h2>
            <p style={{ opacity: 0.9, fontSize: '0.95rem' }}>
              Seguimiento psicopedagógico de <strong>{patient.name}</strong> (DNI: {patient.dni})
            </p>
          </div>

          <button
            onClick={logout}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.82rem',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="family-tabs">
        <button
          className={`family-tab ${activeTab === 'inicio' ? 'active' : ''}`}
          onClick={() => setActiveTab('inicio')}
        >
          Inicio
        </button>
        <button
          className={`family-tab ${activeTab === 'turnos' ? 'active' : ''}`}
          onClick={() => setActiveTab('turnos')}
        >
          Turnos ({familyAppointments.length})
        </button>
        <button
          className={`family-tab ${activeTab === 'documentos' ? 'active' : ''}`}
          onClick={() => setActiveTab('documentos')}
        >
          Documentos ({sharedDocs.length})
        </button>
        <button
          className={`family-tab ${activeTab === 'pagos' ? 'active' : ''}`}
          onClick={() => setActiveTab('pagos')}
        >
          Pagos y Facturación C
        </button>
        <button
          className={`family-tab ${activeTab === 'mensajes' ? 'active' : ''}`}
          onClick={() => setActiveTab('mensajes')}
        >
          Mensajes ({familyMessages.length})
        </button>
        <button
          className={`family-tab ${activeTab === 'seguridad' ? 'active' : ''}`}
          onClick={() => setActiveTab('seguridad')}
        >
          Cambiar Contraseña
        </button>
      </div>

      {/* TAB 1: INICIO */}
      {activeTab === 'inicio' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          
          {/* Próximo turno */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
                <Calendar size={20} /> Próximo Turno Agendado
              </h3>
              <button className="btn-primary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }} onClick={() => setShowBookModal(true)}>
                <Plus size={14} /> Reservar Turno
              </button>
            </div>
            {nextAppointment ? (
              <div style={{ background: '#ecfeff', padding: '1.25rem', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--primary)' }}>
                    {nextAppointment.date} a las {nextAppointment.time} hs
                  </div>
                  <span className="badge badge-success">{nextAppointment.status}</span>
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, marginTop: '0.5rem' }}>
                  {nextAppointment.type}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Cobertura: {nextAppointment.healthInsuranceName}
                </div>
              </div>
            ) : (
              <div style={{ color: 'var(--text-muted)', padding: '1.5rem 0' }}>
                No hay próximos turnos agendados en este momento.
              </div>
            )}
          </div>

          {/* Cobertura */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)' }}>
              <ShieldCheck size={20} /> Estado del Paciente
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-muted)' }}>Obra Social:</span>
                <span className="badge badge-info">{patient.healthInsuranceName || 'Particular'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0' }}>
                <span style={{ color: 'var(--text-muted)' }}>Escuela:</span>
                <span style={{ fontWeight: 600 }}>{patient.school || 'Sin especificar'} ({patient.grade || '-'})</span>
              </div>
            </div>
          </div>

          {/* Documentos Recientes */}
          <div className="card" style={{ gridColumn: 'span 2' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={20} color="var(--primary)" /> Documentos Compartidos
            </h3>
            {sharedDocs.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', padding: '1rem 0' }}>
                No hay documentos compartidos por la profesional todavía.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {sharedDocs.map(doc => (
                  <div key={doc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem 1rem', background: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{doc.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{doc.category} • Cargado el {doc.uploadDate}</div>
                    </div>
                    <button className="btn-secondary" style={{ padding: '0.4rem 0.85rem', fontSize: '0.82rem' }}>
                      <Download size={14} /> Descargar
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: TURNOS */}
      {activeTab === 'turnos' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Historial y Próximos Turnos</h3>
            <button className="btn-primary" onClick={() => setShowBookModal(true)}>
              <Plus size={16} /> Reservar Turno
            </button>
          </div>

          {familyAppointments.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1.5rem', color: 'var(--text-muted)' }}>
              <Calendar size={38} style={{ margin: '0 auto 0.75rem', opacity: 0.4 }} />
              <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>No tenés turnos registrados</div>
              <div style={{ fontSize: '0.88rem', marginTop: '0.2rem' }}>Tocá en "+ Reservar Turno" para solicitar una fecha disponible.</div>
            </div>
          ) : (
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Tipo de Sesión</th>
                    <th>Obra Social</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {familyAppointments.map(a => (
                    <tr key={a.id}>
                      <td style={{ fontWeight: 700 }}>{a.date}</td>
                      <td>{a.time} hs</td>
                      <td>{a.type}</td>
                      <td><span className="badge badge-info">{a.healthInsuranceName}</span></td>
                      <td>
                        <span className={`badge ${
                          a.status === 'confirmado' ? 'badge-success' :
                          a.status === 'realizado' ? 'badge-info' : 'badge-warning'
                        }`}>
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: DOCUMENTOS */}
      {activeTab === 'documentos' && (
        <div className="card">
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.25rem' }}>Informes y Evaluaciones de {patient.name}</h3>
          {sharedDocs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
              Aún no tenés documentos disponibles para descargar.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {sharedDocs.map(doc => (
                <div key={doc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <FileText size={24} color="var(--primary)" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{doc.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{doc.category} • {doc.fileSize}</div>
                    </div>
                  </div>
                  <button className="btn-primary" style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}>
                    <Download size={16} /> Descargar PDF
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: PAGOS Y FACTURA C ARCA */}
      {activeTab === 'pagos' && (
        <div className="card">
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.25rem' }}>Cobros y Comprobantes Oficiales Factura C (ARCA)</h3>
          {familyPayments.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
              No tenés pagos ni facturas registradas.
            </div>
          ) : (
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Comprobante ARCA</th>
                    <th>Periodo</th>
                    <th>Concepto</th>
                    <th>Monto Total</th>
                    <th>Estado</th>
                    <th style={{ textAlign: 'right' }}>Factura C</th>
                  </tr>
                </thead>
                <tbody>
                  {familyPayments.map(p => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 700, color: 'var(--primary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <FileCheck size={16} />
                          <span>{p.nroComp ? `Factura C N° ${p.nroComp}` : `Comprobante`}</span>
                        </div>
                      </td>
                      <td style={{ fontWeight: 600 }}>{p.month}</td>
                      <td>{p.concept}</td>
                      <td style={{ fontWeight: 800 }}>${p.totalAmount.toLocaleString('es-AR')}</td>
                      <td>
                        <span className={`badge ${p.status === 'cobrado' ? 'badge-success' : 'badge-warning'}`}>
                          {p.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          className="btn-primary"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', display: 'inline-flex' }}
                          onClick={() => setSelectedFamilyFactura({
                            ...p,
                            receptorName: p.receptorName || `${patient.tutor} (Familia de ${patient.name})`,
                            receptorDni: p.receptorDni || `27-${patient.dni}-3`,
                            nroComp: p.nroComp || '00000148',
                            cae: p.cae || '74291048291048'
                          })}
                        >
                          <Printer size={14} /> Ver Factura C
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: MENSAJES */}
      {activeTab === 'mensajes' && (
        <div className="card" style={{ height: '550px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1rem' }}>Chat directo con la Lic. Natalia González</h3>
          
          <div className="chat-history" style={{ flex: 1 }}>
            {familyMessages.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                No tenés mensajes iniciados. Escribí tu consulta abajo.
              </div>
            ) : (
              familyMessages.map(m => (
                <div key={m.id} className={`msg-bubble ${m.sender === 'family' ? 'professional' : 'family'}`}>
                  <div style={{ fontWeight: 700, fontSize: '0.75rem', marginBottom: '0.2rem' }}>{m.senderName}</div>
                  <div>{m.text}</div>
                  <div className="msg-time">{m.timestamp}</div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleSendMessage} className="chat-input-bar">
            <input
              type="text"
              className="form-control"
              placeholder="Escribí una consulta para la profesional..."
              value={msgInput}
              onChange={(e) => setMsgInput(e.target.value)}
            />
            <button type="submit" className="btn-primary">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {/* TAB 6: SEGURIDAD Y CAMBIO DE CONTRASEÑA */}
      {activeTab === 'seguridad' && (
        <div className="card" style={{ maxWidth: '520px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
            <Key size={22} /> Cambiar Contraseña del Portal
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Actualizá tu clave de acceso personal para ingresar al sistema utilizando el DNI ({patient.dni}).
          </p>

          {passSuccess && (
            <div style={{ background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0', padding: '0.85rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
              <Check size={18} /> ¡Contraseña actualizada con éxito! Utilizá tu nueva clave en tu próximo ingreso.
            </div>
          )}

          {passError && (
            <div style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', padding: '0.85rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertCircle size={18} /> {passError}
            </div>
          )}

          <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div className="form-group">
              <label>Nueva Contraseña *</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                <input
                  type="password"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="Ingresá la nueva clave..."
                  required
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Confirmar Nueva Contraseña *</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                <input
                  type="password"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="Repetir la nueva clave..."
                  required
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ padding: '0.8rem', justifyContent: 'center', marginTop: '0.5rem' }}>
              <Check size={18} />
              <span>Guardar Nueva Contraseña</span>
            </button>
          </form>
        </div>
      )}

      {/* MODAL RESERVAR TURNO */}
      {showBookModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={22} color="var(--primary)" />
                <h2>Reservar Turno - Lic. Natalia González</h2>
              </div>
              <button className="icon-btn" onClick={() => setShowBookModal(false)}>
                <X size={20} />
              </button>
            </div>

            {bookingSuccessMsg ? (
              <div className="modal-body" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
                <CheckCircle2 size={48} color="var(--success)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>¡Solicitud de Reserva Enviada!</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                  El turno para el <strong>{bookDate}</strong> a las <strong>{selectedTimeSlot} hs</strong> fue registrado en estado pendiente. La profesional confirmará tu solicitud a la brevedad.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookAppointmentSubmit}>
                <div className="modal-body">
                  <div className="form-group">
                    <label>Paciente</label>
                    <input
                      type="text"
                      className="form-control"
                      value={`${patient.name} (${patient.tutor})`}
                      disabled
                      style={{ background: '#f8fafc', fontWeight: 600 }}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Seleccionar Fecha *</label>
                      <input
                        type="date"
                        className="form-control"
                        required
                        value={bookDate}
                        onChange={(e) => setBookDate(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label>Tipo de Sesión</label>
                      <select
                        className="form-control"
                        value={bookType}
                        onChange={(e) => setBookType(e.target.value)}
                      >
                        <option value="Tratamiento Psicopedagógico">Tratamiento Psicopedagógico</option>
                        <option value="Sesión de Evaluación">Sesión de Evaluación</option>
                        <option value="Orientación a Padres">Orientación a Padres</option>
                        <option value="Técnicas de Estudio">Técnicas de Estudio</option>
                      </select>
                    </div>
                  </div>

                  {/* Availability Slots Grid */}
                  <div className="form-group">
                    <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Horarios Disponibles de la Profesional *</span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Fecha: {bookDate}
                      </span>
                    </label>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginTop: '0.2rem' }}>
                      {availableSlots.map(slot => (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.isAvailable}
                          onClick={() => setSelectedTimeSlot(slot.time)}
                          style={{
                            padding: '0.6rem',
                            borderRadius: 'var(--radius-sm)',
                            border: selectedTimeSlot === slot.time ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                            background: selectedTimeSlot === slot.time ? '#ecfeff' : slot.isAvailable ? 'white' : '#f1f5f9',
                            color: selectedTimeSlot === slot.time ? 'var(--primary)' : slot.isAvailable ? 'var(--text-main)' : 'var(--text-light)',
                            fontWeight: selectedTimeSlot === slot.time ? 800 : 600,
                            fontSize: '0.85rem',
                            cursor: slot.isAvailable ? 'pointer' : 'not-allowed',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.25rem',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          <Clock size={14} />
                          <span>{slot.time} hs</span>
                          {!slot.isAvailable && <span style={{ fontSize: '0.7rem' }}>(Ocupado)</span>}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Consulta o Motivo del Turno (Opcional)</label>
                    <textarea
                      className="form-control"
                      rows={2}
                      placeholder="Comentarios adicionales para la psicopedagoga..."
                      value={bookNotes}
                      onChange={(e) => setBookNotes(e.target.value)}
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setShowBookModal(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn-primary" disabled={!selectedTimeSlot}>
                    <Check size={16} />
                    <span>Confirmar Reserva de Turno</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* OFFICIAL ARCA FACTURA C VIEWER / PRINT MODAL FOR FAMILY */}
      {selectedFamilyFactura && (
        <FacturaCModal
          invoice={selectedFamilyFactura}
          settings={settings}
          onClose={() => setSelectedFamilyFactura(null)}
        />
      )}
    </div>
  );
};
