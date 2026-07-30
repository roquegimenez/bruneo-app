import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldAlert, Plus, Phone, Mail, FileText, CheckCircle2, AlertCircle, X } from 'lucide-react';

export const HealthInsuranceView = () => {
  const { healthInsurances, addHealthInsurance } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    plan: '',
    tariffPerSession: 20000,
    authorizationRequired: true,
    authStatus: 'Vigente',
    contactPhone: '',
    email: ''
  });

  const handleCreateOS = (e) => {
    e.preventDefault();
    addHealthInsurance({
      ...formData,
      tariffPerSession: parseInt(formData.tariffPerSession) || 20000
    });
    setShowAddModal(false);
    setFormData({
      name: '', plan: '', tariffPerSession: 20000, authorizationRequired: true, authStatus: 'Vigente', contactPhone: '', email: ''
    });
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Gestión de Obras Sociales</h1>
          <p className="page-subtitle">Aranceles por sesión, autorizaciones y convenios</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          <span>+ Agregar Obra Social</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {healthInsurances.map((os) => (
          <div key={os.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.85rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)' }}>{os.name}</h3>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Planes: {os.plan}</div>
                </div>
                <span className="badge badge-info">{os.activePatientsCount} pacientes</span>
              </div>

              <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>ARANCEL POR SESIÓN</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  ${os.tariffPerSession.toLocaleString('es-AR')}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
                  <FileText size={16} />
                  <span>Autorización: </span>
                  <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{os.authStatus}</span>
                </div>
                {os.contactPhone !== '-' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
                    <Phone size={16} /> <span>{os.contactPhone}</span>
                  </div>
                )}
                {os.email !== '-' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
                    <Mail size={16} /> <span>{os.email}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal "+ Nueva Obra Social" */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>+ Registrar Obra Social</h2>
              <button className="icon-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateOS}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Nombre de la Cobertura *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ej. Medifé"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Planes cubiertos</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Plata / Oro"
                      value={formData.plan}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Arancel por sesión ($)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={formData.tariffPerSession}
                      onChange={(e) => setFormData({ ...formData, tariffPerSession: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Estado de Autorización</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Vigente / Requiere orden previa"
                    value={formData.authStatus}
                    onChange={(e) => setFormData({ ...formData, authStatus: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Teléfono de prestadores</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="0810-..."
                      value={formData.contactPhone}
                      onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email de contacto</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="prestadores@..."
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar Obra Social
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
