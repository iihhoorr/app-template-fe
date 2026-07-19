import './App.css';
import { AuthForm } from './components/AuthForm';
import { signOut, useSession } from './lib/auth-client';

function App() {
  const { data: session, isPending } = useSession();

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
    </section>
  );
}

export default App;
