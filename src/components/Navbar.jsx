import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Menu, Search, Bell, LogOut, User, Sparkles, CheckCircle2 } from 'lucide-react';

export const Navbar = () => {
  const {
    sidebarOpen,
    setSidebarOpen,
    notifications,
    markNotificationRead,
    settings,
    logout,
    currentRole,
    setCurrentRole,
    setActiveModule
  } = useApp();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="icon-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          title="Menú lateral (☰)"
        >
          <Menu size={22} />
        </button>

        <div className="brand-logo" onClick={() => setActiveModule('dashboard')} style={{ cursor: 'pointer' }}>
          <Sparkles size={24} />
          <span>Bruneo</span>
        </div>

        {currentRole === 'professional' && (
          <div className="search-box">
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Buscar paciente, turno, OS..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        )}
      </div>

      <div className="navbar-right">
        {currentRole === 'professional' && (
          <div className="notif-badge">
            <button
              className="icon-btn"
              onClick={() => {
                setShowNotifMenu(!showNotifMenu);
                setShowProfileMenu(false);
              }}
              title="Notificaciones"
            >
              <Bell size={20} />
              {unreadCount > 0 && <span className="notif-dot" />}
            </button>

            {showNotifMenu && (
              <div className="profile-dropdown" style={{ width: '320px', right: 0 }}>
                <div style={{ padding: '0.65rem 0.85rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Notificaciones</span>
                  <span className="badge badge-info">{unreadCount} nuevas</span>
                </div>
                <div style={{ maxHeight: '280px', overflowY: 'auto' }}>
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      style={{
                        padding: '0.65rem 0.85rem',
                        borderBottom: '1px solid #f1f5f9',
                        background: n.read ? 'white' : '#f0fdf4',
                        cursor: 'pointer',
                        fontSize: '0.83rem'
                      }}
                    >
                      <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{n.title}</div>
                      <div style={{ color: 'var(--text-muted)', marginTop: '0.15rem' }}>{n.description}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-light)', marginTop: '0.2rem' }}>{n.date}</div>
                    </div>
                  ))}
                </div>
                <button
                  className="dropdown-item"
                  onClick={() => {
                    setActiveModule('messages');
                    setShowNotifMenu(false);
                  }}
                  style={{ textAlign: 'center', justifyContent: 'center', color: 'var(--primary)', fontWeight: 600 }}
                >
                  Ver centro de mensajes
                </button>
              </div>
            )}
          </div>
        )}

        {/* User Profile / Initials Menu */}
        <div className="user-profile-menu">
          <div
            className="profile-chip"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifMenu(false);
            }}
          >
            <div className="avatar-initials">
              {currentRole === 'professional' ? 'NG' : 'FB'}
            </div>
            <div className="user-info">
              <span className="user-name">
                {currentRole === 'professional' ? settings.professionalName : 'Familia Benítez'}
              </span>
              <span className="user-role">
                {currentRole === 'professional' ? 'Psicopedagoga' : 'Portal de Familias'}
              </span>
            </div>
          </div>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <div style={{ padding: '0.65rem 0.85rem', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  {currentRole === 'professional' ? settings.professionalName : 'Familia Benítez (Mateo)'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {currentRole === 'professional' ? settings.nationalRegistration : 'Atención Psicopedagógica'}
                </div>
              </div>

              {currentRole === 'professional' && (
                <button
                  className="dropdown-item"
                  onClick={() => {
                    setActiveModule('settings');
                    setShowProfileMenu(false);
                  }}
                >
                  <User size={16} />
                  <span>Perfil y Ajustes</span>
                </button>
              )}

              <button
                className="dropdown-item"
                onClick={() => {
                  setCurrentRole(currentRole === 'professional' ? 'family' : 'professional');
                  setShowProfileMenu(false);
                }}
              >
                <CheckCircle2 size={16} />
                <span>Cambiar a {currentRole === 'professional' ? 'Portal Familias' : 'Panel Profesional'}</span>
              </button>

              <button
                className="dropdown-item danger"
                onClick={() => {
                  logout();
                  setShowProfileMenu(false);
                }}
              >
                <LogOut size={16} />
                <span>Cerrar sesión</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
