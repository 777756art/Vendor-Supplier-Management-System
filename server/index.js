import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(bodyParser.json());

// Helper to read DB
const readDB = () => {
    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return { vendors: [], purchases: [] };
    }
};

// Helper to write DB
const writeDB = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// Vendors API
app.get('/api/vendors', (req, res) => {
    const db = readDB();
    res.json(db.vendors);
});

app.post('/api/vendors', (req, res) => {
    const db = readDB();
    const newVendor = req.body;
    if (!newVendor.id) newVendor.id = Date.now().toString();
    db.vendors.push(newVendor);
    writeDB(db);
    res.status(201).json(newVendor);
});

app.delete('/api/vendors/:id', (req, res) => {
    const db = readDB();
    db.vendors = db.vendors.filter(v => v.id !== req.params.id);
    writeDB(db);
    res.status(204).end();
});

// Purchases API
app.get('/api/purchases', (req, res) => {
    const db = readDB();
    res.json(db.purchases);
});

app.post('/api/purchases', (req, res) => {
    const db = readDB();
    const newPurchase = req.body;
    if (!newPurchase.id) newPurchase.id = Date.now().toString();
    db.purchases.push(newPurchase);
    writeDB(db);
    res.status(201).json(newPurchase);
});

app.delete('/api/purchases/:id', (req, res) => {
    const db = readDB();
    db.purchases = db.purchases.filter(p => p.id !== req.params.id);
    writeDB(db);
    res.status(204).end();
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});

