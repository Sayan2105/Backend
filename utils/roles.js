export const ROLES = {
  ADMIN_RECEPTIONIST: ['admin', 'receptionist'], // Fix spelling
  ADMIN_DOCTOR: ['admin', 'doctor'],
  ADMIN_PHAR: ['admin', 'pharmacist'],
  ADMIN_PHAR_DOC: ['admin', 'doctor', 'pharmacist'],
  ADMIN_DOC_RECEP: ['admin', 'doctor', 'receptionist'],
  ALL_STAFF: ['admin', 'receptionist', 'doctor', 'pharmacist'],
  PATIENT_ONLY: ['patient'],
  ALL_USERS: ['admin', 'receptionist', 'doctor', 'patient']
};