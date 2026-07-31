import { useNavigate } from 'react-router-dom';
import { ShieldPlus, Smartphone, Monitor, ChevronRight, Bot, Shield, Database } from 'lucide-react';
import { DarkModeToggle } from '../components/DarkModeToggle';
import { Footer } from '../components/Footer';

export function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] dark:bg-[#0B1628]">
      <header className="bg-white dark:bg-[#1C2A43] border-b border-[#DFE1E6] dark:border-[#2C3E5D] px-4 py-3">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 hover:opacity-75 transition-opacity touch-target p-2 -ml-2"
          >
            <ShieldPlus size={24} color="#00875A" strokeWidth={2} />
            <span className="text-base font-bold text-[#172B4D] dark:text-white">Dawa Scout</span>
          </button>
          <DarkModeToggle />
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 py-12 max-w-3xl mx-auto w-full">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-2xl bg-[#E3FCEF] dark:bg-[#00875A]/20 flex items-center justify-center mx-auto mb-5">
            <ShieldPlus size={32} color="#00875A" strokeWidth={2} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#172B4D] dark:text-white mb-3 leading-tight">
            AI-Powered Triage for<br className="hidden sm:block" /> Rural Health Workers
          </h1>
          <p className="text-sm sm:text-base text-[#6B778C] dark:text-[#A5ADBA] max-w-md mx-auto leading-relaxed">
            Dawa Scout empowers Community Health Workers in Kenya with real-time AI triage aligned to Kenya IDSR thresholds — even offline.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {['Kenya IDSR 2023', 'Kisumu County', 'Offline-ready', 'GUARD-protected'].map(tag => (
              <span key={tag} className="px-3 py-1 rounded-full bg-white dark:bg-[#1C2A43] border border-[#DFE1E6] dark:border-[#2C3E5D] text-xs text-[#6B778C] dark:text-[#A5ADBA] font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Route cards */}
        <div className="grid sm:grid-cols-2 gap-4 w-full mb-12">
          <button
            onClick={() => navigate('/chw')}
            className="group bg-white dark:bg-[#1C2A43] rounded-2xl border border-[#DFE1E6] dark:border-[#2C3E5D] p-6 text-left hover:border-[#00875A] hover:shadow-lg transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-[#E3FCEF] dark:bg-[#00875A]/20 flex items-center justify-center mb-4">
              <Smartphone size={20} color="#00875A" strokeWidth={2} />
            </div>
            <h2 className="text-base font-bold text-[#172B4D] dark:text-white mb-1.5">
              CHW Mobile Interface
            </h2>
            <p className="text-sm text-[#6B778C] dark:text-[#A5ADBA] leading-relaxed mb-4">
              Scout Agent triage form for Community Health Workers in the field. Optimized for 360px mobile screens.
            </p>
            <div className="flex items-center gap-1.5 text-[#00875A] text-sm font-semibold group-hover:gap-2.5 transition-all">
              Open CHW View <ChevronRight size={16} strokeWidth={2} />
            </div>
          </button>

          <button
            onClick={() => navigate('/supervisor')}
            className="group bg-white dark:bg-[#1C2A43] rounded-2xl border border-[#DFE1E6] dark:border-[#2C3E5D] p-6 text-left hover:border-[#0052CC] hover:shadow-lg transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-[#E6F0FF] dark:bg-[#0052CC]/20 flex items-center justify-center mb-4">
              <Monitor size={20} color="#0052CC" strokeWidth={2} />
            </div>
            <h2 className="text-base font-bold text-[#172B4D] dark:text-white mb-1.5">
              Supervisor Dashboard
            </h2>
            <p className="text-sm text-[#6B778C] dark:text-[#A5ADBA] leading-relaxed mb-4">
              Guardian &amp; Hunter Agent command center. Review GUARD alerts, approve referrals, and monitor system health.
            </p>
            <div className="flex items-center gap-1.5 text-[#0052CC] text-sm font-semibold group-hover:gap-2.5 transition-all">
              Open Supervisor View <ChevronRight size={16} strokeWidth={2} />
            </div>
          </button>
        </div>

        {/* Architecture badges */}
        <div className="w-full bg-white dark:bg-[#1C2A43] rounded-2xl border border-[#DFE1E6] dark:border-[#2C3E5D] p-5">
          <p className="text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide mb-4">
            Multi-Agent Architecture
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: Bot, color: '#00875A', name: 'Scout Agent', desc: 'AI triage at point of care' },
              { icon: Shield, color: '#0052CC', name: 'Guardian Agent', desc: 'GUARD rails & supervisor alerts' },
              { icon: Database, color: '#36B37E', name: 'TRAIL Memory', desc: 'Immutable audit log for all cases' },
            ].map(({ icon: Icon, color, name, desc }) => (
              <div key={name} className="flex items-start gap-3 p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#0B1628]">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: color + '20' }}>
                  <Icon size={16} color={color} strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#172B4D] dark:text-white">{name}</p>
                  <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
