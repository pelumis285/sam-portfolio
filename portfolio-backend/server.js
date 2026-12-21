require('dotenv').config();

const express = require('express');
const session = require('express-session');
const pgSession = require('connect-pg-simple')(session);
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const requiredEnvironment = ['DATABASE_URL', 'SESSION_SECRET'];
const missingEnvironment = requiredEnvironment.filter((name) => !process.env[name]);

if (missingEnvironment.length > 0) {
  console.error(`Missing required environment variables: ${missingEnvironment.join(', ')}`);
  process.exit(1);
}

const app = express();
const port = Number(process.env.PORT || 3001);
const isProduction = process.env.NODE_ENV === 'production';
const database = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  idleTimeoutMillis: 30_000,
});

const loginAttempts = new Map();
const loginWindowMs = 15 * 60 * 1000;
const maximumAttempts = 8;

app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use((_, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  next();
});

app.use(session({
  store: new pgSession({
    pool: database,
    createTableIfMissing: true,
  }),
  name: 'sam_portfolio_session',
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction,
    maxAge: 1000 * 60 * 60 * 8,
  },
}));

function requireAdmin(req, res, next) {
  if (!req.session?.adminUserId) {
    return res.status(401).json({ message: 'Authentication required.' });
  }
  return next();
}

function canAttemptLogin(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);

  if (!entry || now - entry.startedAt > loginWindowMs) {
    loginAttempts.set(ip, { startedAt: now, count: 1 });
    return true;
  }

  entry.count += 1;
  return entry.count <= maximumAttempts;
}

function clearLoginAttempts(ip) {
  loginAttempts.delete(ip);
}

app.get('/api/health', async (_req, res) => {
  try {
    await database.query('SELECT 1');
    return res.json({ ok: true });
  } catch (error) {
    console.error('Health check failed.', error);
    return res.status(503).json({ ok: false });
  }
});

app.get('/api/portfolio', async (_req, res) => {
  try {
    const { rows } = await database.query(
      'SELECT content FROM portfolio_content WHERE id = 1 LIMIT 1'
    );
    return res.json(rows[0]?.content || {});
  } catch (error) {
    console.error('Unable to load portfolio content.', error);
    return res.status(500).json({ message: 'Unable to load portfolio content.' });
  }
});

app.put('/api/portfolio', requireAdmin, async (req, res) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ message: 'Portfolio content must be an object.' });
  }

  try {
    await database.query(
      `INSERT INTO portfolio_content (id, content)
       VALUES (1, $1::jsonb)
       ON CONFLICT (id) DO UPDATE SET content = EXCLUDED.content, updated_at = NOW()`,
      [JSON.stringify(req.body)]
    );
    return res.json({ message: 'Portfolio saved successfully.' });
  } catch (error) {
    console.error('Unable to save portfolio content.', error);
    return res.status(500).json({ message: 'Unable to save portfolio content.' });
  }
});

app.get('/api/auth/status', (req, res) => {
  return res.json({
    authenticated: Boolean(req.session?.adminUserId),
    username: req.session?.adminUsername || null,
  });
});

app.post('/api/auth/login', async (req, res) => {
  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const ip = req.ip || 'unknown';

  if (!canAttemptLogin(ip)) {
    return res.status(429).json({ message: 'Too many login attempts. Try again later.' });
  }

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  try {
    const { rows } = await database.query(
      'SELECT id, username, password_hash FROM admin_users WHERE username = $1 AND is_active = TRUE LIMIT 1',
      [username]
    );
    const user = rows[0];
    const valid = user && await bcrypt.compare(password, user.password_hash);

    if (!valid) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }

    req.session.regenerate((error) => {
      if (error) {
        console.error('Unable to create login session.', error);
        return res.status(500).json({ message: 'Unable to sign in right now.' });
      }

      req.session.adminUserId = user.id;
      req.session.adminUsername = user.username;
      clearLoginAttempts(ip);
      return req.session.save((saveError) => {
        if (saveError) {
          console.error('Unable to save login session.', saveError);
          return res.status(500).json({ message: 'Unable to sign in right now.' });
        }
        return res.json({ authenticated: true, username: user.username });
      });
    });
  } catch (error) {
    console.error('Unable to process login.', error);
    return res.status(500).json({ message: 'Unable to sign in right now.' });
  }
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      console.error('Unable to end session.', error);
      return res.status(500).json({ message: 'Unable to log out right now.' });
    }
    res.clearCookie('sam_portfolio_session');
    return res.json({ authenticated: false });
  });
});

app.listen(port, '127.0.0.1', () => {
  console.log(`Sam Portfolio API listening on 127.0.0.1:${port}`);
});
