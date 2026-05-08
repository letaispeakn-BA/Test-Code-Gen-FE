import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogIn } from 'lucide-react';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Placeholder — no actual auth logic
  };

  return (
    <main className="container py-5" style={{ maxWidth: '480px' }}>
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4 p-md-5">
          {/* Header */}
          <div className="text-center mb-4">
            <div className="mb-3">
              <LogIn size={40} className="text-dark" aria-hidden="true" />
            </div>
            <h1 className="h4 fw-bold mb-1">Welcome Back</h1>
            <p className="text-muted small">Sign in to your account to continue</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="login-email" className="form-label small fw-semibold">
                Email address
              </label>
              <input
                type="email"
                id="login-email"
                className="form-control"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center">
                <label htmlFor="login-password" className="form-label small fw-semibold mb-0">
                  Password
                </label>
                <Link to="#" className="small text-decoration-none">
                  Forgot password?
                </Link>
              </div>
              <input
                type="password"
                id="login-password"
                className="form-control mt-1"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <div className="form-check mb-4">
              <input
                type="checkbox"
                id="remember-me"
                className="form-check-input"
              />
              <label htmlFor="remember-me" className="form-check-label small">
                Remember me
              </label>
            </div>

            <button type="submit" className="btn btn-dark w-100 mb-3">
              Sign In
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-muted small mb-0">
            Don&apos;t have an account?{' '}
            <Link to="#" className="text-decoration-none fw-semibold">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
