const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Your IONOS Database Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'samuel_user',
  password: 'Oyololawa@123',
  database: 'portfolio_db'
});

db.connect(err => {
  if (err) {
    console.error('Error connecting to IONOS:', err);
    return;
  }
  console.log('Successfully connected to IONOS MySQL Database!');
});

// GET the data from IONOS
app.get('/api/portfolio', (req, res) => {
  db.query('SELECT content FROM portfolio_content WHERE id = 1', (err, results) => {
    if (err) return res.status(500).send(err);
    // If the database is empty, send an empty object
    const data = results[0]?.content ? JSON.parse(results[0].content) : {};
    res.json(data);
  });
});

// SAVE the data to IONOS
app.post('/api/portfolio', (req, res) => {
  const data = JSON.stringify(req.body);
  db.query('UPDATE portfolio_content SET content = ? WHERE id = 1', [data], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: 'Saved successfully to IONOS!' });
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));