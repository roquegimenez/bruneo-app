import React from 'react';
import { X, Printer, Download, QrCode, ShieldCheck } from 'lucide-react';

export const FacturaCModal = ({ invoice, settings, onClose }) => {
  if (!invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 120 }}>
      <div className="modal-content" style={{ maxWidth: '820px', background: '#e2e8f0', padding: '1rem' }}>
        
        {/* Top Control Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', background: '#0f172a', color: 'white', padding: '0.75rem 1.25rem', borderRadius: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
            <ShieldCheck color="#38bdf8" size={20} />
            <span>Factura C Electrónica — Modelo Oficial ARCA (ex-AFIP)</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn-secondary" onClick={handlePrint} style={{ padding: '0.35rem 0.75rem', fontSize: '0.82rem' }}>
              <Printer size={14} /> Imprimir / PDF
            </button>
            <button className="icon-btn" onClick={onClose} style={{ color: 'white' }}>
              <X size={20} />
            </button>
          </div>
        </div>

        {/* OFFICIAL ARCA FACTURA C MODEL CONTAINER */}
        <div className="printable-factura" style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: '1px solid #cbd5e1',
          fontFamily: 'Arial, sans-serif',
          color: '#1e293b'
        }}>

          {/* MAIN HEADER WITH LETTER "C" CENTER BOX */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 90px 1fr', border: '2px solid #0f172a', position: 'relative' }}>
            
            {/* Left: Emisor Info */}
            <div style={{ padding: '1rem', borderRight: '1px solid #0f172a' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#0f172a', margin: 0 }}>
                {settings?.professionalName || 'Lic. Natalia González'}
              </h2>
              <div style={{ fontSize: '0.82rem', marginTop: '0.3rem', color: '#334155' }}>
                <strong>{settings?.specialty || 'Lic. en Psicopedagogía'}</strong><br />
                {settings?.nationalRegistration || 'M.N. 48.912 / M.P. 12.409'}<br />
                Domicilio Comercial: {settings?.clinicAddress || 'Av. Santa Fe 3205, CABA'}<br />
                Condición frente al IVA: <strong>MONOTRIBUTISTA</strong>
              </div>
            </div>

            {/* Center Box: Letter "C" Code 011 */}
            <div style={{
              background: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderLeft: '1px solid #0f172a',
              borderRight: '1px solid #0f172a',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '900', lineHeight: 1, color: '#0f172a' }}>C</div>
              <div style={{ fontSize: '0.7rem', fontWeight: 'bold', borderTop: '1px solid #0f172a', width: '100%', paddingTop: '2px', marginTop: '4px' }}>
                COD. 011
              </div>
            </div>

            {/* Right: Factura Details */}
            <div style={{ padding: '1rem', background: '#f8fafc' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '1px', color: '#0f172a' }}>
                FACTURA
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 'bold', marginTop: '0.2rem' }}>
                Punto de Venta: {invoice.ptoVta || '00001'} &nbsp; Comp. Nro: {invoice.nroComp || '00000148'}
              </div>
              <div style={{ fontSize: '0.82rem', marginTop: '0.4rem', color: '#334155' }}>
                <strong>Fecha de Emisión:</strong> {invoice.date || new Date().toLocaleDateString('es-AR')}<br />
                <strong>CUIT Emisor:</strong> {invoice.cuitEmisor || '27-38491029-4'}<br />
                <strong>Ingresos Brutos:</strong> {invoice.cuitEmisor || '27-38491029-4'}<br />
                <strong>Fecha Inicio Actividades:</strong> 01/03/2021
              </div>
            </div>
          </div>

          {/* SECONDARY HEADER: RECEPTOR DETAILS */}
          <div style={{ border: '2px solid #0f172a', borderTop: 'none', padding: '0.85rem 1rem', background: '#f8fafc', fontSize: '0.85rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div>
                <strong>CUIT/CUIL/DNI:</strong> {invoice.receptorDni || '27-35910291-3'}<br />
                <strong>Apellido y Nombre / Razón Social:</strong> {invoice.receptorName}<br />
                <strong>Condición frente al IVA:</strong> Consumidor Final
              </div>
              <div>
                <strong>Condición de Venta:</strong> {invoice.condicionVenta || 'Contado / Transferencia'}<br />
                <strong>Domicilio:</strong> {invoice.receptorAddress || 'CABA, Argentina'}<br />
                <strong>Período Facturado Desde:</strong> {invoice.periodoDesde || '01/07/2026'} <strong>Hasta:</strong> {invoice.periodoHasta || '31/07/2026'}
              </div>
            </div>
          </div>

          {/* TABLE OF ITEMS / SERVICES */}
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem', fontSize: '0.85rem', border: '1px solid #0f172a' }}>
            <thead>
              <tr style={{ background: '#0f172a', color: 'white' }}>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Código</th>
                <th style={{ padding: '0.5rem', textAlign: 'left' }}>Concepto / Descripción del Servicio</th>
                <th style={{ padding: '0.5rem', textAlign: 'center' }}>Cantidad</th>
                <th style={{ padding: '0.5rem', textAlign: 'center' }}>U. Medida</th>
                <th style={{ padding: '0.5rem', textAlign: 'right' }}>Precio Unit. ($)</th>
                <th style={{ padding: '0.5rem', textAlign: 'right' }}>Subtotal ($)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '0.65rem 0.5rem', borderBottom: '1px solid #e2e8f0' }}>SER-01</td>
                <td style={{ padding: '0.65rem 0.5rem', borderBottom: '1px solid #e2e8f0', fontWeight: 'bold' }}>
                  {invoice.concept || 'Servicios Psicopedagógicos de Evaluación y Tratamiento'}
                </td>
                <td style={{ padding: '0.65rem 0.5rem', borderBottom: '1px solid #e2e8f0', textAlign: 'center' }}>
                  {invoice.quantity || 1}
                </td>
                <td style={{ padding: '0.65rem 0.5rem', borderBottom: '1px solid #e2e8f0', textAlign: 'center' }}>Servicio</td>
                <td style={{ padding: '0.65rem 0.5rem', borderBottom: '1px solid #e2e8f0', textAlign: 'right' }}>
                  ${(invoice.unitPrice || invoice.totalAmount).toLocaleString('es-AR')}
                </td>
                <td style={{ padding: '0.65rem 0.5rem', borderBottom: '1px solid #e2e8f0', textAlign: 'right', fontWeight: 'bold' }}>
                  ${(invoice.totalAmount).toLocaleString('es-AR')}
                </td>
              </tr>
            </tbody>
          </table>

          {/* TOTALS BAR */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <div style={{ border: '2px solid #0f172a', background: '#f8fafc', padding: '0.75rem 1.25rem', width: '300px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span>Subtotal:</span>
                <strong>${(invoice.totalAmount).toLocaleString('es-AR')}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginTop: '0.2rem' }}>
                <span>Importe Otros Tributos:</span>
                <strong>$ 0,00</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: '900', borderTop: '1px solid #0f172a', marginTop: '0.5rem', paddingTop: '0.4rem', color: '#0f172a' }}>
                <span>Importe Total:</span>
                <span>${(invoice.totalAmount).toLocaleString('es-AR')}</span>
              </div>
            </div>
          </div>

          {/* ARCA AUTHORIZATION FOOTER WITH CAE & QR CODE */}
          <div style={{ border: '2px solid #0f172a', marginTop: '1.5rem', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffffff' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {/* Simulated QR Code */}
              <div style={{ border: '2px solid #0f172a', padding: '6px', borderRadius: '4px', background: '#f8fafc', textAlign: 'center' }}>
                <QrCode size={64} color="#0f172a" />
                <div style={{ fontSize: '0.6rem', fontWeight: 'bold', marginTop: '2px' }}>ARCA / AFIP</div>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#334155', maxWidth: '320px' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>ARCA — Agencia de Recaudación y Control Aduanero</strong><br />
                Comprobante Autorizado Electrónicamente por ARCA (Resolución General N° 4291/18).<br />
                <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Verificación oficial en arca.gob.ar</span>
              </div>
            </div>

            <div style={{ textAlign: 'right', fontSize: '0.9rem', background: '#f8fafc', padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '6px' }}>
              <div><strong>CAE N°:</strong> <span style={{ fontFamily: 'monospace', fontSize: '1rem', fontWeight: 'bold' }}>{invoice.cae || '74291048291048'}</span></div>
              <div style={{ marginTop: '0.25rem' }}><strong>Fecha de Vto. de CAE:</strong> {invoice.caeVto || '01/08/2026'}</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
