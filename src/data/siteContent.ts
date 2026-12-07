export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: '1. Do I need an Internet connection?',
    answer:
      'No. ClinixOS Pro works 100% offline inside your office. Your patient records, A5 prescriptions, waiting room queue, and daily cash register run locally on your computers even if ADSL or 4G goes down completely.',
  },
  {
    id: 2,
    question: '2. Is the license really for life?',
    answer:
      'Yes. You pay 9,900 DA once on delivery and receive a definitive lifetime license for your medical office. There are no monthly subscriptions, no annual renewal fees, and no blocked modules.',
  },
  {
    id: 3,
    question: '3. How does it work with my secretary?',
    answer:
      'The pack includes 2 workstations (Doctor PC + Secretary PC). Both computers connect over your office local network (Wi-Fi router or cable, no Internet required). Your secretary registers arrivals and payments; you see the live queue and patient files instantly.',
  },
  {
    id: 4,
    question: '4. What if I change computers in 2 years?',
    answer:
      'Your database can be exported in 1 click to a USB stick or external drive. When you switch PCs, you reinstall ClinixOS Pro from your USB key and restore your encrypted clinic backup in under 2 minutes, with free WhatsApp assistance if needed.',
  },
  {
    id: 5,
    question: '5. How are delivery and payment going?',
    answer:
      'We ship nationwide across all 58 wilayas via Yalidine or Maystro (24–72 hours). After you fill out the order form, our team calls you to confirm. You inspect the USB package at reception before paying 9,900 DA in cash.',
  },
  {
    id: 6,
    question: '6. What if the software doesn’t suit me?',
    answer:
      'You are protected by our 7-day satisfied-or-refunded warranty. Test ClinixOS Pro with real patients in your office for a full week. If it does not fit your workflow, call us and we refund 9,900 DA in full—no forms and no questions asked.',
  },
  {
    id: 7,
    question: '7. Is my patient data safe?',
    answer:
      'Yes. Because ClinixOS Pro is offline-first, your patients’ medical histories never leave your office to external cloud servers. You retain full physical ownership of your database with 1-click USB backup.',
  },
  {
    id: 8,
    question: '8. Mac and Windows compatible?',
    answer:
      'Yes. The USB stick includes native installers for Windows (Windows 10 & 11) and macOS (Apple Silicon & Intel). You can even mix a Windows PC at reception and a MacBook in the doctor’s office.',
  },
  {
    id: 9,
    question: '9. Can I migrate my old folders?',
    answer:
      'Yes. If you currently use EasyDoc, Daoini, Excel spreadsheets, or another local database, our technical team can migrate your existing patient list and history upon quote, while your ClinixOS Pro pack remains 9,900 DA.',
  },
];

export interface DrugCatalogItem {
  id: string;
  brand: string;
  dci: string;
  dosage: string;
  form: string;
  defaultPosology: string;
  defaultDuration: string;
}

export const ALGERIA_DRUG_CATALOG: DrugCatalogItem[] = [
  {
    id: 'med-1',
    brand: 'Doliprane 1000 mg',
    dci: 'Paracétamol',
    dosage: '1000 mg',
    form: 'Comprimés (Boîte de 8)',
    defaultPosology: '1 comprimé toutes les 8 heures si douleur ou fièvre',
    defaultDuration: '5 jours',
  },
  {
    id: 'med-2',
    brand: 'Augmentin 1 g / 125 mg',
    dci: 'Amoxicilline / Ac. clavulanique',
    dosage: '1 g',
    form: 'Sachets adultes (Boîte de 14)',
    defaultPosology: '1 sachet matin et soir au milieu du repas',
    defaultDuration: '7 jours',
  },
  {
    id: 'med-3',
    brand: 'Mopral / Lomac 20 mg',
    dci: 'Oméprazole',
    dosage: '20 mg',
    form: 'Gélules gastro-résistantes',
    defaultPosology: '1 gélule le matin à jeun 30 min avant le petit-déjeuner',
    defaultDuration: '14 jours',
  },
  {
    id: 'med-4',
    brand: 'Glucophage 850 mg',
    dci: 'Metformine',
    dosage: '850 mg',
    form: 'Comprimés pelliculés',
    defaultPosology: '1 comprimé matin et soir pendant les repas',
    defaultDuration: '30 jours (Renouvelable)',
  },
  {
    id: 'med-5',
    brand: 'Sapofen 400 mg',
    dci: 'Ibuprofène',
    dosage: '400 mg',
    form: 'Comprimés pelliculés',
    defaultPosology: '1 comprimé 2 fois par jour après les repas',
    defaultDuration: '5 jours',
  },
  {
    id: 'med-6',
    brand: 'Amlor 5 mg',
    dci: 'Amlodipine',
    dosage: '5 mg',
    form: 'Gélules',
    defaultPosology: '1 gélule par jour le matin',
    defaultDuration: '30 jours',
  },
  {
    id: 'med-7',
    brand: 'Aerius 5 mg',
    dci: 'Desloratadine',
    dosage: '5 mg',
    form: 'Comprimés',
    defaultPosology: '1 comprimé par jour le soir',
    defaultDuration: '10 jours',
  },
  {
    id: 'med-8',
    brand: 'Azithromycine Saidal 500 mg',
    dci: 'Azithromycine',
    dosage: '500 mg',
    form: 'Comprimés (Boîte de 3)',
    defaultPosology: '1 comprimé par jour en prise unique',
    defaultDuration: '3 jours',
  },
];

export interface PatientRecord {
  id: string;
  initials: string;
  avatarColor: string;
  fullName: string;
  birthDate: string;
  age: number;
  gender: 'Masculin' | 'Féminin';
  wilaya: string;
  municipality: string;
  address: string;
  phone: string;
  bloodGroup: string;
  allergies: string;
  antecedents: string;
  lastVisit: string;
  visitReason: string;
}

