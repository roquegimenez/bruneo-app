import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LoginView } from './views/LoginView';

// Professional Module Views
import { DashboardView } from './views/professional/DashboardView';
import { PatientsView } from './views/professional/PatientsView';
import { AgendaView } from './views/professional/AgendaView';
import { SessionsView } from './views/professional/SessionsView';
import { BillingView } from './views/professional/BillingView';
import { HealthInsuranceView } from './views/professional/HealthInsuranceView';
import { ReportsView } from './views/professional/ReportsView';
import { MessagesView } from './views/professional/MessagesView';
import { DocumentsView } from './views/professional/DocumentsView';
import { SchoolsView } from './views/professional/SchoolsView';
import { SettingsView } from './views/professional/SettingsView';

// Family View
import { FamilyPortalView } from './views/family/FamilyPortalView';

import './styles/theme.css';

const MainLayout = () => {
  const { currentRole, activeModule, sidebarOpen, setSidebarOpen } = useApp();

  if (currentRole === 'login') {
    return <LoginView />;
  }

  const renderModuleContent = () => {
    switch (activeModule) {
      case 'dashboard':
        return <DashboardView />;
      case 'patients':
        return <PatientsView />;
      case 'agenda':
        return <AgendaView />;
      case 'sessions':
        return <SessionsView />;
      case 'billing':
        return <BillingView />;
      case 'health_insurance':
        return <HealthInsuranceView />;
      case 'reports':
        return <ReportsView />;
      case 'messages':
        return <MessagesView />;
      case 'documents':
        return <DocumentsView />;
      case 'schools':
        return <SchoolsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="app-container">
      {/* Mobile Drawer Backdrop */}
      {currentRole === 'professional' && sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          style={{
            display: 'none', // Shown via CSS media query on small screens
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(15, 23, 42, 0.4)',
            backdropFilter: 'blur(2px)',
            zIndex: 25
          }}
        />
      )}

      {currentRole === 'professional' && <Sidebar />}
      
      <div className="main-wrapper">
        <Navbar />
        
        <main className="content-area">
          {currentRole === 'professional' ? (
            renderModuleContent()
          ) : (
            <FamilyPortalView />
          )}
        </main>
      </div>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
