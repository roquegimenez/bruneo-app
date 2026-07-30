import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  Users,
  Calendar,
  ClipboardList,
  Receipt,
  ShieldAlert,
  BarChart3,
  MessageSquare,
  FileText,
  GraduationCap,
  Settings,
  UserCheck
} from 'lucide-react';

export const Sidebar = () => {
  const { activeModule, setActiveModule, sidebarOpen, currentRole, setCurrentRole } = useApp();

  const menuItems = [
    { id: 'dashboard', label: 'Panel Principal', icon: LayoutDashboard },
    { id: 'patients', label: 'Pacientes', icon: Users },
    { id: 'agenda', label: 'Agenda', icon: Calendar },
    { id: 'sessions', label: 'Sesiones', icon: ClipboardList },
    { id: 'billing', label: 'Facturación', icon: Receipt },
    { id: 'health_insurance', label: 'Obras Sociales', icon: ShieldAlert },
    { id: 'reports', label: 'Reportes', icon: BarChart3 },
    { id: 'messages', label: 'Mensajes', icon: MessageSquare },
    { id: 'documents', label: 'Documentos', icon: FileText },
    { id: 'schools', label: 'Escuelas', icon: GraduationCap },
    { id: 'settings', label: 'Configuración', icon: Settings },
  ];

  if (currentRole !== 'professional') {
    return null; // Family portal has its own internal tabs
  }

  return (
    <aside className={`sidebar ${!sidebarOpen ? 'closed' : ''}`}>
      <div className="sidebar-header">
        <div style={{ fontWeight: 700, color: 'white', fontSize: sidebarOpen ? '1rem' : '0.8rem' }}>
          {sidebarOpen ? 'Menú Consultorio' : 'Bruneo'}
        </div>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActiveModule(item.id)}
              title={item.label}
            >
              <Icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button
          className="role-switch-btn"
          onClick={() => setCurrentRole('family')}
          title="Ver como Portal de Familias"
        >
          <UserCheck size={18} />
          {sidebarOpen && <span>Portal Familias</span>}
        </button>
      </div>
    </aside>
  );
};