export interface QueueItem {
  id: string;
  patientId: string;
  patientName: string;
  arrivalTime: string;
  reason: string;
  status: 'En attente' | 'En consultation' | 'Terminé';
  priority: 'Normal' | 'Urgent';
}

export interface CashierEntry {
  id: string;
  patientName: string;
  act: string;
  date: string;
  amountDa: number;
  status: 'Payé' | 'Impayé';
}

export interface PrescriptionLine {
  id: string;
  brand: string;
  dci: string;
  posology: string;
  duration: string;
}

export interface ClinicDemoState {
  patients: PatientRecord[];
  queue: QueueItem[];
  cashier: CashierEntry[];
  prescriptionPatientId: string;
  prescriptionLines: PrescriptionLine[];
  secretaryPingCount: number;
}

export const INITIAL_CLINIC_STATE: ClinicDemoState = {
  patients: [
    {
      id: 'pat-17',
      initials: 'BY',
      avatarColor: '#E11D48',
      fullName: 'Boumediene Yacine',
      birthDate: '24/04/1989',
      age: 37,
      gender: 'Masculin',
      wilaya: 'Alger',
      municipality: 'Bab El Oued',
      address: '17 Rue des Frères Bouadou',
      phone: '0550 14 28 91',
      bloodGroup: 'A+',
      allergies: 'Aucune connue',
      antecedents: 'HTA légère suivie depuis 2024',
      lastVisit: '29/09/2026',
      visitReason: 'Consultation de contrôle',
    },
    {
      id: 'pat-18',
      initials: 'BA',
      avatarColor: '#0284C7',
      fullName: 'Benali Ahmed',
      birthDate: '12/11/1976',
      age: 49,
      gender: 'Masculin',
      wilaya: 'Alger',
      municipality: 'Kouba',
      address: 'Cité Jolie Vue, Bt 4',
      phone: '0661 42 78 10',
      bloodGroup: 'O+',
      allergies: 'Pénicilline',
      antecedents: 'Diabète type 2 équilibré',
      lastVisit: '29/09/2026',
      visitReason: 'Consultation de contrôle',
    },
    {
      id: 'pat-19',
      initials: 'HA',
      avatarColor: '#2563EB',
      fullName: 'Amrani Hiba',
      birthDate: '05/03/1995',
      age: 31,
      gender: 'Féminin',
      wilaya: 'Blida',
      municipality: 'Boufarik',
      address: 'Rue Ben Boulaïd, N° 22',
      phone: '0770 89 33 14',
      bloodGroup: 'B+',
      allergies: 'Aspirine',
      antecedents: 'Asthme allergique saisonnier',
      lastVisit: '29/09/2026',
      visitReason: 'Consultation de contrôle',
    },
    {
      id: 'pat-20',
      initials: 'MK',
      avatarColor: '#059669',
      fullName: 'Mansouri Khadidja',
      birthDate: '19/07/1968',
      age: 58,
      gender: 'Féminin',
      wilaya: 'Alger',
      municipality: 'Hydra',
      address: 'Lotissement El Qods, Villa 9',
      phone: '0554 91 07 42',
      bloodGroup: 'AB+',
      allergies: 'Aucune connue',
      antecedents: 'Dyslipidémie, contrôle annuel',
      lastVisit: '27/09/2026',
      visitReason: 'Bilan cardiovasculaire',
    },
  ],
  queue: [
    {
      id: 'q-1',
      patientId: 'pat-17',
      patientName: 'Boumediene Yacine',
      arrivalTime: '09:15',
      reason: 'Contrôle tension + renouvellement',
      status: 'En consultation',
      priority: 'Normal',
    },
    {
      id: 'q-2',
      patientId: 'pat-18',
      patientName: 'Benali Ahmed',
      arrivalTime: '09:28',
      reason: 'Suivi glycémie & ordonnance',
      status: 'En attente',
      priority: 'Normal',
    },
    {
      id: 'q-3',
      patientId: 'pat-19',
      patientName: 'Amrani Hiba',
      arrivalTime: '09:42',
      reason: 'Gêne respiratoire',
      status: 'En attente',
      priority: 'Urgent',
    },
    {
      id: 'q-4',
      patientId: 'pat-20',
      patientName: 'Mansouri Khadidja',
      arrivalTime: '08:50',
      reason: 'Lecture bilan sanguin',
      status: 'Terminé',
      priority: 'Normal',
    },
  ],
  cashier: [
    {
      id: 'pay-1',
      patientName: 'Mansouri Khadidja',
      act: 'Consultation + ECG',
      date: '29/09/2026',
      amountDa: 2000,
      status: 'Payé',
    },
    {
      id: 'pay-2',
      patientName: 'Boumediene Yacine',
      act: 'Consultation de contrôle',
      date: '29/09/2026',
      amountDa: 1500,
      status: 'Payé',
    },
    {
      id: 'pay-3',
      patientName: 'Benali Ahmed',
      act: 'Consultation spécialisée',
      date: '29/09/2026',
      amountDa: 1500,
      status: 'Impayé',
    },
  ],
  prescriptionPatientId: 'pat-17',
  prescriptionLines: [
    {
      id: 'rx-1',
      brand: 'Doliprane 1000 mg',
      dci: 'Paracétamol',
      posology: '1 comprimé toutes les 8 heures si douleur ou fièvre',
      duration: '5 jours',
    },
    {
      id: 'rx-2',
      brand: 'Amlor 5 mg',
      dci: 'Amlodipine',
      posology: '1 gélule par jour le matin',
      duration: '30 jours',
    },
  ],
  secretaryPingCount: 0,
};
