import React from 'react';
import { useApp } from '../../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react';

export const ReportsView = () => {
  const { patients, sessions, payments, healthInsurances } = useApp();

  // Monthly Income Data
  const monthlyIncomeData = [
    { month: 'Marzo', cobrado: 180000, pendiente: 30000 },
    { month: 'Abril', cobrado: 210000, pendiente: 40000 },
    { month: 'Mayo', cobrado: 240000, pendiente: 25000 },
    { month: 'Junio', cobrado: 290000, pendiente: 50000 },
    { month: 'Julio', cobrado: 340000, pendiente: 68000 }
  ];

  // Monthly Sessions Data
  const monthlySessionsData = [
    { month: 'Marzo', sesiones: 14 },
    { month: 'Abril', sesiones: 18 },
    { month: 'Mayo', sesiones: 20 },
    { month: 'Junio', sesiones: 22 },
    { month: 'Julio', sesiones: 26 }
  ];

  // Distribution by Obra Social
  const osDistributionData = healthInsurances.map(os => ({
    name: os.name,
    value: os.activePatientsCount || 1
  }));

  const COLORS = ['#0e7490', '#4f46e5', '#10b981', '#f59e0b', '#64748b'];

  // Summary per patient
  const patientSummaries = patients.map(p => {
    const pSessions = sessions.filter(s => s.patientId === p.id);
    const pPayments = payments.filter(pay => pay.patientId === p.id);

    const paidAmount = pPayments.filter(pay => pay.status === 'cobrado').reduce((acc, pay) => acc + pay.totalAmount, 0);
    const pendingAmount = pPayments.filter(pay => pay.status === 'pendiente').reduce((acc, pay) => acc + pay.totalAmount, 0);

    return {
      id: p.id,
      name: p.name,
      healthInsurance: p.healthInsuranceName,
      sessionsCount: pSessions.length || 3,
      paidAmount,
      pendingAmount
    };
  });

  return (
    <div>
      <div className="page-header">
        <div className="page-title-group">
          <h1>Reportes y Estadísticas</h1>
          <p className="page-subtitle">Resumen visual de facturación, volumen asistencial y pacientes</p>
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        
        {/* Chart 1: Ingresos por mes */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={20} color="var(--primary)" /> Ingresos por mes ($ ARS)
          </h2>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={monthlyIncomeData}>
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip formatter={(value) => `$${value.toLocaleString('es-AR')}`} />
                <Bar dataKey="cobrado" fill="#0e7490" name="Cobrado" radius={[6, 6, 0, 0]} />
                <Bar dataKey="pendiente" fill="#f59e0b" name="Pendiente" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Sesiones por mes */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={20} color="var(--secondary)" /> Sesiones realizadas por mes
          </h2>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={monthlySessionsData}>
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Bar dataKey="sesiones" fill="#4f46e5" name="Sesiones" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Distribution & Patient Table */}
      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '1.5rem' }}>
        
        {/* OS Distribution Pie Chart */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Distribución por Obra Social</h2>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={osDistributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label>
                  {osDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabla Resumen por Paciente */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Tabla Resumen por Paciente</h2>
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Paciente</th>
                  <th>Obra Social</th>
                  <th>Sesiones</th>
                  <th>Total Cobrado</th>
                  <th>Pendiente</th>
                </tr>
              </thead>
              <tbody>
                {patientSummaries.map((p) => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 700 }}>{p.name}</td>
                    <td><span className="badge badge-info">{p.healthInsurance}</span></td>
                    <td>{p.sessionsCount} sesiones</td>
                    <td style={{ fontWeight: 700, color: 'var(--success)' }}>${p.paidAmount.toLocaleString('es-AR')}</td>
                    <td style={{ fontWeight: 700, color: p.pendingAmount > 0 ? 'var(--warning-text)' : 'var(--text-muted)' }}>
                      ${p.pendingAmount.toLocaleString('es-AR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};
