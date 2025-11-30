const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'OK', message: 'PesaGate Backend is LIVE!' });
});

app.post('/api/parse', (req, res) => {
  res.json({ message: 'Parser endpoint ready.' });
});

app.listen(PORT, () => {
  console.log(`✅ PesaGate backend running on port ${PORT}`);
});