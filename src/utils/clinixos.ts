import { ALGERIA_WILAYAS } from '../data/wilayas';
import type { ClinicDemoState, PatientRecord } from '../data/siteContent';

export interface OrderFormInput {
  fullName: string;
  phone: string;
  wilayaCode: string;
  municipality: string;
  address: string;
}

export interface OrderValidationErrors {
  fullName?: string;
  phone?: string;
  wilayaCode?: string;
  municipality?: string;
  address?: string;
}

export function normalizeAlgerianPhone(raw: string): string {
  return raw.replace(/[\s.-]/g, '');
}

export function isValidAlgerianPhone(raw: string): boolean {
  const cleaned = normalizeAlgerianPhone(raw);
  return /^0[567]\d{8}$/.test(cleaned);
}

export function validateOrderForm(input: OrderFormInput): OrderValidationErrors {
  const errors: OrderValidationErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 3) {
    errors.fullName = 'Please enter your full name (minimum 3 characters).';
  }

  if (!isValidAlgerianPhone(input.phone)) {
    errors.phone = 'Enter a valid 10-digit Algerian mobile number (05, 06, or 07).';
  }

  if (!input.wilayaCode) {
    errors.wilayaCode = 'Please choose your delivery wilaya (1 to 58).';
  }

  if (!input.municipality) {
    errors.municipality = 'Please select your municipality/city.';
  }

  if (!input.address.trim() || input.address.trim().length < 6) {
    errors.address = 'Please enter an exact office address or nearby landmark.';
  }

  return errors;
}

export function getMunicipalitiesForWilaya(wilayaCode: string): string[] {
  const found = ALGERIA_WILAYAS.find((w) => w.code === wilayaCode);
  return found ? found.municipalities : [];
}

export function formatDinar(amount: number): string {
  const rounded = Math.round(amount);
  return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} DA`;
}

export function filterPatients(patients: PatientRecord[], query: string): PatientRecord[] {
  const q = query.trim().toLowerCase();
  if (!q) return patients;
  return patients.filter(
    (p) =>
      p.fullName.toLowerCase().includes(q) ||
      p.phone.replace(/\s+/g, '').includes(q.replace(/\s+/g, '')) ||
      p.wilaya.toLowerCase().includes(q) ||
      p.municipality.toLowerCase().includes(q)
  );
}

export function calculateClinicStats(state: ClinicDemoState) {
  const basePatientsOffset = 20;
  const totalPatients = basePatientsOffset + state.patients.length;
  const waitingCount = state.queue.filter((q) => q.status === 'En attente').length;
  const consultationsToday =
    state.queue.filter((q) => q.status === 'Terminé' || q.status === 'En consultation').length + 1;
  const paidRevenueDa = state.cashier
    .filter((c) => c.status === 'Payé')
    .reduce((sum, entry) => sum + entry.amountDa, 0);
  const unpaidRevenueDa = state.cashier
    .filter((c) => c.status === 'Impayé')
    .reduce((sum, entry) => sum + entry.amountDa, 0);

  return {
    totalPatients,
    waitingCount,
    consultationsToday,
    paidRevenueDa,
    unpaidRevenueDa,
    totalBilledDa: paidRevenueDa + unpaidRevenueDa,
  };
}

export function makeInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'PT';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
