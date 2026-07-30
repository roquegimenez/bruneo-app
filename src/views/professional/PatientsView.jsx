import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Search,
  Plus,
  Filter,
  Eye,
  Edit,
  Phone,
  Mail,
  GraduationCap,
  FileText,
  CreditCard,
  X,
  Check,
  IdCard
} from 'lucide-react';

export const PatientsView = () => {
  const { patients, addPatient, updatePatient, healthInsurances, sessions, payments } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterOS, setFilterOS] = useState('all');
  const [filterPayment, setFilterPayment] = useState('all');

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null); // for detail drawer / sheet
  const [isEditing, setIsEditing] = useState(false);

  // New patient form state
  const [formData, setFormData] = useState({
    name: '',
    dni: '',
    age: '',
    birthDate: '',
    tutor: '',
    phone: '',
    email: '',
    healthInsuranceId: healthInsurances[0]?.id || 'os-1',
    healthInsuranceName: healthInsurances[0]?.name || 'OSDE',
    affiliateNumber: '',
    school: '',
    grade: '',
    teacher: '',
    diagnosis: '',
    notes: ''
  });

  // Filtered patients
  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (p.dni && p.dni.includes(searchTerm)) ||
                          p.tutor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.school.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOS = filterOS === 'all' || p.healthInsuranceName === filterOS;
    const matchesPayment = filterPayment === 'all' || p.paymentStatus === filterPayment;

    return matchesSearch && matchesOS && matchesPayment;
  });

  const handleCreatePatient = (e) => {
    e.preventDefault();
    const osObj = healthInsurances.find(h => h.id === formData.healthInsuranceId);
    addPatient({
      ...formData,
      healthInsuranceName: osObj ? osObj.name : formData.healthInsuranceName,
      age: parseInt(formData.age) || 8
    });
    setShowAddModal(false);
    setFormData({
      name: '', dni: '', age: '', birthDate: '', tutor: '', phone: '', email: '',
      healthInsuranceId: healthInsurances[0]?.id || 'os-1', healthInsuranceName: healthInsurances[0]?.name || 'OSDE', affiliateNumber: '',
      school: '', grade: '', teacher: '', diagnosis: '', notes: ''
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (selectedPatient) {
      updatePatient(selectedPatient.id, selectedPatient);
      setIsEditing(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Gestión de Pacientes</h1>
          <p className="page-subtitle">Listado completo, fichas clínicas y credenciales de acceso para familias</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          <span>+ Nuevo paciente</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px 200px', gap: '1rem' }}>
          <div className="search-box" style={{ width: '100%' }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Buscar por paciente, DNI, tutor o escuela..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="form-control"
            value={filterOS}
            onChange={(e) => setFilterOS(e.target.value)}
          >
            <option value="all">Todas las Obras Sociales</option>
            {healthInsurances.map(os => (
              <option key={os.id} value={os.name}>{os.name}</option>
            ))}
          </select>

          <select
            className="form-control"
            value={filterPayment}
            onChange={(e) => setFilterPayment(e.target.value)}
          >
            <option value="all">Todos los Estados de Pago</option>
            <option value="al_dia">Al día</option>
            <option value="pendiente">Pendiente</option>
          </select>
        </div>
      </div>

      {/* Patients Table */}
      <div className="table-container">
        {filteredPatients.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1.5rem', color: 'var(--text-muted)' }}>
            <Users size={40} style={{ margin: '0 auto 1rem', opacity: 0.4 }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>No hay pacientes registrados aún</h3>
            <p style={{ fontSize: '0.9rem', marginTop: '0.2rem' }}>Hacé click en "+ Nuevo paciente" para cargar el primer paciente.</p>
          </div>
        ) : (
          <table className="custom-table">
            <thead>
              <tr>
                <th>Paciente</th>
                <th>DNI (Usuario Portal)</th>
                <th>Edad / Tutor</th>
                <th>Obra Social</th>
                <th>Escuela & Grado</th>
                <th>Estado Pago</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <img
                        src={p.avatar}
                        alt={p.name}
                        style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{p.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Afiliado: {p.affiliateNumber || 'Sin N°'}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-neutral" style={{ fontWeight: 700, fontSize: '0.82rem' }}>
                      DNI {p.dni}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{p.tutor}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{p.age} años</div>
                  </td>
                  <td>
                    <span className="badge badge-info">{p.healthInsuranceName}</span>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{p.school || 'Sin especificar'}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{p.grade}</div>
                  </td>
                  <td>
                    <span className={`badge ${p.paymentStatus === 'al_dia' ? 'badge-success' : 'badge-warning'}`}>
                      {p.paymentStatus === 'al_dia' ? 'Al día' : 'Pendiente'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className="btn-secondary"
                      style={{ padding: '0.4rem 0.75rem', fontSize: '0.82rem', display: 'inline-flex' }}
                      onClick={() => { setSelectedPatient(p); setIsEditing(false); }}
                    >
                      <Eye size={14} />
                      <span>Ficha Clínica</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Patient Detail Drawer Sheet */}
      {selectedPatient && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '780px' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img
                  src={selectedPatient.avatar}
                  alt={selectedPatient.name}
                  style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <h2>{selectedPatient.name}</h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    DNI: <strong>{selectedPatient.dni}</strong> • Ficha integral psicopedagógica
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  className="btn-secondary"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <Edit size={16} />
                  <span>{isEditing ? 'Cancelar edición' : 'Editar'}</span>
                </button>
                <button className="icon-btn" onClick={() => setSelectedPatient(null)}>
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="modal-body">
              {isEditing ? (
                <form onSubmit={handleSaveEdit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Nombre del paciente</label>
                      <input
                        type="text"
                        className="form-control"
                        value={selectedPatient.name}
                        onChange={(e) => setSelectedPatient({ ...selectedPatient, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>DNI del Paciente</label>
                      <input
                        type="text"
                        className="form-control"
                        value={selectedPatient.dni}
                        onChange={(e) => setSelectedPatient({ ...selectedPatient, dni: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Tutor a cargo</label>
                      <input
                        type="text"
                        className="form-control"
                        value={selectedPatient.tutor}
                        onChange={(e) => setSelectedPatient({ ...selectedPatient, tutor: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Teléfono</label>
                      <input
                        type="text"
                        className="form-control"
                        value={selectedPatient.phone}
                        onChange={(e) => setSelectedPatient({ ...selectedPatient, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Diagnóstico / Motivo de consulta</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      value={selectedPatient.diagnosis}
                      onChange={(e) => setSelectedPatient({ ...selectedPatient, diagnosis: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: 'fit-content', alignSelf: 'flex-end' }}>
                    <Check size={16} />
                    <span>Guardar Cambios</span>
                  </button>
                </form>
              ) : (
                <>
                  {/* Personal & Credential Box */}
                  <div style={{ background: '#eef2ff', border: '1px solid #c7d2fe', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 700, color: '#3730a3', fontSize: '0.92rem' }}>🔑 Credenciales para Portal de Familias</div>
                      <div style={{ fontSize: '0.85rem', color: '#4338ca', marginTop: '0.2rem' }}>
                        Usuario: <strong>{selectedPatient.dni}</strong> • Contraseña: <strong>{selectedPatient.familyPassword || selectedPatient.dni}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Personal & Tutor Info */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', background: '#f8fafc', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>TUTOR RESPONSABLE</div>
                      <div style={{ fontWeight: 700, fontSize: '1rem' }}>{selectedPatient.tutor}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', marginTop: '0.3rem', color: 'var(--text-muted)' }}>
                        <Phone size={14} /> {selectedPatient.phone || 'Sin registrar'}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', marginTop: '0.2rem', color: 'var(--text-muted)' }}>
                        <Mail size={14} /> {selectedPatient.email || 'Sin registrar'}
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>COBERTURA Y ESCUELA</div>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem' }}>
                        <span className="badge badge-info">{selectedPatient.healthInsuranceName}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', marginTop: '0.5rem', color: 'var(--text-main)', fontWeight: 600 }}>
                        <GraduationCap size={16} color="var(--primary)" /> {selectedPatient.school || 'Sin escuela registrada'} ({selectedPatient.grade || 'N/A'})
                      </div>
                    </div>
                  </div>

                  {/* Diagnosis */}
                  <div>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.4rem' }}>Diagnóstico & Cuadro Clínico</h3>
                    <p style={{ background: '#ecfeff', padding: '0.85rem', borderRadius: 'var(--radius-sm)', borderLeft: '4px solid var(--primary)', fontSize: '0.9rem', color: '#0891b2' }}>
                      {selectedPatient.diagnosis || 'Sin motivo de consulta/diagnóstico registrado.'}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal "+ Nuevo Paciente" */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>+ Registrar Nuevo Paciente</h2>
              <button className="icon-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreatePatient}>
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>Nombre Completo del Paciente *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ej. Lucas Gómez"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>DNI del Paciente (Usuario Portal) *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ej. 48991203"
                      required
                      value={formData.dni}
                      onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Edad *</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Ej. 9"
                      required
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Tutor Responsable *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ej. María Rosa Gómez (Madre)"
                      required
                      value={formData.tutor}
                      onChange={(e) => setFormData({ ...formData, tutor: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Teléfono de Contacto</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="+54 9 11 ..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email del Tutor</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="tutor@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Obra Social</label>
                    <select
                      className="form-control"
                      value={formData.healthInsuranceId}
                      onChange={(e) => setFormData({ ...formData, healthInsuranceId: e.target.value })}
                    >
                      {healthInsurances.map(os => (
                        <option key={os.id} value={os.id}>{os.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>N° Afiliado</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="310-99210-2"
                      value={formData.affiliateNumber}
                      onChange={(e) => setFormData({ ...formData, affiliateNumber: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Escuela</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Colegio..."
                      value={formData.school}
                      onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Grado / Año</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="4° Grado B"
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Diagnóstico / Motivo de Consulta</label>
                  <textarea
                    className="form-control"
                    rows={2}
                    placeholder="Descripción del motivo de consulta..."
                    value={formData.diagnosis}
                    onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar Paciente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
