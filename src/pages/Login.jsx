import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { KeyRound, ShieldAlert, Lock, User, Terminal, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('resident'); // 'resident' or 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cluster, setCluster] = useState('Kyoto Shinjuku Node (Cluster Alpha)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setTimeout(() => {
          if (activeTab === 'admin') {
            navigate('/admin');
          } else {
            navigate('/dashboard');
          }
        }, 2000);
      }, 2500);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setEmail('');
    setPassword('');
  };

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      {/* Background Scrapbook Grid */}
      <div className="absolute inset-0 scrapbook-grid opacity-20 pointer-events-none" />

      {/* Decorative Background Secure Node entry Sketch Card */}
      <div className="absolute top-24 left-8 w-40 p-1.5 bg-theme-paper-light border border-theme-ink shadow-md rotate-6 opacity-75 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-500 select-none pointer-events-none hidden xl:block z-0">
        <div className="border border-dashed border-theme-ink/30 p-1 flex flex-col items-center">
          <img src="/hanging_decor.jpg" alt="Study room design" className="w-full object-contain mix-blend-multiply" />
          <span className="text-[7px] font-serif text-theme-ink-light tracking-widest uppercase mt-1">SECURE NODE ENTRY</span>
        </div>
      </div>
       <div className="absolute top-180 right-8 -translate-y-1/2 w-44 p-1.5 bg-theme-paper-light border border-theme-ink shadow-md -rotate-3 opacity-75 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-500 select-none pointer-events-none hidden xl:block z-0">
        <div className="border border-dashed border-theme-ink/30 p-1 flex flex-col items-center">
          <img src="/hanging_decor.jpg" alt="Workspace lounge sketch" className="w-full object-contain mix-blend-multiply" />
          <span className="text-[7px] font-serif text-theme-ink-light tracking-widest uppercase mt-1"></span>
        </div>
      </div>

      <div className="w-full max-w-md relative z-10">
        
        {/* Portal Icon Logo */}
        <div className="text-center mb-8 space-y-2">
          <div className="w-12 h-12 rounded-full bg-theme-terracotta border border-theme-ink flex items-center justify-center mx-auto shadow-md">
            <KeyRound className="w-5 h-5 text-theme-paper" />
          </div>
          <h1 className="font-serif text-lg font-black tracking-widest text-theme-text-light uppercase">
            HOMELIKE <span className="text-theme-terracotta">GUEST REGISTER</span>
          </h1>
          <p className="text-xs text-theme-mustard font-serif font-bold">
            — Authenticate to access your residency credentials
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-theme-paper-light dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded p-1 mb-6 font-serif text-xs font-bold text-theme-mustard">
          <button
            onClick={() => {
              setActiveTab('resident');
              handleReset();
            }}
            className={`flex-1 py-2.5 rounded transition-all cursor-pointer ${
              activeTab === 'resident'
                ? 'bg-theme-terracotta text-theme-paper font-black'
                : 'text-theme-mustard hover:text-theme-text-light'
            }`}
          >
            Resident Guest
          </button>
          <button
            onClick={() => {
              setActiveTab('admin');
              handleReset();
            }}
            className={`flex-1 py-2.5 rounded transition-all cursor-pointer ${
              activeTab === 'admin'
                ? 'bg-theme-terracotta text-theme-paper font-black'
                : 'text-theme-mustard hover:text-theme-text-light'
            }`}
          >
            System Admin Ledger
          </button>
        </div>

        {/* Portal Card */}
        <div className="paper-sheet rounded-lg p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 halftone-bg pointer-events-none" />

          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-6 text-left relative z-10">
              {/* Header Title */}
              <div className="pb-4 border-b border-theme-ink/30 flex justify-between items-center text-xs font-serif font-bold text-theme-ink-light">
                <span className="text-theme-terracotta uppercase font-black tracking-widest">
                  {activeTab === 'resident' ? 'Guest Authentication' : 'Admin Credentials'}
                </span>
              
              </div>

              {/* Inputs */}
              <div className="space-y-4 font-serif text-xs font-bold text-theme-ink">
                {/* Node cluster choice (Resident Only) */}
                {activeTab === 'resident' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-theme-ink-light uppercase tracking-wider">Regional Desk Node</label>
                    <select
                      value={cluster}
                      onChange={(e) => setCluster(e.target.value)}
                      className="w-full px-4 py-2.5 bg-theme-paper-light border border-theme-ink rounded text-xs text-theme-ink-light focus:outline-none focus:border-theme-terracotta font-serif font-bold"
                    >
                      <option>Kyoto Shinjuku Node (Cluster Alpha)</option>
                      <option>Kyoto Higashiyama Node (Cluster Beta)</option>
                      <option>Kyoto Kamigyo Node (Cluster Gamma)</option>
                    </select>
                  </div>
                )}

                {/* Email / Username */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-theme-ink-light uppercase tracking-wider flex items-center">
                    <User className="w-3.5 h-3.5 mr-1.5 text-theme-terracotta" /> 
                    {activeTab === 'resident' ? 'Resident Email' : 'Admin Username'}
                  </label>
                  <input
                    type={activeTab === 'resident' ? 'email' : 'text'}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={activeTab === 'resident' ? 'name@domain.com' : 'admin_sec_node'}
                    className="w-full px-4 py-2.5 bg-theme-paper-light border border-theme-ink rounded text-sm text-theme-ink focus:outline-none focus:border-theme-terracotta font-mono placeholder-theme-ink-light/40"
                  />
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] text-theme-ink-light uppercase tracking-wider flex items-center">
                      <Lock className="w-3.5 h-3.5 mr-1.5 text-theme-terracotta" /> Password
                    </label>
                    <a href="#" className="text-[9px] text-theme-ink-light hover:text-theme-terracotta underline transition-colors">
                      RESET PHRASE
                    </a>
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-4 py-2.5 bg-theme-paper-light border border-theme-ink rounded text-sm text-theme-ink focus:outline-none focus:border-theme-terracotta font-mono placeholder-theme-ink-light/40"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-theme-terracotta text-theme-paper font-serif font-black uppercase tracking-wider text-xs rounded border border-theme-ink shadow-[3px_3px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_var(--color-theme-ink)] transition-all cursor-pointer mt-2"
              >
                {isSubmitting ? (
                  <span>AUTHENTICATING SECURE LEDGER...</span>
                ) : (
                  <span className="flex items-center justify-center">
                    <span>AUTHENTICATE LEDGER</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1.5" />
                  </span>
                )}
              </button>
            </form>
          ) : (
            /* Auth success layout */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 text-center space-y-6 font-serif text-xs font-bold text-theme-ink-light relative z-10"
            >
              <div className="w-14 h-14 rounded-full bg-theme-sage/10 border-2 border-theme-sage flex items-center justify-center mx-auto text-theme-sage animate-bounce -rotate-6">
                <span className="font-serif font-black text-sm">認可</span>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-base font-black text-theme-ink uppercase tracking-wider">LEDGER SESSION SYNCED</h3>
                <p className="text-xs text-theme-ink-light font-sans font-medium">
                  Access key successfully synced with client ledger.
                </p>
              </div>

              {/* Console logs */}
              <div className="p-4 bg-theme-paper-light border border-theme-ink rounded text-left text-[11px] space-y-1 shadow-[2px_2px_0px_var(--color-theme-ink)]">
                <p>&gt; validating guest ledger signature...</p>
                <p>&gt; checking cluster authentication node...</p>
                <p className="text-theme-sage">✔ Signature accepted. Guest keys synced.</p>
                <p className="text-theme-terracotta">✔ Welcome back, {email.split('@')[0] || 'User'}. Redirection active.</p>
              </div>

              <button
                onClick={handleReset}
                className="px-4 py-2 border border-theme-ink rounded text-theme-ink hover:bg-theme-ink/5 transition-colors uppercase text-[9px] font-black tracking-widest cursor-pointer"
              >
                Disconnect Session
              </button>
            </motion.div>
          )}
        </div>

        {/* Security Warning Notice */}
        <div className="mt-6 flex items-start space-x-2 p-3 bg-theme-paper/40 border border-theme-ink text-[10px] font-serif font-bold text-theme-ink-light rounded text-left shadow-[2px_2px_0px_var(--color-theme-ink)]">
          <ShieldAlert className="w-4 h-4 shrink-0 text-theme-terracotta mt-0.5" />
          <span>
            Authorized access only. All guest registry handshakes, credentials syncs, and client nodes are recorded under local security protocol HH-1982.
          </span>
        </div>

      </div>
    </div>
  );
}
