import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, Upload, Eye, EyeOff, Download, Plus, X } from 'lucide-react';

export const DocumentsView = () => {
  const { documents, addDocument, toggleDocumentFamilyShare, patients } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);

  const [newDoc, setNewDoc] = useState({
    patientId: patients[0]?.id || '',
    title: '',
    category: 'Informe',
    fileSize: '1.2 MB',
    sharedWithFamily: true
  });

  const handleUpload = (e) => {
    e.preventDefault();
    const patObj = patients.find(p => p.id === newDoc.patientId);
    addDocument({
      ...newDoc,
      patientName: patObj ? patObj.name : 'Paciente'
    });
    setShowAddModal(false);
    setNewDoc({
      patientId: patients[0]?.id || '',
      title: '',
      category: 'Informe',
      fileSize: '1.2 MB',
      sharedWithFamily: true
    });
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Gestión de Documentos</h1>
          <p className="page-subtitle">Informes psicopedagógicos, evaluaciones y control de visibilidad familiar</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Upload size={18} />
          <span>+ Subir documento</span>
        </button>
      </div>

      {/* Documents Grid / Table */}
      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Documento</th>
              <th>Paciente</th>
              <th>Categoría</th>
              <th>Fecha de carga</th>
              <th>Tamaño</th>
              <th>Visibilidad Portal Familias</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <FileText size={20} color="var(--primary)" />
                    <span style={{ fontWeight: 700 }}>{doc.title}</span>
                  </div>
                </td>
                <td style={{ fontWeight: 600 }}>{doc.patientName}</td>
                <td>
                  <span className="badge badge-info">{doc.category}</span>
                </td>
                <td>{doc.uploadDate}</td>
                <td style={{ color: 'var(--text-muted)' }}>{doc.fileSize}</td>
                <td>
                  <button
                    onClick={() => toggleDocumentFamilyShare(doc.id)}
                    style={{
                      border: 'none',
                      background: doc.sharedWithFamily ? '#ecfdf5' : '#f1f5f9',
                      color: doc.sharedWithFamily ? '#047857' : '#64748b',
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-full)',
                      fontWeight: 600,
                      fontSize: '0.78rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    {doc.sharedWithFamily ? <Eye size={14} /> : <EyeOff size={14} />}
                    <span>{doc.sharedWithFamily ? 'Visible para la familia' : 'Solo profesional'}</span>
                  </button>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button className="btn-secondary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}>
                    <Download size={14} /> Descargar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal "+ Subir Documento" */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>+ Subir Nuevo Documento</h2>
              <button className="icon-btn" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleUpload}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Título del Documento *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ej. Informe Diagnóstico 2026"
                    required
                    value={newDoc.title}
                    onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Paciente Asignado *</label>
                    <select
                      className="form-control"
                      value={newDoc.patientId}
                      onChange={(e) => setNewDoc({ ...newDoc, patientId: e.target.value })}
                    >
                      {patients.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Categoría</label>
                    <select
                      className="form-control"
                      value={newDoc.category}
                      onChange={(e) => setNewDoc({ ...newDoc, category: e.target.value })}
                    >
                      <option value="Informe">Informe Psicopedagógico</option>
                      <option value="Evaluación">Evaluación Neurocognitiva</option>
                      <option value="Consentimiento">Consentimiento Informado</option>
                      <option value="Escuela">Sugerencias para Escuela</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={newDoc.sharedWithFamily}
                      onChange={(e) => setNewDoc({ ...newDoc, sharedWithFamily: e.target.checked })}
                    />
                    <span>Hacer visible este archivo en el Portal de la Familia</span>
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Cargar Documento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
