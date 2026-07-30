import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, User, Building, Sliders, Bell, Check } from 'lucide-react';

export const SettingsView = () => {
  const { settings, updateSettings } = useApp();
  const [formData, setFormData] = useState({ ...settings });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Configuración del Sistema</h1>
          <p className="page-subtitle">Perfil profesional, consultorio, preferencias y notificaciones</p>
        </div>
      </div>

      {savedSuccess && (
        <div style={{ background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
          <Check size={18} /> Configuración guardada correctamente.
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Perfil Profesional */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User size={20} color="var(--primary)" /> Perfil Profesional
          </h2>
          <div className="form-row">
            <div className="form-group">
              <label>Nombre y Apellido</label>
              <input
                type="text"
                className="form-control"
                value={formData.professionalName}
                onChange={(e) => setFormData({ ...formData, professionalName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Especialidad</label>
              <input
                type="text"
                className="form-control"
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>Matrícula Nacional / Provincial</label>
            <input
              type="text"
              className="form-control"
              value={formData.nationalRegistration}
              onChange={(e) => setFormData({ ...formData, nationalRegistration: e.target.value })}
            />
          </div>
        </div>

        {/* Datos del Consultorio */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Building size={20} color="var(--secondary)" /> Datos del Consultorio
          </h2>
          <div className="form-group">
            <label>Dirección del Consultorio</label>
            <input
              type="text"
              className="form-control"
              value={formData.clinicAddress}
              onChange={(e) => setFormData({ ...formData, clinicAddress: e.target.value })}
            />
          </div>

          <div className="form-row" style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label>Teléfono de Contacto</label>
              <input
                type="text"
                className="form-control"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email de Contacto</label>
              <input
                type="email"
                className="form-control"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Preferencias */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sliders size={20} color="var(--primary)" /> Preferencias del Sistema
          </h2>
          <div className="form-row">
            <div className="form-group">
              <label>Duración default de sesión (minutos)</label>
              <select
                className="form-control"
                value={formData.sessionDuration}
                onChange={(e) => setFormData({ ...formData, sessionDuration: parseInt(e.target.value) })}
              >
                <option value={30}>30 minutos</option>
                <option value={45}>45 minutos</option>
                <option value={60}>60 minutos</option>
              </select>
            </div>
            <div className="form-group">
              <label>Moneda de facturación</label>
              <input
                type="text"
                className="form-control"
                value={formData.currency}
                disabled
              />
            </div>
          </div>
        </div>

        {/* Notificaciones */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={20} color="var(--warning)" /> Notificaciones y Canales
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={formData.whatsappNotifications}
                onChange={(e) => setFormData({ ...formData, whatsappNotifications: e.target.checked })}
              />
              <span style={{ fontWeight: 600 }}>Notificaciones automáticas por WhatsApp a familias</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={formData.paymentAlerts}
                onChange={(e) => setFormData({ ...formData, paymentAlerts: e.target.checked })}
              />
              <span style={{ fontWeight: 600 }}>Alertas de cobros pendientes y vencimientos de autorizaciones</span>
            </label>
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ width: 'fit-content', padding: '0.85rem 2rem' }}>
          <Check size={18} />
          <span>Guardar Configuración</span>
        </button>
      </form>
    </div>
  );
};
