import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { GraduationCap, Phone, Mail, CheckCircle, Plus, X, BookOpen } from 'lucide-react';

export const SchoolsView = () => {
  const { schools, addSchool, patients } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);

  const [newSch, setNewSch] = useState({
    patientId: patients[0]?.id || '',
    schoolName: '',
    address: '',
    grade: '3° Grado A',
    mainTeacher: '',
    counselor: '',
    phone: '',
    email: '',
    indications: ''
  });

  const handleCreateSchool = (e) => {
    e.preventDefault();
    const patObj = patients.find(p => p.id === newSch.patientId);
    addSchool({
      ...newSch,
      patientName: patObj ? patObj.name : 'Paciente',
      indications: newSch.indications.split('\n').filter(i => i.trim().length > 0),
      lastContactDate: new Date().toISOString().split('T')[0]
    });
    setShowAddModal(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Contexto Educativo y Escuelas</h1>
          <p className="page-subtitle">Registro de escuelas, contacto con docentes y pautas psicopedagógicas institucionales</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          <span>+ Registrar Escuela</span>
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {schools.map((sch) => (
          <div key={sch.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <GraduationCap size={24} color="var(--primary)" />
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{sch.schoolName}</h2>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Paciente: <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{sch.patientName}</span> ({sch.grade})
                </div>
              </div>
              <span className="badge badge-neutral">Contacto: {sch.lastContactDate}</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem', color: 'var(--text-main)' }}>Docente & Equipo Directivo</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{sch.mainTeacher}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>Gabinete: {sch.counselor}</div>
              </div>

              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem', color: 'var(--text-main)' }}>Canales de Comunicación</div>
                <div style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
                  <Phone size={14} /> {sch.phone}
                </div>
                <div style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  <Mail size={14} /> {sch.email}
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <BookOpen size={16} color="var(--primary)" /> Indicaciones y Adecuaciones dadas a la Institución
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {sch.indications.map((ind, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-main)', background: '#ecfeff', padding: '0.5rem 0.85rem', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--primary)' }}>
                    <CheckCircle size={14} color="var(--primary)" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Modal "+ Registrar Escuela" */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>+ Vincular Escuela a Paciente</h2>
              <button className="icon-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateSchool}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Paciente *</label>
                  <select
                    className="form-control"
                    value={newSch.patientId}
                    onChange={(e) => setNewSch({ ...newSch, patientId: e.target.value })}
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Nombre de la Escuela *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Colegio..."
                      required
                      value={newSch.schoolName}
                      onChange={(e) => setNewSch({ ...newSch, schoolName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Grado / División</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="3° Grado A"
                      value={newSch.grade}
                      onChange={(e) => setNewSch({ ...newSch, grade: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Docente a Cargo</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Prof. Laura Gómez"
                      value={newSch.mainTeacher}
                      onChange={(e) => setNewSch({ ...newSch, mainTeacher: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Gabinete / EOE</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Lic. Claudia Fernández"
                      value={newSch.counselor}
                      onChange={(e) => setNewSch({ ...newSch, counselor: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Indicaciones (Una por línea)</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    placeholder="Otorgar 15 min adicionales en evaluaciones escritas&#10;Ubicación en primeros bancos..."
                    value={newSch.indications}
                    onChange={(e) => setNewSch({ ...newSch, indications: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar Escuela
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
