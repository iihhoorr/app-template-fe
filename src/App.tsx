import { useState } from 'react';
import './App.css';
import { AuthForm } from './components/AuthForm';
import { signOut, useSession } from './lib/auth-client';

type ApiStatus = 'idle' | 'loading' | 'ok' | 'error';

function App() {
  const { data: session, isPending } = useSession();
  const [apiStatus, setApiStatus] = useState<ApiStatus>('idle');
  const [apiMessage, setApiMessage] = useState('');

  const testApi = async () => {
    setApiStatus('loading');
    try {
      const res = await fetch('http://localhost:3000/');
      const text = await res.text();
      setApiMessage(text);
      setApiStatus('ok');
    } catch {
      setApiMessage('Could not reach BE — is it running?');
      setApiStatus('error');
    }
  };

  if (isPending) {
    return (
      <section id="center">
        <p>Loading…</p>
      </section>
    );
  }

  if (session?.user) {
    return (
      <section id="center">
        <div className="user-card">
          <h1>Welcome, {session.user.name} 👋</h1>
          <p className="user-email">{session.user.email}</p>
          <p className="user-status">✅ BE auth is working!</p>
          <button
            className="counter"
            onClick={() => signOut()}
          >
            Sign out
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="center">
      <h1>Children App</h1>
      <p>Sign in or create an account to get started</p>
      <AuthForm />
      <div className="api-test">
        <button className="counter" onClick={testApi} disabled={apiStatus === 'loading'}>
          {apiStatus === 'loading' ? 'Testing…' : 'Test API connection'}
        </button>
        {apiStatus !== 'idle' && (
          <p className={`api-result api-result--${apiStatus}`}>
            {apiStatus === 'ok' ? `✅ ${apiMessage}` : `❌ ${apiMessage}`}
          </p>
        )}
      </div>
    </section>
  );
}

export default App;
