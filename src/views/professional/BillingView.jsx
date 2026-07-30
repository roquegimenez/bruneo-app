import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FacturaCModal } from '../../components/FacturaCModal';
import {
  Receipt,
  DollarSign,
  CreditCard,
  CheckCircle2,
  Clock,
  Eye,
  X,
  ShieldCheck,
  Check,
  Plus,
  FileText,
  Printer
} from 'lucide-react';

export const BillingView = () => {
  const { payments, addPayment, confirmPayment, patients, settings } = useApp();

  const [filterState, setFilterState] = useState('all');
  const [filterPatient, setFilterPatient] = useState('all');
  
  // Modals state
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [selectedFactura, setSelectedFactura] = useState(null); // Factura C viewer modal

  // New Invoice Form state
  const [issueForm, setIssueForm] = useState({
    patientId: patients[0]?.id || '',
    receptorName: patients[0]?.tutor || 'Consumidor Final',
    receptorDni: patients[0]?.dni ? `27-${patients[0].dni}-3` : '27-35910291-3',
    receptorAddress: 'CABA, Argentina',
    condicionVenta: 'Contado / Transferencia',
    periodoDesde: '2026-07-01',
    periodoHasta: '2026-07-31',
    concept: 'Tratamiento Psicopedagógico - 4 Sesiones Mensuales',
    quantity: 4,
    unitPrice: 18000,
    month: 'Julio 2026'
  });

  // Calculate financial metrics
  const totalCollected = payments.filter(p => p.status === 'cobrado').reduce((acc, p) => acc + p.totalAmount, 0);
  const totalPending = payments.filter(p => p.status === 'pendiente').reduce((acc, p) => acc + p.totalAmount, 0);
  const totalOSBilled = payments.reduce((acc, p) => acc + (p.osCoverage || 0), 0);
  const totalParticularBilled = payments.reduce((acc, p) => acc + (p.coinsurance || 0), 0);

  const filteredPayments = payments.filter(p => {
    const matchesState = filterState === 'all' || p.status === filterState;
    const matchesPatient = filterPatient === 'all' || p.patientId === filterPatient;
    return matchesState && matchesPatient;
  });

  const handlePatientChange = (patId) => {
    const pat = patients.find(p => p.id === patId);
    setIssueForm({
      ...issueForm,
      patientId: patId,
      receptorName: pat ? `${pat.tutor} (Familia de ${pat.name})` : 'Consumidor Final',
      receptorDni: pat?.dni ? `27-${pat.dni}-3` : '27-35910291-3'
    });
  };

  const handleIssueInvoiceSubmit = (e) => {
    e.preventDefault();
    const pat = patients.find(p => p.id === issueForm.patientId);
    const calculatedTotal = (parseInt(issueForm.quantity) || 1) * (parseInt(issueForm.unitPrice) || 18000);
    const nroComp = `00000${140 + payments.length + 1}`;
    const cae = `742910${Math.floor(10000000 + Math.random() * 90000000)}`;

    const newInvoiceObj = {
      patientId: issueForm.patientId,
      patientName: pat ? pat.name : 'Paciente',
      month: issueForm.month,
      date: new Date().toISOString().split('T')[0],
      totalAmount: calculatedTotal,
      osCoverage: pat?.healthInsuranceName !== 'Particular' ? Math.round(calculatedTotal * 0.8) : 0,
      coinsurance: pat?.healthInsuranceName !== 'Particular' ? Math.round(calculatedTotal * 0.2) : calculatedTotal,
      status: 'cobrado',
      healthInsuranceName: pat?.healthInsuranceName || 'Particular',
      concept: issueForm.concept,
      // Official ARCA Factura C metadata
      isFacturaC: true,
      ptoVta: '00001',
      nroComp,
      cae,
      caeVto: '05/08/2026',
      receptorName: issueForm.receptorName,
      receptorDni: issueForm.receptorDni,
      receptorAddress: issueForm.receptorAddress,
      condicionVenta: issueForm.condicionVenta,
      periodoDesde: issueForm.periodoDesde,
      periodoHasta: issueForm.periodoHasta,
      quantity: parseInt(issueForm.quantity) || 1,
      unitPrice: parseInt(issueForm.unitPrice) || 18000,
      cuitEmisor: '27-38491029-4'
    };

    addPayment(newInvoiceObj);
    setShowIssueModal(false);
    setSelectedFactura(newInvoiceObj); // Auto-open printable Factura C
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Facturación y Cobros (ARCA)</h1>
          <p className="page-subtitle">Gestión de ingresos, comprobantes oficiales Factura Tipo C y liquidación de coseguros</p>
        </div>
        <button className="btn-primary" onClick={() => setShowIssueModal(true)}>
          <Plus size={18} />
          <span>+ Emitir Factura C (ARCA)</span>
        </button>
      </div>

      {/* Financial Resumen Cards */}
      <div className="metrics-grid">
        <div className="metric-card emerald">
          <div className="metric-icon">
            <DollarSign size={26} />
          </div>
          <div className="metric-data">
            <div className="metric-value">${totalCollected.toLocaleString('es-AR')}</div>
            <div className="metric-label">Total Cobrado</div>
            <div className="metric-sub">Facturación cobrada</div>
          </div>
        </div>

        <div className="metric-card amber">
          <div className="metric-icon">
            <Clock size={26} />
          </div>
          <div className="metric-data">
            <div className="metric-value">${totalPending.toLocaleString('es-AR')}</div>
            <div className="metric-label">Pendiente de Cobro</div>
            <div className="metric-sub">Saldos a liquidar</div>
          </div>
        </div>

        <div className="metric-card indigo">
          <div className="metric-icon">
            <ShieldCheck size={26} />
          </div>
          <div className="metric-data">
            <div className="metric-value">${totalOSBilled.toLocaleString('es-AR')}</div>
            <div className="metric-label">Cobertura Obra Social</div>
            <div className="metric-sub">Liquidación prestadores O.S.</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">
            <CreditCard size={26} />
          </div>
          <div className="metric-data">
            <div className="metric-value">${totalParticularBilled.toLocaleString('es-AR')}</div>
            <div className="metric-label">Coseguro / Particular</div>
            <div className="metric-sub">Abonado por familias</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Filtrar por estado</label>
            <select
              className="form-control"
              value={filterState}
              onChange={(e) => setFilterState(e.target.value)}
            >
              <option value="all">Todos los estados</option>
              <option value="cobrado">Cobrado</option>
              <option value="pendiente">Pendiente</option>
            </select>
          </div>

          <div className="form-group">
            <label>Filtrar por paciente</label>
            <select
              className="form-control"
              value={filterPatient}
              onChange={(e) => setFilterPatient(e.target.value)}
            >
              <option value="all">Todos los pacientes</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Payments & Invoices Table */}
      <div className="table-container">
        {filteredPayments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1.5rem', color: 'var(--text-muted)' }}>
            <Receipt size={40} style={{ margin: '0 auto 1rem', opacity: 0.4 }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>No hay comprobantes o facturas registradas</h3>
            <p style={{ fontSize: '0.9rem', marginTop: '0.2rem' }}>Hacé click en "+ Emitir Factura C (ARCA)" para registrar el primer comprobante.</p>
          </div>
        ) : (
          <table className="custom-table">
            <thead>
              <tr>
                <th>Comprobante ARCA</th>
                <th>Paciente / Tutor</th>
                <th>Concepto</th>
                <th>Obra Social</th>
                <th>Monto Total</th>
                <th>Estado</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((pay) => (
                <tr key={pay.id}>
                  <td>
                    <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)' }}>
                      <FileText size={16} />
                      <span>{pay.nroComp ? `Factura C N° ${pay.nroComp}` : `Comprobante ${pay.id}`}</span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>CAE: {pay.cae || 'Generado por ARCA'}</div>
                  </td>
                  <td style={{ fontWeight: 700 }}>{pay.patientName}</td>
                  <td style={{ fontSize: '0.88rem' }}>{pay.concept}</td>
                  <td>
                    <span className="badge badge-info">{pay.healthInsuranceName}</span>
                  </td>
                  <td style={{ fontWeight: 800, fontSize: '1rem' }}>
                    ${pay.totalAmount.toLocaleString('es-AR')}
                  </td>
                  <td>
                    <span className={`badge ${pay.status === 'cobrado' ? 'badge-success' : 'badge-warning'}`}>
                      {pay.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      {pay.status === 'pendiente' && (
                        <button
                          className="btn-primary"
                          style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                          onClick={() => confirmPayment(pay.id)}
                        >
                          <Check size={14} /> Confirmar Cobro
                        </button>
                      )}
                      <button
                        className="btn-secondary"
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                        onClick={() => setSelectedFactura({
                          ...pay,
                          receptorName: pay.receptorName || `${pay.patientName} (Tutor)`,
                          receptorDni: pay.receptorDni || '27-35910291-3',
                          nroComp: pay.nroComp || '00000148',
                          cae: pay.cae || '74291048291048'
                        })}
                      >
                        <Printer size={14} /> Ver Factura C
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* MODAL EMITIR FACTURA C ARCA */}
      {showIssueModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '680px' }}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={22} color="var(--primary)" />
                <h2>Emitir Factura Tipo C — ARCA Argentina</h2>
              </div>
              <button className="icon-btn" onClick={() => setShowIssueModal(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleIssueInvoiceSubmit}>
              <div className="modal-body">
                <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <strong>Datos del Emisor:</strong> {settings.professionalName} • CUIT: 27-38491029-4 • Punto de Venta: 00001 (ARCA ex-AFIP)
                </div>

                <div className="form-group">
                  <label>Paciente / Cliente *</label>
                  <select
                    className="form-control"
                    value={issueForm.patientId}
                    onChange={(e) => handlePatientChange(e.target.value)}
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.tutor} - DNI: {p.dni})</option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Apellido y Nombre / Razón Social Receptor *</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={issueForm.receptorName}
                      onChange={(e) => setIssueForm({ ...issueForm, receptorName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>CUIT / CUIL / DNI del Receptor *</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={issueForm.receptorDni}
                      onChange={(e) => setIssueForm({ ...issueForm, receptorDni: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Condición de Venta</label>
                    <select
                      className="form-control"
                      value={issueForm.condicionVenta}
                      onChange={(e) => setIssueForm({ ...issueForm, condicionVenta: e.target.value })}
                    >
                      <option value="Contado / Transferencia">Contado / Transferencia Bancaria</option>
                      <option value="Mercado Pago">Mercado Pago / Tarjeta</option>
                      <option value="Coseguro Obra Social">Coseguro / Cobertura OS</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Mes / Periodo Facturado</label>
                    <input
                      type="text"
                      className="form-control"
                      value={issueForm.month}
                      onChange={(e) => setIssueForm({ ...issueForm, month: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Concepto / Descripción del Servicio *</label>
                  <input
                    type="text"
                    className="form-control"
                    required
                    value={issueForm.concept}
                    onChange={(e) => setIssueForm({ ...issueForm, concept: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Cantidad de Sesiones</label>
                    <input
                      type="number"
                      className="form-control"
                      value={issueForm.quantity}
                      onChange={(e) => setIssueForm({ ...issueForm, quantity: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Precio Unitario por Sesión ($)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={issueForm.unitPrice}
                      onChange={(e) => setIssueForm({ ...issueForm, unitPrice: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ background: '#ecfeff', border: '1px solid #a5f3fc', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: '#0891b2' }}>Importe Total de la Factura C:</span>
                  <span style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--primary)' }}>
                    ${((parseInt(issueForm.quantity) || 1) * (parseInt(issueForm.unitPrice) || 18000)).toLocaleString('es-AR')}
                  </span>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowIssueModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  <Check size={16} />
                  <span>Emitir Factura C (Generar CAE)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* OFFICIAL ARCA FACTURA C VIEWER / PRINT MODAL */}
      {selectedFactura && (
        <FacturaCModal
          invoice={selectedFactura}
          settings={settings}
          onClose={() => setSelectedFactura(null)}
        />
      )}
    </div>
  );
};
