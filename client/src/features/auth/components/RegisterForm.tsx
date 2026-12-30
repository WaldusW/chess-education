import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export function RegisterForm() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(''); setBusy(true);
    try { await register(email, password); nav('/'); }
    catch (err) { setError(err instanceof Error ? err.message : 'Register failed'); }
    finally { setBusy(false); }
  }

  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 320, padding: 24 }}>
      <h2>Register</h2>
      <input type="email" placeholder="Email" value={email}
        onChange={e => setEmail(e.target.value)} required />
      <input type="password" placeholder="Password (min 8)" value={password}
        onChange={e => setPassword(e.target.value)} minLength={8} required />
      <button type="submit" disabled={busy}>{busy ? '...' : 'Register'}</button>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
    </form>
  );
}
