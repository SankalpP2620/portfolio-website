const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(bodyParser.json());

// Serve frontend static files
const clientPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(clientPath));

// Ensure data directory and contacts file
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
const contactsFile = path.join(dataDir, 'contacts.json');
if (!fs.existsSync(contactsFile)) fs.writeFileSync(contactsFile, '[]', 'utf8');

// API to receive contact form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, message required' });
  }
  try {
    const items = JSON.parse(fs.readFileSync(contactsFile, 'utf8'));
    const entry = { id: Date.now(), name, email, message, created_at: new Date().toISOString() };
    items.push(entry);
    fs.writeFileSync(contactsFile, JSON.stringify(items, null, 2), 'utf8');
    res.json({ ok: true, id: entry.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

// Optional: view saved contacts in JSON (for your local admin)
app.get('/api/contacts', (req, res) => {
  const items = JSON.parse(fs.readFileSync(contactsFile, 'utf8'));
  res.json(items);
});

// Fallback to index.html for any other routes (single page behavior)
app.get('*', (req, res) => {
  res.sendFile(path.join(clientPath, 'index.html'));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
