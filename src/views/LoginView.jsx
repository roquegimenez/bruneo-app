import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, User, Users, Lock, ArrowRight, ShieldCheck, Mail, Key, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';

export const LoginView = () => {
  const {
    loginProfessional,
    resetProfessionalPassword,
    loginFamily,
    settings,
    patients
  } = useApp();

  const [selectedUserType, setSelectedUserType] = useState('professional'); // 'professional' | 'family'
  
  // Professional State
  const [profEmail, setProfEmail] = useState(settings.email || 'lic.nataliagonzalez@bruneo.com.ar');
  const [profPassword, setProfPassword] = useState('');
  const [profError, setProfError] = useState('');

  // Password Recovery State
  const [isForgotView, setIsForgotView] = useState(false);
  const [resetEmailInput, setResetEmailInput] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  // Family Portal State
  const [familyDni, setFamilyDni] = useState('');
  const [familyPassword, setFamilyPassword] = useState('');
  const [familyError, setFamilyError] = useState('');

  const handleProfSubmit = (e) => {
    e.preventDefault();
    setProfError('');
    const res = loginProfessional(profEmail, profPassword);
    if (!res.success) {
      setProfError(res.error);
    }
  };

  const handleFamilySubmit = (e) => {
    e.preventDefault();
    setFamilyError('');
    if (!familyDni.trim()) {
      setFamilyError('Ingresá el DNI del paciente.');
      return;
    }
    const res = loginFamily(familyDni, familyPassword || familyDni);
    if (!res.success) {
      setFamilyError(res.error);
    }
  };

  const handleSendRecoveryEmail = (e) => {
    e.preventDefault();
    setResetSent(true);
  };

  const handleConfirmNewPassword = (e) => {
    e.preventDefault();
    if (!newPasswordInput.trim()) return;
    resetProfessionalPassword(resetEmailInput, newPasswordInput);
    setResetSuccess(true);
    setTimeout(() => {
      setIsForgotView(false);
      setResetSent(false);
      setResetSuccess(false);
      setProfPassword(newPasswordInput);
    }, 2000);
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0e7490 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      color: 'white'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(16px)',
        borderRadius: '24px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        width: '100%',
        maxWidth: '480px',
        padding: '2.5rem 2rem',
        color: '#0f172a'
      }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, #0e7490, #4f46e5)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: '0 10px 20px rgba(14, 116, 144, 0.3)',
            marginBottom: '0.85rem'
          }}>
            <Sparkles size={30} />
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', letterSpacing: '-0.02em', color: '#0f172a' }}>
            Bruneo App
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '0.2rem' }}>
            Sistema de Gestión para Consultorios de Psicopedagogía
          </p>
        </div>

        {/* FORGOT PASSWORD VIEW FOR PROFESSIONAL */}
        {isForgotView ? (
          <div>
            <button
              onClick={() => { setIsForgotView(false); setResetSent(false); }}
              style={{
                background: 'none', border: 'none', color: '#0e7490', fontWeight: 600, fontSize: '0.85rem',
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '1rem'
              }}
            >
              <ArrowLeft size={16} /> Volver a inicio de sesión
            </button>

            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.4rem' }}>
              Recuperar Contraseña
            </h2>
            <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '1.25rem' }}>
              Ingresá tu correo electrónico registrado y te enviaremos las instrucciones para restablecer tu clave.
            </p>

            {!resetSent ? (
              <form onSubmit={handleSendRecoveryEmail} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group">
                  <label>Correo Electrónico del Profesional</label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                    <input
                      type="email"
                      className="form-control"
                      style={{ paddingLeft: '2.5rem' }}
                      placeholder="lic.natalia@bruneo.com.ar"
                      required
                      value={resetEmailInput}
                      onChange={(e) => setResetEmailInput(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.8rem' }}>
                  <Mail size={18} />
                  <span>Enviar enlace de recuperación</span>
                </button>
              </form>
            ) : resetSuccess ? (
              <div style={{ background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0', padding: '1.25rem', borderRadius: '12px', textAlign: 'center', fontWeight: 600 }}>
                <CheckCircle2 size={32} style={{ margin: '0 auto 0.5rem' }} />
                Contraseña restablecida con éxito. Redirigiendo...
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ background: '#ecfeff', border: '1px solid #a5f3fc', color: '#0891b2', padding: '1rem', borderRadius: '12px', fontSize: '0.88rem' }}>
                  <div style={{ fontWeight: 700, marginBottom: '0.3rem' }}>📧 Correo enviado a: {resetEmailInput}</div>
                  <div>Se ha enviado un enlace seguro para restablecer tu clave.</div>
                  <div style={{ fontSize: '0.78rem', marginTop: '0.5rem', background: 'white', padding: '0.5rem', borderRadius: '6px', wordBreak: 'break-all' }}>
                    <strong>Simulación de Link:</strong> https://bruneo.app/reset-password?token=948210
                  </div>
                </div>

                <form onSubmit={handleConfirmNewPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Ingresar Nueva Contraseña *</label>
                    <div style={{ position: 'relative' }}>
                      <Key size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                      <input
                        type="password"
                        className="form-control"
                        style={{ paddingLeft: '2.5rem' }}
                        placeholder="Nueva contraseña..."
                        required
                        value={newPasswordInput}
                        onChange={(e) => setNewPasswordInput(e.target.value)}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.8rem' }}>
                    <span>Guardar Nueva Contraseña e Ingresar</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        ) : (
          /* STANDARD LOGIN TABS & FORMS */
          <>
            {/* User Role Selector Tabs */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              background: '#f1f5f9',
              borderRadius: '12px',
              padding: '4px',
              marginBottom: '1.5rem'
            }}>
              <button
                type="button"
                onClick={() => setSelectedUserType('professional')}
                style={{
                  padding: '0.65rem',
                  borderRadius: '9px',
                  border: 'none',
                  fontWeight: '600',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  background: selectedUserType === 'professional' ? 'white' : 'transparent',
                  color: selectedUserType === 'professional' ? '#0e7490' : '#64748b',
                  boxShadow: selectedUserType === 'professional' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                <User size={16} />
                <span>Profesional</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedUserType('family')}
                style={{
                  padding: '0.65rem',
                  borderRadius: '9px',
                  border: 'none',
                  fontWeight: '600',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  background: selectedUserType === 'family' ? 'white' : 'transparent',
                  color: selectedUserType === 'family' ? '#4f46e5' : '#64748b',
                  boxShadow: selectedUserType === 'family' ? '0 2px 4px rgba(0,0,0,0.06)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                <Users size={16} />
                <span>Portal Familias</span>
              </button>
            </div>

            {/* TAB 1: PROFESIONAL */}
            {selectedUserType === 'professional' ? (
              <form onSubmit={handleProfSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                {profError && (
                  <div style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', padding: '0.75rem 1rem', borderRadius: '10px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <AlertCircle size={16} /> {profError}
                  </div>
                )}

                <div className="form-group">
                  <label>Correo Electrónico del Profesional</label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                    <input
                      type="email"
                      className="form-control"
                      style={{ paddingLeft: '2.5rem' }}
                      value={profEmail}
                      onChange={(e) => setProfEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label>Contraseña</label>
                    <button
                      type="button"
                      onClick={() => { setIsForgotView(true); setResetEmailInput(profEmail); }}
                      style={{ background: 'none', border: 'none', color: '#0e7490', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <Lock size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                    <input
                      type="password"
                      className="form-control"
                      style={{ paddingLeft: '2.5rem' }}
                      placeholder="Contraseña..."
                      value={profPassword}
                      onChange={(e) => setProfPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '0.85rem',
                    fontSize: '1rem',
                    marginTop: '0.4rem',
                    background: 'linear-gradient(135deg, #0e7490, #0891b2)'
                  }}
                >
                  <span>Ingresar como Profesional</span>
                  <ArrowRight size={18} />
                </button>
              </form>
            ) : (
              /* TAB 2: PORTAL DE FAMILIAS (LOGIN POR DNI) */
              <form onSubmit={handleFamilySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                {familyError && (
                  <div style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', padding: '0.75rem 1rem', borderRadius: '10px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <AlertCircle size={16} /> {familyError}
                  </div>
                )}

                <div style={{ background: '#eef2ff', border: '1px solid #c7d2fe', padding: '0.85rem 1rem', borderRadius: '10px', fontSize: '0.82rem', color: '#3730a3' }}>
                  <strong>Acceso a Familias:</strong> Tu usuario es el <strong>DNI del Paciente</strong>. La contraseña inicial es exactamente igual a tu DNI.
                </div>

                <div className="form-group">
                  <label>DNI del Paciente (Usuario) *</label>
                  <div style={{ position: 'relative' }}>
                    <User size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                    <input
                      type="text"
                      className="form-control"
                      style={{ paddingLeft: '2.5rem' }}
                      placeholder="Ej. 48991203"
                      value={familyDni}
                      onChange={(e) => setFamilyDni(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Contraseña *</label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                    <input
                      type="password"
                      className="form-control"
                      style={{ paddingLeft: '2.5rem' }}
                      placeholder="Ingresá tu clave..."
                      value={familyPassword}
                      onChange={(e) => setFamilyPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '0.85rem',
                    fontSize: '1rem',
                    marginTop: '0.4rem',
                    background: 'linear-gradient(135deg, #4f46e5, #6366f1)'
                  }}
                >
                  <span>Ingresar al Portal de la Familia</span>
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </>
        )}

        <div style={{
          marginTop: '1.75rem',
          textAlign: 'center',
          fontSize: '0.78rem',
          color: '#94a3b8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.4rem'
        }}>
          <ShieldCheck size={16} />
          <span>Bruneo App v2.5 • Conexión protegida</span>
        </div>
      </div>
    </div>
  );
};
