import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialPatients,
  initialAppointments,
  initialSessions,
  initialPayments,
  initialHealthInsurances,
  initialMessages,
  initialNotifications,
  initialDocuments,
  initialSchools,
  initialSettings
} from '../data/initialData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Navigation & Role State
  const [currentRole, setCurrentRole] = useState('login'); // Start on Login view
  const [activeModule, setActiveModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeFamilyPatientId, setActiveFamilyPatientId] = useState(null);

  // Entities State
  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem('bruneo_patients_v2');
    return saved ? JSON.parse(saved) : initialPatients;
  });

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('bruneo_appointments_v2');
    return saved ? JSON.parse(saved) : initialAppointments;
  });

  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('bruneo_sessions_v2');
    return saved ? JSON.parse(saved) : initialSessions;
  });

  const [payments, setPayments] = useState(() => {
    const saved = localStorage.getItem('bruneo_payments_v2');
    return saved ? JSON.parse(saved) : initialPayments;
  });

  const [healthInsurances, setHealthInsurances] = useState(() => {
    const saved = localStorage.getItem('bruneo_health_insurances_v2');
    return saved ? JSON.parse(saved) : initialHealthInsurances;
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('bruneo_messages_v2');
    return saved ? JSON.parse(saved) : initialMessages;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('bruneo_notifications_v2');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [documents, setDocuments] = useState(() => {
    const saved = localStorage.getItem('bruneo_documents_v2');
    return saved ? JSON.parse(saved) : initialDocuments;
  });

  const [schools, setSchools] = useState(() => {
    const saved = localStorage.getItem('bruneo_schools_v2');
    return saved ? JSON.parse(saved) : initialSchools;
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('bruneo_settings_v2');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  // LocalStorage Persist
  useEffect(() => { localStorage.setItem('bruneo_patients_v2', JSON.stringify(patients)); }, [patients]);
  useEffect(() => { localStorage.setItem('bruneo_appointments_v2', JSON.stringify(appointments)); }, [appointments]);
  useEffect(() => { localStorage.setItem('bruneo_sessions_v2', JSON.stringify(sessions)); }, [sessions]);
  useEffect(() => { localStorage.setItem('bruneo_payments_v2', JSON.stringify(payments)); }, [payments]);
  useEffect(() => { localStorage.setItem('bruneo_health_insurances_v2', JSON.stringify(healthInsurances)); }, [healthInsurances]);
  useEffect(() => { localStorage.setItem('bruneo_messages_v2', JSON.stringify(messages)); }, [messages]);
  useEffect(() => { localStorage.setItem('bruneo_notifications_v2', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('bruneo_documents_v2', JSON.stringify(documents)); }, [documents]);
  useEffect(() => { localStorage.setItem('bruneo_schools_v2', JSON.stringify(schools)); }, [schools]);
  useEffect(() => { localStorage.setItem('bruneo_settings_v2', JSON.stringify(settings)); }, [settings]);

  // Handler functions
  const addPatient = (newPat) => {
    const patientObj = {
      ...newPat,
      id: `pat-${Date.now()}`,
      dni: newPat.dni ? newPat.dni.trim() : `DNI-${Date.now().toString().slice(-6)}`,
      familyPassword: newPat.dni ? newPat.dni.trim() : `DNI-${Date.now().toString().slice(-6)}`, // Default password = DNI
      createdDate: new Date().toISOString().split('T')[0],
      status: 'activo',
      paymentStatus: newPat.paymentStatus || 'al_dia',
      avatar: newPat.avatar || 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?auto=format&fit=crop&q=80&w=200'
    };
    setPatients(prev => [patientObj, ...prev]);

    // Automatically update health insurance active patients count
    if (newPat.healthInsuranceName) {
      setHealthInsurances(prev => prev.map(os => 
        os.name === newPat.healthInsuranceName ? { ...os, activePatientsCount: os.activePatientsCount + 1 } : os
      ));
    }
  };

  const updatePatient = (id, updatedFields) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...updatedFields } : p));
  };

  const updateFamilyPassword = (patientId, newPassword) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, familyPassword: newPassword } : p));
  };

  const addAppointment = (newApt) => {
    const aptObj = {
      ...newApt,
      id: `apt-${Date.now()}`,
      status: newApt.status || 'confirmado'
    };
    setAppointments(prev => [aptObj, ...prev]);
  };

  const updateAppointmentStatus = (id, status) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const addSession = (newSes) => {
    const sesObj = {
      ...newSes,
      id: `ses-${Date.now()}`,
      paymentStatus: newSes.paymentStatus || 'pendiente'
    };
    setSessions(prev => [sesObj, ...prev]);
  };

  const confirmPayment = (paymentId) => {
    setPayments(prev => prev.map(p => {
      if (p.id === paymentId) {
        return { ...p, status: 'cobrado' };
      }
      return p;
    }));
  };

  const addPayment = (newPay) => {
    const payObj = {
      ...newPay,
      id: `pay-${Date.now()}`,
      status: newPay.status || 'pendiente'
    };
    setPayments(prev => [payObj, ...prev]);
  };

  const addHealthInsurance = (newOs) => {
    const osObj = {
      ...newOs,
      id: `os-${Date.now()}`,
      activePatientsCount: 0
    };
    setHealthInsurances(prev => [...prev, osObj]);
  };

  const toggleDocumentFamilyShare = (docId) => {
    setDocuments(prev => prev.map(d => d.id === docId ? { ...d, sharedWithFamily: !d.sharedWithFamily } : d));
  };

  const addDocument = (newDoc) => {
    const docObj = {
      ...newDoc,
      id: `doc-${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0]
    };
    setDocuments(prev => [docObj, ...prev]);
  };

  const sendMessage = (patientId, sender, senderName, text) => {
    const msgObj = {
      id: `msg-${Date.now()}`,
      patientId,
      sender,
      senderName,
      text,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setMessages(prev => [...prev, msgObj]);
  };

  const markNotificationRead = (notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const addSchool = (newSch) => {
    const schObj = {
      ...newSch,
      id: `sch-${Date.now()}`
    };
    setSchools(prev => [...prev, schObj]);
  };

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  // Auth helper methods
  const loginProfessional = (email, password) => {
    if (password === settings.password) {
      setCurrentRole('professional');
      setActiveModule('dashboard');
      return { success: true };
    }
    return { success: false, error: 'Contraseña incorrecta para el profesional.' };
  };

  const resetProfessionalPassword = (email, newPassword) => {
    setSettings(prev => ({ ...prev, password: newPassword }));
  };

  const loginFamily = (dni, password) => {
    const pat = patients.find(p => p.dni && p.dni.trim() === dni.trim());
    if (!pat) {
      return { success: false, error: 'No se encontró ningún paciente registrado con ese DNI.' };
    }
    const validPassword = pat.familyPassword || pat.dni;
    if (password.trim() === validPassword.trim()) {
      setActiveFamilyPatientId(pat.id);
      setCurrentRole('family');
      return { success: true, patient: pat };
    }
    return { success: false, error: 'Contraseña incorrecta para la familia del paciente.' };
  };

  const logout = () => {
    setCurrentRole('login');
    setActiveFamilyPatientId(null);
  };

  const resetAllData = () => {
    setPatients([]);
    setAppointments([]);
    setSessions([]);
    setPayments([]);
    setMessages([]);
    setNotifications([]);
    setDocuments([]);
    setSchools([]);
    localStorage.clear();
  };

  return (
    <AppContext.Provider value={{
      currentRole,
      setCurrentRole,
      activeModule,
      setActiveModule,
      sidebarOpen,
      setSidebarOpen,
      activeFamilyPatientId,
      setActiveFamilyPatientId,
      patients,
      addPatient,
      updatePatient,
      updateFamilyPassword,
      appointments,
      addAppointment,
      updateAppointmentStatus,
      sessions,
      addSession,
      payments,
      addPayment,
      confirmPayment,
      healthInsurances,
      addHealthInsurance,
      messages,
      sendMessage,
      notifications,
      markNotificationRead,
      documents,
      addDocument,
      toggleDocumentFamilyShare,
      schools,
      addSchool,
      settings,
      updateSettings,
      loginProfessional,
      resetProfessionalPassword,
      loginFamily,
      logout,
      resetAllData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
