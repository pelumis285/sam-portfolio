const express = require('express');
const mysql = require('mysql2/promise');

const requiredEnvironment = [
  'PORTFOLIO_DB_HOST',
  'PORTFOLIO_DB_USER',
  'PORTFOLIO_DB_PASSWORD',
  'PORTFOLIO_DB_NAME',
];

const missingEnvironment = requiredEnvironment.filter((name) => !process.env[name]);
if (missingEnvironment.length > 0) {
  console.error(`Missing required environment variables: ${missingEnvironment.join(', ')}`);
  process.exit(1);
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '2mb' }));

const database = mysql.createPool({
  host: process.env.PORTFOLIO_DB_HOST,
  port: Number(process.env.PORTFOLIO_DB_PORT || 3306),
  user: process.env.PORTFOLIO_DB_USER,
  password: process.env.PORTFOLIO_DB_PASSWORD,
  database: process.env.PORTFOLIO_DB_NAME,
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 5,
});

function requireAdminToken(req, res, next) {
  const configuredToken = process.env.ADMIN_API_TOKEN;
  const receivedToken = req.get('authorization')?.replace(/^Bearer\s+/i, '');

  if (!configuredToken || !receivedToken || receivedToken !== configuredToken) {
    return res.status(401).json({ message: 'Unauthorized.' });
  }

  return next();
}

app.get('/api/health', async (_req, res) => {
  try {
    await database.query('SELECT 1');
    res.json({ ok: true });
  } catch {
    res.status(503).json({ ok: false });
  }
});

app.get('/api/portfolio', async (_req, res) => {
  try {
    const [rows] = await database.query(
      'SELECT content FROM portfolio_content WHERE id = 1 LIMIT 1'
    );
    const content = rows[0]?.content ? JSON.parse(rows[0].content) : {};
    res.json(content);
  } catch (error) {
    console.error('Unable to load portfolio content.', error);
    res.status(500).json({ message: 'Unable to load portfolio content.' });
  }
});

app.post('/api/portfolio', requireAdminToken, async (req, res) => {
  try {
    const content = JSON.stringify(req.body);
    await database.query(
      'INSERT INTO portfolio_content (id, content) VALUES (1, ?) ON DUPLICATE KEY UPDATE content = VALUES(content)',
      [content]
    );
    res.json({ message: 'Portfolio saved successfully.' });
  } catch (error) {
    console.error('Unable to save portfolio content.', error);
    res.status(500).json({ message: 'Unable to save portfolio content.' });
  }
});

const port = Number(process.env.PORT || 3001);
app.listen(port, () => console.log(`Portfolio API listening on port ${port}.`));
