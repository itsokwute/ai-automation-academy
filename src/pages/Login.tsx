import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Fingerprint, ArrowRight, Cpu, Lock } from 'lucide-react';
import { Button } from '../components/Button';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [operatorId, setOperatorId] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setError('');
    
    try {
      await login(email, operatorId);
      navigate('/portal');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
      setIsAuthenticating(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 flex flex-col items-center justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden bg-[#050505]">
      <Helmet>
        <title>Student Portal Login | AI Automation Agency</title>
        <meta name="description" content="Access your Agentic OS dashboard, connect your APIs, and start building." />
      </Helmet>
      {/* Semiconductor Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0), linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)', 
                    backgroundSize: '32px 32px, 64px 64px, 64px 64px' }}>
      </div>

      <div className="relative z-10 w-full max-w-md p-6 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#0ff]/20 to-[#0ea5e9]/20 border border-[#0ea5e9]/30 mb-4 shadow-[0_0_20px_rgba(14,165,233,0.2)]">
            <Cpu className="h-8 w-8 text-[#0ff]" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Agentic OS Login</h1>
          <p className="text-gray-400 text-sm">Authenticate to access your automated workforce.</p>
        </div>

        <div className="glass-card p-8 border-[#0ff]/20 shadow-[0_0_30px_rgba(0,255,255,0.05)]">
          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          {/* Social Auth */}
          <button 
            type="button"
            className="w-full mb-6 flex items-center justify-center gap-3 py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium transition-colors group cursor-pointer"
            onClick={() => {
              setIsAuthenticating(true);
              setTimeout(() => {
                login('google-oauth@example.com', 'oauth-token');
                navigate('/portal');
              }, 1500);
            }}
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              <path d="M1 1h22v22H1z" fill="none"/>
            </svg>
            Continue with Google
          </button>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#0d0d0d] text-gray-500">Or continue with Operator ID</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Operator ID (Email)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Fingerprint className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#0ff] focus:ring-1 focus:ring-[#0ff] transition-all"
                  placeholder="joseph@example.com"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-300">Access Node (Security Key)</label>
                <a href="#" className="text-xs text-[#0ea5e9] hover:text-[#0ff] transition-colors">Forgot Node?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="password"
                  required
                  value={operatorId}
                  onChange={(e) => setOperatorId(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#0ff] focus:ring-1 focus:ring-[#0ff] transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              variant="neon" 
              className="w-full flex items-center justify-center gap-2 group"
              disabled={isAuthenticating}
            >
              {isAuthenticating ? (
                <>
                  <Shield className="h-5 w-5 animate-pulse" /> Authenticating...
                </>
              ) : (
                <>
                  Initialize Session <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-400">
            Don't have an access node? <Link to="/pricing" className="text-[#0ff] hover:text-white transition-colors">Apply for Cohort #12</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
