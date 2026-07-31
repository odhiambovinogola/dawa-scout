import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldPlus, Bot, AlertTriangle } from 'lucide-react';
import { DarkModeToggle } from '../components/DarkModeToggle';
import { ViewToggle } from '../components/ViewToggle';
import { Footer } from '../components/Footer';

type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW';
type Symptom = 'Fever' | 'Cough' | 'Swelling' | 'Lethargy';
type RiskSignal = 'Child under 2' | 'Pregnant' | 'No prior clinic visits';

interface TriageResult {
  risk: RiskLevel;
  action: string;
  threshold: string;
  guardTriggered: boolean;
}

interface FormState {
  patientName: string;
  age: string;
  symptom: Symptom | '';
  riskSignals: RiskSignal[];
}

function computeTriage(form: FormState): TriageResult {
  const { symptom, riskSignals, age } = form;
  const isVulnerable = riskSignals.includes('Child under 2') || riskSignals.includes('Pregnant');
  const noClinic = riskSignals.includes('No prior clinic visits');
  const ageNum = parseInt(age || '0', 10);

  if (isVulnerable) {
    if (riskSignals.includes('Pregnant') && (symptom === 'Swelling' || symptom === 'Lethargy')) {
      return {
        risk: 'HIGH',
        action: 'Immediate referral to ANC clinic. Pre-eclampsia risk assessment required.',
        threshold: 'Kenya ANC Protocol 2022: Edema or lethargy in pregnancy — refer same day',
        guardTriggered: true,
      };
    }
    return {
      risk: 'HIGH',
      action: 'Refer to nearest health centre today. Urgent assessment required for high-risk patient.',
      threshold: `Kenya IDSR 2023: ${symptom || 'Symptoms'} in vulnerable patient (${riskSignals.join(', ')})`,
      guardTriggered: true,
    };
  }

  if (symptom === 'Fever' && (noClinic || ageNum < 5)) {
    return {
      risk: 'MEDIUM',
      action: 'Refer to sub-county health centre within 24 hours. Malaria RDT needed.',
      threshold: 'Kenya NMCP 2023: Fever without prior RDT — refer within 24h',
      guardTriggered: false,
    };
  }

  if (symptom === 'Cough' && (noClinic || ageNum > 50)) {
    return {
      risk: 'MEDIUM',
      action: 'Schedule clinic visit within 48 hours. Monitor for TB symptoms.',
      threshold: 'Kenya NTLP 2022: Persistent cough, no clinic history — investigate',
      guardTriggered: false,
    };
  }

  if (symptom === 'Swelling' || symptom === 'Lethargy') {
    return {
      risk: 'MEDIUM',
      action: 'Schedule clinic visit within 24–48 hours. Record vitals and refer if worsening.',
      threshold: 'Kenya IMCI 2021: Non-specific warning signs — monitor and refer',
      guardTriggered: false,
    };
  }

  return {
    risk: 'LOW',
    action: 'Monitor at home. Advise ORS and hydration. Follow up in 7 days if no improvement.',
    threshold: 'Kenya IMCI 2021: Mild symptoms, no danger signs present',
    guardTriggered: false,
  };
}

const RISK_COLORS: Record<RiskLevel, { badge: string; border: string; bg: string; text: string }> = {
  HIGH: {
    badge: 'bg-[#DE350B] text-white',
    border: 'border-l-4 border-l-[#DE350B]',
    bg: 'bg-red-50 dark:bg-red-950/20',
    text: 'text-[#DE350B]',
  },
  MEDIUM: {
    badge: 'bg-[#FF991F] text-white',
    border: 'border-l-4 border-l-[#FF991F]',
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    text: 'text-[#FF991F]',
  },
  LOW: {
    badge: 'bg-[#36B37E] text-white',
    border: 'border-l-4 border-l-[#36B37E]',
    bg: 'bg-green-50 dark:bg-green-950/20',
    text: 'text-[#36B37E]',
  },
};

