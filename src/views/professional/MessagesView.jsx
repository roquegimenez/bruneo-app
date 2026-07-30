import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MessageSquare, Bell, Send, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

export const MessagesView = () => {
  const { patients, messages, sendMessage, notifications, markNotificationRead } = useApp();

  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'notifications'
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || 'pat-1');
  const [inputText, setInputText] = useState('');

  const selectedPatient = patients.find(p => p.id === selectedPatientId);
  const activeMessages = messages.filter(m => m.patientId === selectedPatientId);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(selectedPatientId, 'professional', 'Lic. Natalia González', inputText);
    setInputText('');
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Mensajes y Alertas</h1>
          <p className="page-subtitle">Comunicación fluida con las familias y centro de avisos</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
        <button
          className={`family-tab ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          <MessageSquare size={18} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: 'middle' }} />
          Chat directo con Familias
        </button>

        <button
          className={`family-tab ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          <Bell size={18} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: 'middle' }} />
          Centro de Notificaciones
        </button>
      </div>

      {activeTab === 'chat' ? (
        <div className="chat-container">
          {/* Patients List Sidebar */}
          <div className="chat-contacts">
            <div style={{ padding: '0.85rem 1rem', fontWeight: 700, fontSize: '0.88rem', borderBottom: '1px solid var(--border-color)', background: 'white' }}>
              Conversaciones Activas
            </div>
            {patients.map((pat) => (
              <div
                key={pat.id}
                className={`chat-contact-item ${pat.id === selectedPatientId ? 'active' : ''}`}
                onClick={() => setSelectedPatientId(pat.id)}
              >
                <img
                  src={pat.avatar}
                  alt={pat.name}
                  style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{pat.tutor}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Paciente: {pat.name}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Chat History & Input */}
          <div className="chat-messages">
            <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border-color)', background: 'white', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <img
                src={selectedPatient?.avatar}
                alt={selectedPatient?.name}
                style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{selectedPatient?.tutor}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{selectedPatient?.phone} • {selectedPatient?.email}</div>
              </div>
            </div>

            <div className="chat-history">
              {activeMessages.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  Aún no hay mensajes. Iniciá la conversación escribiendo un mensaje abajo.
                </div>
              ) : (
                activeMessages.map((m) => (
                  <div key={m.id} className={`msg-bubble ${m.sender}`}>
                    <div style={{ fontWeight: 700, fontSize: '0.75rem', marginBottom: '0.2rem' }}>{m.senderName}</div>
                    <div>{m.text}</div>
                    <div className="msg-time">{m.timestamp}</div>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSend} className="chat-input-bar">
              <input
                type="text"
                className="form-control"
                placeholder="Escribí un mensaje para la familia..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <button type="submit" className="btn-primary">
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* Notifications Center Tab */
        <div className="card">
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.25rem' }}>Centro de Notificaciones y Recordatorios</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  background: n.read ? '#f8fafc' : '#ffffff',
                  boxShadow: n.read ? 'none' : 'var(--shadow-sm)',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  padding: '0.6rem',
                  borderRadius: '50%',
                  background: n.type === 'payment' ? 'var(--warning-bg)' : n.type === 'authorization' ? 'var(--danger-bg)' : 'var(--info-bg)',
                  color: n.type === 'payment' ? 'var(--warning)' : n.type === 'authorization' ? 'var(--danger)' : 'var(--info)'
                }}>
                  {n.type === 'payment' ? <AlertCircle size={20} /> : n.type === 'authorization' ? <AlertCircle size={20} /> : <Clock size={20} />}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{n.title}</div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{n.date}</span>
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    {n.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
