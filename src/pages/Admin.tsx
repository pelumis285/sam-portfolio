import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

export default function Admin() {
  return (
    <main className="min-h-screen bg-dark-950 px-4 py-16 text-white">
      <section className="mx-auto max-w-lg glass-card rounded-2xl p-8 text-center">
        <ShieldAlert className="mx-auto mb-4 h-10 w-10 text-amber-400" />
        <h1 className="font-display text-2xl font-bold">Admin access is unavailable</h1>
        <p className="mt-3 text-dark-300">
          This portfolio does not expose browser-only admin credentials. Secure
          server-side authentication must be configured before administration is
          re-enabled.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-xl bg-primary-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-500"
        >
          Back to portfolio
        </Link>
      </section>
    </main>
  );
}
