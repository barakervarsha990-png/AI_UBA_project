import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Radar, Lock, UserCheck, Shield, Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('ChangeMe123!');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(username, password);
    if (res.success) {
      if (res.user.role === 'employee') {
        navigate('/employee-portal');
      } else {
        navigate('/');
      }
    }
  };

  const setPreset = (u, p) => {
    setUsername(u);
    setPassword(p);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(ellipse at 50% 25%, rgba(37, 99, 235, 0.18), transparent 70%), #0B1220',
        padding: 20,
      }}
    >
      <div className="card" style={{ width: 450, padding: '36px 32px', border: '1px solid #26364D', boxShadow: '0 12px 40px rgba(0, 0, 0, 0.7), 0 0 20px rgba(56, 189, 248, 0.12)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(56, 189, 248, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
            <Radar size={22} color="#38BDF8" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: 1, color: 'var(--text-hi)' }}>
            SENTINEL
          </span>
        </div>
        <div style={{ color: 'var(--signal-cyan)', fontSize: 11.5, fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', marginBottom: 20, fontWeight: 600 }}>
          AI-DRIVEN USER BEHAVIOUR ANALYTICS (UBA)
        </div>

        <div
          style={{
            background: 'rgba(56, 189, 248, 0.08)',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            borderRadius: 8,
            padding: '12px 14px',
            marginBottom: 20,
            fontSize: 12,
            color: 'var(--text-hi)',
          }}
        >
          <div style={{ fontWeight: 600, color: 'var(--signal-cyan)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>🏢 Company Policy Notice:</span>
          </div>
          <div>Permitted Employee Login: <strong style={{ color: '#F8FAFC' }}>10:00 AM – 10:30 AM IST</strong></div>
          <div>Authorized Location: <strong style={{ color: '#F8FAFC' }}>Bengaluru, Karnataka, India</strong></div>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="label-sm" style={{ display: 'block', marginBottom: 5 }}>
            Username
          </label>
          <input
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', marginBottom: 14 }}
            placeholder="Username"
            autoFocus
            required
          />

          <label className="label-sm" style={{ display: 'block', marginBottom: 5 }}>
            Password
          </label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', marginBottom: 16 }}
            placeholder="••••••••••••"
            required
          />

          {error && (
            <div
              style={{
                color: '#EF4444',
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                padding: '10px 14px',
                borderRadius: 8,
                fontSize: 12.5,
                marginBottom: 16,
                lineHeight: 1.4,
              }}
            >
              {error}
            </div>
          )}

          <button
            className="btn btn-primary"
            type="submit"
            disabled={loading}
            style={{ width: '100%', justifyContent: 'center', padding: '11px 16px', fontSize: 14 }}
          >
            <Lock size={15} />
            {loading ? 'Authenticating & Verifying Policy…' : 'Sign In to SOC'}
          </button>
        </form>

        {/* Quick Demo Credentials */}
        <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
          <div style={{ fontSize: 11, textTransform: 'uppercase', color: 'var(--text-mid)', letterSpacing: 0.5, marginBottom: 8, fontWeight: 600 }}>
            Quick Demo Account Select:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <button
              type="button"
              className="btn btn-outline"
              style={{ fontSize: 11.5, padding: '7px 12px', justifyContent: 'flex-start', textAlign: 'left', background: 'rgba(16, 27, 45, 0.6)' }}
              onClick={() => setPreset('admin', 'ChangeMe123!')}
            >
              <Shield size={14} color="#38BDF8" />
              <span><strong style={{ color: '#F8FAFC' }}>SOC Administrator</strong> (admin / ChangeMe123!)</span>
            </button>
            <button
              type="button"
              className="btn btn-outline"
              style={{ fontSize: 11.5, padding: '7px 12px', justifyContent: 'flex-start', textAlign: 'left', background: 'rgba(16, 27, 45, 0.6)' }}
              onClick={() => setPreset('manager', 'ManagerDemo123!')}
            >
              <Briefcase size={14} color="#A78BFA" />
              <span><strong style={{ color: '#F8FAFC' }}>Security Manager</strong> (manager / ManagerDemo123!)</span>
            </button>
            <button
              type="button"
              className="btn btn-outline"
              style={{ fontSize: 11.5, padding: '7px 12px', justifyContent: 'flex-start', textAlign: 'left', background: 'rgba(16, 27, 45, 0.6)' }}
              onClick={() => setPreset('barakervarsha990', 'EmployeeDemo123!')}
            >
              <UserCheck size={14} color="#2DD4BF" />
              <span><strong style={{ color: '#F8FAFC' }}>Employee: Varsha Baraker</strong> (barakervarsha990 / EmployeeDemo123!)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
