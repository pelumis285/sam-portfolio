require('dotenv').config();

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const express = require('express');
const session = require('express-session');
const multer = require('multer');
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
const uploadsDirectory = process.env.UPLOADS_DIR || '/var/lib/sam-portfolio/uploads';
const database = new Pool({ connectionString: process.env.DATABASE_URL, max: 5, idleTimeoutMillis: 30_000 });
const loginAttempts = new Map();
const loginWindowMs = 15 * 60 * 1000;
const maximumAttempts = 8;

fs.mkdirSync(uploadsDirectory, { recursive: true });

const allowedMimeTypes = new Set([
  'application/pdf',
  'application/zip',
  'application/x-zip-compressed',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'image/jpeg',
  'image/png',
  'image/webp',
]);
const allowedExtensions = new Set(['.pdf', '.zip', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.webp']);

const upload = multer({
  storage: multer.diskStorage({
    destination: (_request, _file, callback) => callback(null, uploadsDirectory),
    filename: (_request, file, callback) => {
      const extension = path.extname(file.originalname).toLowerCase();
      callback(null, `${crypto.randomUUID()}${extension}`);
    },
  }),
  limits: { fileSize: 32 * 1024 * 1024, files: 1 },
  fileFilter: (_request, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    callback(null, allowedMimeTypes.has(file.mimetype) && allowedExtensions.has(extension));
  },
});

app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use((_, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  next();
});
app.use(session({
  store: new pgSession({ pool: database, createTableIfMissing: true }),
  name: 'sam_portfolio_session',
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: isProduction, maxAge: 1000 * 60 * 60 * 8 },
}));

function requireAdmin(req, res, next) {
  if (!req.session?.adminUserId) return res.status(401).json({ message: 'Authentication required.' });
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

app.get('/api/health', async (_request, response) => {
  try {
    await database.query('SELECT 1');
    response.json({ ok: true });
  } catch (error) {
    console.error('Health check failed.', error);
    response.status(503).json({ ok: false });
  }
});

app.get('/api/portfolio', async (_request, response) => {
  try {
    const { rows } = await database.query('SELECT content FROM portfolio_content WHERE id = 1 LIMIT 1');
    response.json(rows[0]?.content || {});
  } catch (error) {
    console.error('Unable to load portfolio content.', error);
    response.status(500).json({ message: 'Unable to load portfolio content.' });
  }
});

app.put('/api/portfolio', requireAdmin, async (request, response) => {
  if (!request.body || typeof request.body !== 'object' || Array.isArray(request.body)) {
    return response.status(400).json({ message: 'Portfolio content must be an object.' });
  }
  try {
    await database.query(
      `INSERT INTO portfolio_content (id, content)
       VALUES (1, $1::jsonb)
       ON CONFLICT (id) DO UPDATE SET content = EXCLUDED.content, updated_at = NOW()`,
      [JSON.stringify(request.body)]
    );
    return response.json({ message: 'Portfolio saved successfully.' });
  } catch (error) {
    console.error('Unable to save portfolio content.', error);
    return response.status(500).json({ message: 'Unable to save portfolio content.' });
  }
});

app.get('/api/auth/status', (request, response) => {
  response.json({ authenticated: Boolean(request.session?.adminUserId), username: request.session?.adminUsername || null });
});

app.post('/api/auth/login', async (request, response) => {
  const username = typeof request.body?.username === 'string' ? request.body.username.trim() : '';
  const password = typeof request.body?.password === 'string' ? request.body.password : '';
  const ip = request.ip || 'unknown';

  if (!canAttemptLogin(ip)) return response.status(429).json({ message: 'Too many login attempts. Try again later.' });
  if (!username || !password) return response.status(400).json({ message: 'Username and password are required.' });

  try {
    const { rows } = await database.query(
      'SELECT id, username, password_hash FROM admin_users WHERE username = $1 AND is_active = TRUE LIMIT 1',
      [username]
    );
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return response.status(401).json({ message: 'Invalid username or password.' });
    }

    return request.session.regenerate((sessionError) => {
      if (sessionError) return response.status(500).json({ message: 'Unable to sign in right now.' });
      request.session.adminUserId = user.id;
      request.session.adminUsername = user.username;
      loginAttempts.delete(ip);
      return request.session.save((saveError) => {
        if (saveError) return response.status(500).json({ message: 'Unable to sign in right now.' });
        return response.json({ authenticated: true, username: user.username });
      });
    });
  } catch (error) {
    console.error('Unable to process login.', error);
    return response.status(500).json({ message: 'Unable to sign in right now.' });
  }
});

app.post('/api/auth/logout', (request, response) => {
  request.session.destroy((error) => {
    if (error) return response.status(500).json({ message: 'Unable to log out right now.' });
    response.clearCookie('sam_portfolio_session');
    return response.json({ authenticated: false });
  });
});

app.post('/api/uploads', requireAdmin, (request, response, next) => {
  upload.single('file')(request, response, (error) => {
    if (error) return next(error);
    if (!request.file) return response.status(400).json({ message: 'Choose a supported file up to 32 MB.' });
    return response.status(201).json({
      attachment: {
        id: crypto.randomUUID(),
        name: path.basename(request.file.originalname),
        url: `/api/uploads/${request.file.filename}`,
        type: request.file.mimetype,
        size: request.file.size,
      },
    });
  });
});

app.use('/api/uploads', express.static(uploadsDirectory, {
  dotfiles: 'deny',
  fallthrough: false,
  index: false,
  maxAge: '7d',
}));

app.use((error, _request, response, _next) => {
  if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
    return response.status(413).json({ message: 'Files must be 32 MB or smaller.' });
  }
  if (error instanceof multer.MulterError) {
    return response.status(400).json({ message: 'Unable to upload this file.' });
  }
  console.error('Unhandled API error.', error);
  return response.status(500).json({ message: 'Server error.' });
});

app.listen(port, '127.0.0.1', () => {
  console.log(`Sam Portfolio API listening on 127.0.0.1:${port}`);
});
