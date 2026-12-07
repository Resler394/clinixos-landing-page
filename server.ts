import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'clinixos-db.json');

interface OrderRecord {
  reference: string;
  fullName: string;
  phone: string;
  wilayaCode: string;
  wilayaName: string;
  municipality: string;
  address: string;
  amountDa: number;
  status: 'pending_confirmation' | 'confirmed' | 'shipped';
  createdAt: string;
}

interface MigrationQuoteRecord {
  id: string;
  doctorName: string;
  phone: string;
  currentSoftware: string;
  estimatedPatients: string;
  notes: string;
  createdAt: string;
}

interface TestimonialRecord {
  id: string;
  doctorName: string;
  specialty: string;
  wilaya: string;
  message: string;
  createdAt: string;
}

interface DatabaseSchema {
  orders: OrderRecord[];
  migrationQuotes: MigrationQuoteRecord[];
  testimonials: TestimonialRecord[];
  demoState: unknown | null;
}

function ensureDb(): DatabaseSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial: DatabaseSchema = {
      orders: [],
      migrationQuotes: [],
      testimonials: [],
      demoState: null,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
    return {
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      migrationQuotes: Array.isArray(parsed.migrationQuotes) ? parsed.migrationQuotes : [],
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : [],
      demoState: parsed.demoState ?? null,
    };
  } catch {
    return { orders: [], migrationQuotes: [], testimonials: [], demoState: null };
  }
}

function writeDb(db: DatabaseSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
}

function normalizePhone(raw: string): string {
  return raw.replace(/[\s.-]/g, '');
}

function isValidAlgerianMobile(raw: string): boolean {
  const digits = normalizePhone(raw);
  return /^0[567]\d{8}$/.test(digits);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'clinixos-pro' });
  });

  app.post('/api/orders', (req, res) => {
    const { fullName, phone, wilayaCode, wilayaName, municipality, address } = req.body ?? {};
    const cleanName = typeof fullName === 'string' ? fullName.trim() : '';
    const cleanPhone = typeof phone === 'string' ? phone.trim() : '';
    const cleanWilayaCode = typeof wilayaCode === 'string' ? wilayaCode.trim() : '';
    const cleanWilayaName = typeof wilayaName === 'string' ? wilayaName.trim() : '';
    const cleanMunicipality = typeof municipality === 'string' ? municipality.trim() : '';
    const cleanAddress = typeof address === 'string' ? address.trim() : '';

    if (cleanName.length < 3) {
      res.status(400).json({ error: 'Please enter your full name (at least 3 characters).' });
      return;
    }
    if (!isValidAlgerianMobile(cleanPhone)) {
      res.status(400).json({ error: 'Please enter a valid Algerian mobile number (05, 06, or 07).' });
      return;
    }
    if (!cleanWilayaCode || !cleanWilayaName) {
      res.status(400).json({ error: 'Please select your delivery wilaya.' });
      return;
    }
    if (!cleanMunicipality) {
      res.status(400).json({ error: 'Please select your municipality/city.' });
      return;
    }
    if (cleanAddress.length < 6) {
      res.status(400).json({ error: 'Please provide your exact office address or landmark.' });
      return;
    }

    const db = ensureDb();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const reference = `CLX-${cleanWilayaCode}-${randomSuffix}`;
    const order: OrderRecord = {
      reference,
      fullName: cleanName,
      phone: normalizePhone(cleanPhone),
      wilayaCode: cleanWilayaCode,
      wilayaName: cleanWilayaName,
      municipality: cleanMunicipality,
      address: cleanAddress,
      amountDa: 9900,
      status: 'pending_confirmation',
      createdAt: new Date().toISOString(),
    };

    db.orders.unshift(order);
    writeDb(db);
    res.status(201).json({ order });
  });

  app.get('/api/orders/:reference', (req, res) => {
    const db = ensureDb();
    const found = db.orders.find(
      (o) => o.reference.toLowerCase() === req.params.reference.toLowerCase()
    );
    if (!found) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    res.json({ order: found });
  });

  app.post('/api/migration-quotes', (req, res) => {
    const { doctorName, phone, currentSoftware, estimatedPatients, notes } = req.body ?? {};
    const cleanName = typeof doctorName === 'string' ? doctorName.trim() : '';
    const cleanPhone = typeof phone === 'string' ? phone.trim() : '';
    const cleanSoftware = typeof currentSoftware === 'string' ? currentSoftware.trim() : '';
    if (cleanName.length < 3 || !isValidAlgerianMobile(cleanPhone) || !cleanSoftware) {
      res.status(400).json({
        error: 'Please fill in your name, valid Algerian mobile number (05/06/07), and current software.',
      });
      return;
    }

    const db = ensureDb();
    const record: MigrationQuoteRecord = {
      id: `MIG-${Date.now().toString().slice(-6)}`,
      doctorName: cleanName,
      phone: normalizePhone(cleanPhone),
      currentSoftware: cleanSoftware,
      estimatedPatients: typeof estimatedPatients === 'string' ? estimatedPatients.trim() : '1000-5000',
      notes: typeof notes === 'string' ? notes.trim() : '',
      createdAt: new Date().toISOString(),
    };
    db.migrationQuotes.unshift(record);
    writeDb(db);
    res.status(201).json({ quote: record });
  });

  app.post('/api/testimonials', (req, res) => {
    const { doctorName, specialty, wilaya, message } = req.body ?? {};
    const cleanName = typeof doctorName === 'string' ? doctorName.trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';
    if (cleanName.length < 3 || cleanMessage.length < 10) {
      res.status(400).json({ error: 'Please include your name and feedback (at least 10 characters).' });
      return;
    }
    const db = ensureDb();
    const item: TestimonialRecord = {
      id: `TST-${Date.now().toString().slice(-6)}`,
      doctorName: cleanName,
      specialty: typeof specialty === 'string' ? specialty.trim() : 'General Medicine',
      wilaya: typeof wilaya === 'string' ? wilaya.trim() : 'Alger',
      message: cleanMessage,
      createdAt: new Date().toISOString(),
    };
    db.testimonials.unshift(item);
    writeDb(db);
    res.status(201).json({ testimonial: item });
  });

  app.get('/api/demo-state', (_req, res) => {
    const db = ensureDb();
    res.json({ demoState: db.demoState });
  });

  app.put('/api/demo-state', (req, res) => {
    const { demoState } = req.body ?? {};
    if (!demoState || typeof demoState !== 'object') {
      res.status(400).json({ error: 'Invalid demo state payload.' });
      return;
    }
    const db = ensureDb();
    db.demoState = demoState;
    writeDb(db);
    res.json({ ok: true });
  });

  app.post('/api/demo-state/reset', (_req, res) => {
    const db = ensureDb();
    db.demoState = null;
    writeDb(db);
    res.json({ ok: true });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ClinixOS Pro server listening on http://localhost:${PORT}`);
  });
}

startServer();