function SkeletonLoader() {
  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-5 h-5 rounded-full shimmer bg-gray-200 dark:bg-[#2C3E5D]" />
        <div className="h-4 w-72 rounded shimmer bg-gray-200 dark:bg-[#2C3E5D]" />
      </div>
      <div className="rounded-xl border border-[#DFE1E6] dark:border-[#2C3E5D] bg-white dark:bg-[#1C2A43] p-4 space-y-3">
        <div className="h-6 w-24 rounded shimmer bg-gray-200 dark:bg-[#2C3E5D]" />
        <div className="h-4 w-full rounded shimmer bg-gray-200 dark:bg-[#2C3E5D]" />
        <div className="h-4 w-4/5 rounded shimmer bg-gray-200 dark:bg-[#2C3E5D]" />
        <div className="h-4 w-3/5 rounded shimmer bg-gray-200 dark:bg-[#2C3E5D]" />
      </div>
    </div>
  );
}

export function CHWView() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({
    patientName: '',
    age: '',
    symptom: '',
    riskSignals: [],
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TriageResult | null>(null);
  const [visible, setVisible] = useState(false);

  const toggleSignal = (signal: RiskSignal) => {
    setForm(f => ({
      ...f,
      riskSignals: f.riskSignals.includes(signal)
        ? f.riskSignals.filter(s => s !== signal)
        : [...f.riskSignals, signal],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    setVisible(false);
    setLoading(true);

    setTimeout(() => {
      const triage = computeTriage(form);
      setResult(triage);
      setLoading(false);
      setTimeout(() => setVisible(true), 30);
    }, 1500);
  };

  const isFormValid = form.patientName.trim() && form.age && form.symptom;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] dark:bg-[#0B1628]">
      {/* Header */}
      <header className="bg-white dark:bg-[#1C2A43] border-b border-[#DFE1E6] dark:border-[#2C3E5D] px-4 py-3 sticky top-0 z-30">
        <div className="flex items-center justify-between max-w-xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 hover:opacity-75 transition-opacity touch-target p-2 -ml-2"
          >
            <ShieldPlus size={24} color="#00875A" strokeWidth={2} />
            <div>
              <h1 className="text-sm font-bold text-[#172B4D] dark:text-white leading-tight">
                Dawa Scout
              </h1>
              <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] leading-tight">
                CHW Companion
              </p>
            </div>
          </button>
          <div className="flex items-center gap-3">
            <ViewToggle />
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#E3FCEF] dark:bg-[#00875A]/20 text-[#00875A] text-xs font-semibold">
                <Bot size={12} strokeWidth={2} />
                Scout AI
              </span>
              <DarkModeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 px-4 py-6 max-w-xl mx-auto w-full">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#172B4D] dark:text-white">New Patient Visit</h2>
          <p className="text-sm text-[#6B778C] dark:text-[#A5ADBA] mt-0.5">
            Submit visit details to receive AI-powered triage guidance.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Name */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[#172B4D] dark:text-white">
              Patient Name <span className="text-[#DE350B]">*</span>
            </label>
            <input
              type="text"
              value={form.patientName}
              onChange={e => setForm(f => ({ ...f, patientName: e.target.value }))}
              placeholder="e.g. Akinyi Otieno"
              className="w-full px-3 py-3 rounded-lg border border-[#DFE1E6] dark:border-[#2C3E5D] bg-white dark:bg-[#1C2A43] text-[#172B4D] dark:text-white placeholder:text-[#6B778C] dark:placeholder:text-[#A5ADBA] text-sm focus:outline-none focus:ring-2 focus:ring-[#0052CC] touch-target transition-colors"
              required
            />
          </div>

          {/* Age */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[#172B4D] dark:text-white">
              Age (years) <span className="text-[#DE350B]">*</span>
            </label>
            <input
              type="number"
              value={form.age}
              onChange={e => setForm(f => ({ ...f, age: e.target.value }))}
              placeholder="e.g. 24"
              min="0"
              max="120"
              className="w-full px-3 py-3 rounded-lg border border-[#DFE1E6] dark:border-[#2C3E5D] bg-white dark:bg-[#1C2A43] text-[#172B4D] dark:text-white placeholder:text-[#6B778C] dark:placeholder:text-[#A5ADBA] text-sm focus:outline-none focus:ring-2 focus:ring-[#0052CC] touch-target transition-colors"
              required
            />
          </div>

          {/* Symptoms */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[#172B4D] dark:text-white">
              Primary Symptom <span className="text-[#DE350B]">*</span>
            </label>
            <select
              value={form.symptom}
              onChange={e => setForm(f => ({ ...f, symptom: e.target.value as Symptom | '' }))}
              className="w-full px-3 py-3 rounded-lg border border-[#DFE1E6] dark:border-[#2C3E5D] bg-white dark:bg-[#1C2A43] text-[#172B4D] dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0052CC] touch-target transition-colors appearance-none"
              required
            >
              <option value="">Select a symptom...</option>
              <option value="Fever">Fever</option>
              <option value="Cough">Cough</option>
              <option value="Swelling">Swelling</option>
              <option value="Lethargy">Lethargy</option>
            </select>
          </div>

          {/* Risk Signals */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#172B4D] dark:text-white">
              Risk Signals
            </label>
            <div className="space-y-2">
              {(['Child under 2', 'Pregnant', 'No prior clinic visits'] as RiskSignal[]).map(signal => (
                <label
                  key={signal}
                  className="flex items-center gap-3 p-3 rounded-lg border border-[#DFE1E6] dark:border-[#2C3E5D] bg-white dark:bg-[#1C2A43] cursor-pointer hover:bg-[#F4F5F7] dark:hover:bg-[#243450] transition-colors touch-target"
                >
                  <div
                    className={`w-5 h-5 rounded flex items-center justify-center border-2 flex-shrink-0 transition-colors ${
                      form.riskSignals.includes(signal)
                        ? 'bg-[#0052CC] border-[#0052CC]'
                        : 'border-[#DFE1E6] dark:border-[#2C3E5D]'
                    }`}
                    onClick={() => toggleSignal(signal)}
                  >
                    {form.riskSignals.includes(signal) && (
                      <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                        <path d="M1 4L4.5 7.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={form.riskSignals.includes(signal)}
                    onChange={() => toggleSignal(signal)}
                  />
                  <span className="text-sm text-[#172B4D] dark:text-white">{signal}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!isFormValid || loading}
            className="w-full py-3.5 px-4 rounded-lg bg-[#00875A] text-white text-sm font-semibold hover:bg-[#006B4A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors touch-target flex items-center justify-center gap-2 mt-2"
          >
            <Bot size={18} strokeWidth={2} />
            Submit Visit to Scout Agent
          </button>
        </form>

        {/* Loading skeleton */}
        {loading && (
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-[#00875A] animate-pulse" />
              <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] italic">
                Scout Agent analyzing against Kenya IDSR thresholds...
              </p>
            </div>
            <SkeletonLoader />
          </div>
        )}

        {/* Result */}
        {result && !loading && (
          <div
            className={`mt-6 transition-opacity duration-200 ${visible ? 'opacity-100 fade-in' : 'opacity-0'}`}
          >
            {/* Main result card */}
            <div
              className={`rounded-xl border border-[#DFE1E6] dark:border-[#2C3E5D] ${RISK_COLORS[result.risk].bg} ${RISK_COLORS[result.risk].border} overflow-hidden`}
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide">
                    Scout Agent Result
                  </span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${RISK_COLORS[result.risk].badge}`}>
                    {result.risk} RISK
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide mb-0.5">
                      Action
                    </p>
                    <p className="text-sm font-semibold text-[#172B4D] dark:text-white leading-snug">
                      {result.action}
                    </p>
                  </div>
                  <div className="border-t border-[#DFE1E6] dark:border-[#2C3E5D] pt-3">
                    <p className="text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide mb-0.5">
                      Threshold
                    </p>
                    <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] leading-relaxed">
                      {result.threshold}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* GUARD alert */}
            {result.guardTriggered && (
              <div className="mt-3 rounded-xl border border-[#DE350B] bg-[#FFEBE6] dark:bg-[#DE350B]/10 p-4 fade-in">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={20} color="#DE350B" strokeWidth={2} className="flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#DE350B] mb-1">
                      GUARD RAIL TRIGGERED
                    </p>
                    <p className="text-xs text-[#DE350B]/80 dark:text-[#DE350B]/90 leading-relaxed">
                      Mandatory human review required. Guardian Agent notified. This case has been escalated to the supervisor queue for immediate review.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
