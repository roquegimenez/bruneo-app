// Initial Dataset for Bruneo App - Consultorio Psicopedagógico (Clean State)

export const initialPatients = [];
export const initialAppointments = [];
export const initialSessions = [];
export const initialPayments = [];
export const initialHealthInsurances = [
  {
    id: 'os-1',
    name: 'OSDE',
    plan: '210 / 310 / 410',
    tariffPerSession: 18000,
    activePatientsCount: 0,
    authorizationRequired: true,
    authStatus: 'Vigente',
    contactPhone: '0810-555-6733',
    email: 'facturacion@osde.com.ar'
  },
  {
    id: 'os-2',
    name: 'Swiss Medical',
    plan: 'Nubial / Qualitas',
    tariffPerSession: 22000,
    activePatientsCount: 0,
    authorizationRequired: true,
    authStatus: 'Vigente',
    contactPhone: '0800-222-7947',
    email: 'autorizaciones@swissmedical.com.ar'
  },
  {
    id: 'os-3',
    name: 'IOMA',
    plan: 'Obligatorio / Voluntario',
    tariffPerSession: 15000,
    activePatientsCount: 0,
    authorizationRequired: true,
    authStatus: 'Vigente',
    contactPhone: '0800-999-4662',
    email: 'psicopedagogia@ioma.gba.gob.ar'
  },
  {
    id: 'os-4',
    name: 'Particular',
    plan: 'Sin cobertura',
    tariffPerSession: 25000,
    activePatientsCount: 0,
    authorizationRequired: false,
    authStatus: 'N/A',
    contactPhone: '-',
    email: '-'
  }
];

export const initialMessages = [];
export const initialNotifications = [];
export const initialDocuments = [];
export const initialSchools = [];

export const initialSettings = {
  professionalName: 'Lic. Natalia González',
  specialty: 'Lic. en Psicopedagogía (UBA)',
  nationalRegistration: 'M.N. 48.912 / M.P. 12.409',
  clinicAddress: 'Av. Santa Fe 3205, Piso 4° A, Palermo, CABA',
  phone: '+54 9 11 5590-3311',
  email: 'lic.nataliagonzalez@bruneo.com.ar',
  password: '123456', // Contraseña default del profesional
  sessionDuration: 45,
  currency: 'ARS ($)',
  whatsappNotifications: true,
  emailNotifications: true,
  paymentAlerts: true
};
