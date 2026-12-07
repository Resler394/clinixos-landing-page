import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateClinicStats,
  filterPatients,
  formatDinar,
  getMunicipalitiesForWilaya,
  isValidAlgerianPhone,
  makeInitials,
  validateOrderForm,
} from './clinixos';
import { INITIAL_CLINIC_STATE } from '../data/siteContent';
import { ALGERIA_WILAYAS } from '../data/wilayas';
import {
  BUSINESS_CONTACT_CONFIG,
  buildGoogleMapsHref,
  buildPhoneHref,
  buildWhatsAppHref,
} from '../config/contactConfig';

test('all 58 Algerian wilayas are present with municipalities', () => {
  assert.equal(ALGERIA_WILAYAS.length, 58);
  assert.equal(ALGERIA_WILAYAS[0].name, 'Adrar');
  assert.equal(ALGERIA_WILAYAS[15].name, 'Alger');
  assert.equal(ALGERIA_WILAYAS[57].name, 'El Meniaa');
  const algerCommunes = getMunicipalitiesForWilaya('16');
  assert.ok(algerCommunes.includes('Hydra'));
  assert.deepEqual(getMunicipalitiesForWilaya('99'), []);
});

test('Algerian mobile phone validation accepts 05/06/07 with spaces or compact', () => {
  assert.equal(isValidAlgerianPhone('0558 49 57 80'), true);
  assert.equal(isValidAlgerianPhone('0661427810'), true);
  assert.equal(isValidAlgerianPhone('0770-89-33-14'), true);
  assert.equal(isValidAlgerianPhone('021 45 67 89'), false);
  assert.equal(isValidAlgerianPhone('055123'), false);
});

test('order form validation catches missing fields and accepts valid input', () => {
  const emptyErrors = validateOrderForm({
    fullName: '',
    phone: '123',
    wilayaCode: '',
    municipality: '',
    address: 'Hi',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.wilayaCode);
  assert.ok(emptyErrors.municipality);
  assert.ok(emptyErrors.address);

  const validErrors = validateOrderForm({
    fullName: 'Dr. Benali Mohamed',
    phone: '0558 495 780',
    wilayaCode: '16',
    municipality: 'Hydra',
    address: 'Cité 500 logts, Building B, opposite the clinic',
  });
  assert.deepEqual(validErrors, {});
});

test('formatDinar formats spaced thousands with DA suffix', () => {
  assert.equal(formatDinar(9900), '9 900 DA');
  assert.equal(formatDinar(3500), '3 500 DA');
  assert.equal(formatDinar(0), '0 DA');
});

test('filterPatients searches by name, phone, and wilaya', () => {
  const byName = filterPatients(INITIAL_CLINIC_STATE.patients, 'boumediene');
  assert.equal(byName.length, 1);
  assert.equal(byName[0].id, 'pat-17');

  const byPhone = filterPatients(INITIAL_CLINIC_STATE.patients, '0661427810');
  assert.equal(byPhone.length, 1);
  assert.equal(byPhone[0].fullName, 'Benali Ahmed');

  const byWilaya = filterPatients(INITIAL_CLINIC_STATE.patients, 'blida');
  assert.equal(byWilaya.length, 1);
  assert.equal(byWilaya[0].fullName, 'Amrani Hiba');
});

test('calculateClinicStats aggregates initial revenue and counts accurately', () => {
  const stats = calculateClinicStats(INITIAL_CLINIC_STATE);
  assert.equal(stats.totalPatients, 24);
  assert.equal(stats.paidRevenueDa, 3500);
  assert.equal(stats.unpaidRevenueDa, 1500);
  assert.equal(stats.waitingCount, 2);
  assert.equal(makeInitials('Dr. Karim Boudiaf'), 'DB');
  assert.equal(makeInitials('Boumediene Yacine'), 'BY');
});

test('quick actions contact link builders format tel, wa.me, and Google Maps URLs', () => {
  assert.equal(buildPhoneHref(BUSINESS_CONTACT_CONFIG.phoneNumber), 'tel:+213558495780');
  assert.equal(buildPhoneHref('0558 49 57 80'), 'tel:0558495780');

  const waUrl = buildWhatsAppHref(
    BUSINESS_CONTACT_CONFIG.whatsAppNumber,
    BUSINESS_CONTACT_CONFIG.whatsAppWelcomeMessage
  );
  assert.ok(waUrl.startsWith('https://wa.me/213558495780?text='));
  assert.ok(waUrl.includes(encodeURIComponent('ClinixOS Pro')));
  assert.equal(buildWhatsAppHref('+213 558 495 780'), 'https://wa.me/213558495780');

  assert.equal(
    buildGoogleMapsHref(BUSINESS_CONTACT_CONFIG.googleMapsUrl),
    BUSINESS_CONTACT_CONFIG.googleMapsUrl
  );
});
