require('dotenv').config();

const readline = require('readline');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const username = process.argv[2]?.trim();
if (!username) {
  console.error('Usage: npm run create-admin -- <username>');
  process.exit(1);
}

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required.');
  process.exit(1);
}

function promptPassword() {
  return new Promise((resolve) => {
    const input = process.stdin;
    const output = process.stdout;
    let password = '';

    output.write('New admin password: ');
    input.setRawMode(true);
    input.resume();
    input.setEncoding('utf8');
    input.on('data', (character) => {
      if (character === '\n' || character === '\r' || character === '\u0004') {
        input.setRawMode(false);
        input.pause();
        output.write('\n');
        resolve(password);
      } else if (character === '\u0003') {
        process.exit(1);
      } else if (character === '\u007f') {
        password = password.slice(0, -1);
      } else {
        password += character;
      }
    });
  });
}

(async () => {
  const password = await promptPassword();
  if (password.length < 12) {
    console.error('Use a password with at least 12 characters.');
    process.exit(1);
  }

  const hash = await bcrypt.hash(password, 12);
  const database = new Pool({ connectionString: process.env.DATABASE_URL });

  try {
    await database.query(
      `INSERT INTO admin_users (username, password_hash, is_active)
       VALUES ($1, $2, TRUE)
       ON CONFLICT (username)
       DO UPDATE SET password_hash = EXCLUDED.password_hash, is_active = TRUE, updated_at = NOW()`,
      [username, hash]
    );
    console.log(`Admin user "${username}" is ready.`);
  } finally {
    await database.end();
  }
})().catch((error) => {
  console.error('Unable to create admin user.', error);
  process.exit(1);
});
