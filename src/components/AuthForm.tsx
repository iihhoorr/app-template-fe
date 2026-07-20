import { useState } from 'react';
import { signIn, signUp } from '../lib/auth-client';
import './AuthForm.css';

type Mode = 'signin' | 'signup';

export function AuthForm() {
  const [mode, setMode] = useState<Mode>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSocial = async (provider: 'google' | 'facebook') => {
    setError('');
    setLoading(true);
    try {
      const { error } = await signIn.social({
        provider,
        callbackURL: window.location.origin,
        errorCallbackURL: window.location.origin,
      });
      if (error) setError(error.message ?? `${provider} sign in failed`);
    } catch {
      setError('Something went wrong');
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'signup') {
        const { error } = await signUp.email({ name, email, password });
        if (error) setError(error.message ?? 'Sign up failed');
      } else {
        const { error } = await signIn.email({ email, password });
        if (error) setError(error.message ?? 'Sign in failed');
      }
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form">
      <div className="auth-tabs">
        <button
          className={mode === 'signin' ? 'active' : ''}
          onClick={() => {
            setMode('signin');
            setError('');
          }}
        >
          Sign in
        </button>
        <button
          className={mode === 'signup' ? 'active' : ''}
          onClick={() => {
            setMode('signup');
            setError('');
          }}
        >
          Sign up
        </button>
      </div>

      <div className="auth-social">
        <button
          type="button"
          className="auth-social-btn google"
          onClick={() => handleSocial('google')}
          disabled={loading}
        >
          Continue with Google
        </button>
        <button
          type="button"
          className="auth-social-btn facebook"
          onClick={() => handleSocial('facebook')}
          disabled={loading}
        >
          Continue with Facebook
        </button>
      </div>

      <div className="auth-divider">
        <span>or</span>
      </div>

      <form onSubmit={handleSubmit}>
        {mode === 'signup' && (
          <label>
            Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </label>
        )}

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>

        {error && <p className="auth-error">{error}</p>}

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? 'Loading…' : mode === 'signin' ? 'Sign in' : 'Create account'}
        </button>
      </form>
    </div>
  );
}
