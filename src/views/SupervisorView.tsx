import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldPlus,
  Activity,
  Database,
  Cpu,
  AlertTriangle,
  CheckCircle,
  Clock,
  ChevronRight,
  X,
  Users,
  TrendingUp,
  ArrowUpRight,
  Shield,
  Bot,
  Menu,
} from 'lucide-react';
import { DarkModeToggle } from '../components/DarkModeToggle';
import { ViewToggle } from '../components/ViewToggle';
import { Footer } from '../components/Footer';
import { MOCK_VISITS, TRAIL_LOG, PatientVisit } from '../data/mockData';
import type { RiskLevel } from '../data/mockData';

// ─── Risk helpers ────────────────────────────────────────────────────────────
const RISK_BADGE: Record<RiskLevel, string> = {
  HIGH: 'bg-[#DE350B] text-white',
  MEDIUM: 'bg-[#FF991F] text-white',
  LOW: 'bg-[#36B37E] text-white',
};

const STATUS_BADGE: Record<string, string> = {
  'Pending Review': 'bg-amber-100 text-[#FF991F] dark:bg-amber-900/30',
  Referred: 'bg-blue-100 text-[#0052CC] dark:bg-blue-900/30',
  Escalated: 'bg-red-100 text-[#DE350B] dark:bg-red-900/30',
  Cleared: 'bg-green-100 text-[#36B37E] dark:bg-green-900/30',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-KE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// ─── Multi-step modal ─────────────────────────────────────────────────────────
function PatientModal({
  patient,
  onClose,
}: {
  patient: PatientVisit;
  onClose: () => void;
}) {
  const [step, setStep] = useState(1);
  const [actionDone, setActionDone] = useState<string | null>(null);

  const handleApprove = () => setActionDone('approved');
  const handleEscalate = () => setActionDone('escalated');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-lg mx-4 bg-white dark:bg-[#1C2A43] rounded-2xl shadow-2xl border border-[#DFE1E6] dark:border-[#2C3E5D] overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#DFE1E6] dark:border-[#2C3E5D]">
          <div>
            <div className="flex items-center gap-2">
              <Shield size={18} color="#DE350B" strokeWidth={2} />
              <h2 className="text-base font-bold text-[#172B4D] dark:text-white">
                GUARD Review
              </h2>
            </div>
            <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] mt-0.5">
              Step {step} of 3 — {patient.name}
            </p>
          </div>
          {/* Step indicators */}
          <div className="flex items-center gap-1.5 mr-3">
            {[1, 2, 3].map(s => (
              <div
                key={s}
                className={`w-2 h-2 rounded-full transition-colors ${
                  s === step
                    ? 'bg-[#0052CC]'
                    : s < step
                    ? 'bg-[#36B37E]'
                    : 'bg-[#DFE1E6] dark:bg-[#2C3E5D]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 1 && (
            <div className="space-y-4 fade-in">
              <h3 className="text-sm font-bold text-[#172B4D] dark:text-white uppercase tracking-wide">
                Patient Details
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['Full Name', patient.name],
                  ['Age', `${patient.age} years`],
                  ['Gender', patient.gender === 'F' ? 'Female' : 'Male'],
                  ['Location', patient.location],
                  ['CHW', patient.chwName],
                  ['Visit ID', patient.id],
                ].map(([label, value]) => (
                  <div key={label} className="bg-[#F4F5F7] dark:bg-[#0B1628] rounded-lg p-3">
                    <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] mb-0.5">{label}</p>
                    <p className="text-sm font-semibold text-[#172B4D] dark:text-white">{value}</p>
                  </div>
                ))}
              </div>
              <div className="bg-[#F4F5F7] dark:bg-[#0B1628] rounded-lg p-3">
                <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] mb-1">Reported Date</p>
                <p className="text-sm font-semibold text-[#172B4D] dark:text-white">
                  {formatDate(patient.date)}
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 fade-in">
              <h3 className="text-sm font-bold text-[#172B4D] dark:text-white uppercase tracking-wide">
                Scout Agent Analysis
              </h3>

              <div className="flex items-center gap-2 mb-2">
                <Bot size={16} color="#00875A" strokeWidth={2} />
                <span className="text-xs text-[#00875A] font-semibold">Scout Agent Report</span>
              </div>

              <div className="border-l-4 border-l-[#DE350B] bg-red-50 dark:bg-red-950/20 rounded-r-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase">Risk Level</span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${RISK_BADGE[patient.riskLevel]}`}>
                    {patient.riskLevel}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase mb-1">Symptoms</p>
                  <div className="flex flex-wrap gap-1.5">
                    {patient.symptoms.map(s => (
                      <span key={s} className="px-2 py-0.5 rounded-full bg-[#DFE1E6] dark:bg-[#2C3E5D] text-xs text-[#172B4D] dark:text-white">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase mb-1">Risk Flags</p>
                  <div className="flex flex-wrap gap-1.5">
                    {patient.riskSignals.length > 0 ? patient.riskSignals.map(s => (
                      <span key={s} className="px-2 py-0.5 rounded-full bg-[#FFEBE6] dark:bg-[#DE350B]/20 text-xs text-[#DE350B] font-medium">
                        {s}
                      </span>
                    )) : <span className="text-xs text-[#6B778C] dark:text-[#A5ADBA]">None</span>}
                  </div>
                </div>
              </div>

              <div className="bg-[#F4F5F7] dark:bg-[#0B1628] rounded-xl p-4 space-y-2">
                <p className="text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase">Recommended Action</p>
                <p className="text-sm text-[#172B4D] dark:text-white leading-relaxed">{patient.action}</p>
                <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] italic mt-2">{patient.threshold}</p>
              </div>

              {patient.guardTriggered && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-[#FFEBE6] dark:bg-[#DE350B]/10 border border-[#DE350B]/30">
                  <AlertTriangle size={16} color="#DE350B" strokeWidth={2} className="flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#DE350B] font-semibold">
                    GUARD RAIL TRIGGERED — Mandatory supervisor review required
                  </p>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 fade-in">
              <h3 className="text-sm font-bold text-[#172B4D] dark:text-white uppercase tracking-wide">
                Supervisor Action
              </h3>

              {actionDone ? (
                <div className="text-center py-8">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                    actionDone === 'approved' ? 'bg-[#E3FCEF]' : 'bg-[#FFEBE6]'
                  }`}>
                    <CheckCircle size={32} color={actionDone === 'approved' ? '#36B37E' : '#DE350B'} strokeWidth={2} />
                  </div>
                  <p className="text-base font-bold text-[#172B4D] dark:text-white">
                    {actionDone === 'approved' ? 'Referral Approved' : 'Escalated to MoH'}
                  </p>
                  <p className="text-sm text-[#6B778C] dark:text-[#A5ADBA] mt-1">
                    {actionDone === 'approved'
                      ? `${patient.name}'s referral has been confirmed and logged to TRAIL memory.`
                      : `Case escalated to Kenya Ministry of Health. MoH alert sent.`}
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-sm text-[#6B778C] dark:text-[#A5ADBA] leading-relaxed">
                    Review the Scout Agent analysis and select an action for <span className="font-semibold text-[#172B4D] dark:text-white">{patient.name}</span>.
                  </p>
                  <div className="space-y-3 mt-2">
                    <button
                      onClick={handleApprove}
                      className="w-full py-3.5 rounded-xl bg-[#0052CC] text-white text-sm font-semibold hover:bg-[#003EA6] transition-colors touch-target flex items-center justify-center gap-2"
                    >
                      <CheckCircle size={18} strokeWidth={2} />
                      Approve Referral
                    </button>
                    <button
                      onClick={handleEscalate}
                      className="w-full py-3.5 rounded-xl bg-[#DE350B] text-white text-sm font-semibold hover:bg-[#BF2600] transition-colors touch-target flex items-center justify-center gap-2"
                    >
                      <ArrowUpRight size={18} strokeWidth={2} />
                      Escalate to MoH
                    </button>
                  </div>
                  <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] text-center mt-2">
                    This action will be logged to the TRAIL memory system.
                  </p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div className="px-5 py-4 border-t border-[#DFE1E6] dark:border-[#2C3E5D] flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 text-sm text-[#6B778C] dark:text-[#A5ADBA] hover:text-[#172B4D] dark:hover:text-white transition-colors touch-target px-3 py-2 rounded-lg"
          >
            <X size={16} strokeWidth={2} />
            Close
          </button>
          <div className="flex gap-2">
            {step > 1 && (
              <button
                onClick={() => setStep(s => s - 1)}
                className="px-4 py-2.5 rounded-lg border border-[#DFE1E6] dark:border-[#2C3E5D] text-sm font-semibold text-[#172B4D] dark:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#243450] transition-colors touch-target"
              >
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={() => setStep(s => s + 1)}
                className="px-4 py-2.5 rounded-lg bg-[#0052CC] text-white text-sm font-semibold hover:bg-[#003EA6] transition-colors touch-target flex items-center gap-1.5"
              >
                Next
                <ChevronRight size={16} strokeWidth={2} />
              </button>
            ) : !actionDone && (
              <span className="px-4 py-2.5 rounded-lg bg-[#F4F5F7] dark:bg-[#2C3E5D] text-sm font-semibold text-[#6B778C] dark:text-[#A5ADBA]">
                Select action above
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Patient row card ─────────────────────────────────────────────────────────
function PatientCard({
  patient,
  onClick,
}: {
  patient: PatientVisit;
  onClick: () => void;
}) {
  const isHigh = patient.riskLevel === 'HIGH';
  return (
    <div
      className={`bg-white dark:bg-[#1C2A43] rounded-xl border p-4 cursor-pointer hover:shadow-md transition-all ${
        isHigh
          ? 'border-[#DE350B] border-l-4'
          : 'border-[#DFE1E6] dark:border-[#2C3E5D]'
      }`}
      onClick={isHigh ? onClick : undefined}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-semibold text-sm text-[#172B4D] dark:text-white truncate">
              {patient.name}
            </p>
            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${RISK_BADGE[patient.riskLevel]}`}>
              {patient.riskLevel}
            </span>
            {isHigh && (
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#FFEBE6] dark:bg-[#DE350B]/20 text-[#DE350B] border border-[#DE350B]/30">
                GUARD REVIEW REQUIRED
              </span>
            )}
          </div>
          <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] mt-1">
            {patient.age}y · {patient.location} · CHW: {patient.chwName}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {patient.symptoms.map(s => (
              <span key={s} className="px-2 py-0.5 rounded-md bg-[#F4F5F7] dark:bg-[#0B1628] text-xs text-[#6B778C] dark:text-[#A5ADBA]">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_BADGE[patient.status]}`}>
            {patient.status}
          </span>
          {isHigh && (
            <button className="flex items-center gap-1 text-xs text-[#0052CC] dark:text-[#4C9AFF] font-semibold hover:underline">
              Review <ChevronRight size={14} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── System health panel ─────────────────────────────────────────────────────
function SystemHealth() {
  const agents = [
    { name: 'Scout Agent', status: 'Online', uptime: '99.8%', color: '#00875A' },
    { name: 'Guardian Agent', status: 'Online', uptime: '99.9%', color: '#0052CC' },
    { name: 'Hunter Agent', status: 'Standby', uptime: '97.2%', color: '#FF991F' },
    { name: 'TRAIL Memory', status: 'Syncing', uptime: '100%', color: '#36B37E' },
  ];
  return (
    <div className="space-y-4">
      <h2 className="text-base font-bold text-[#172B4D] dark:text-white">System Health</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {agents.map(a => (
          <div key={a.name} className="bg-white dark:bg-[#1C2A43] rounded-xl border border-[#DFE1E6] dark:border-[#2C3E5D] p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: a.color }} />
                <p className="text-sm font-semibold text-[#172B4D] dark:text-white">{a.name}</p>
              </div>
              <span className="text-xs font-semibold" style={{ color: a.color }}>{a.status}</span>
            </div>
            <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA]">Uptime: <span className="font-semibold text-[#172B4D] dark:text-white">{a.uptime}</span></p>
          </div>
        ))}
      </div>
      <div className="bg-white dark:bg-[#1C2A43] rounded-xl border border-[#DFE1E6] dark:border-[#2C3E5D] p-4">
        <div className="flex items-center gap-2 mb-3">
          <Cpu size={18} color="#00875A" strokeWidth={2} />
          <p className="text-sm font-semibold text-[#172B4D] dark:text-white">Kenya IDSR Threshold Engine</p>
        </div>
        <div className="space-y-2 text-xs text-[#6B778C] dark:text-[#A5ADBA]">
          <div className="flex justify-between"><span>Last sync</span><span className="text-[#172B4D] dark:text-white font-medium">2026-06-03 08:00 EAT</span></div>
          <div className="flex justify-between"><span>Threshold version</span><span className="text-[#172B4D] dark:text-white font-medium">Kenya IDSR 2023 v4.1</span></div>
          <div className="flex justify-between"><span>Cases analyzed today</span><span className="text-[#172B4D] dark:text-white font-medium">43</span></div>
          <div className="flex justify-between"><span>Data region</span><span className="text-[#36B37E] font-medium">AWS af-south-1 (Cape Town)</span></div>
        </div>
      </div>
    </div>
  );
}

// ─── Stats bar ────────────────────────────────────────────────────────────────
function StatsBar() {
  const stats = [
    { label: 'Total Visits', value: '43', icon: Users, color: '#0052CC' },
    { label: 'HIGH Risk', value: '3', icon: AlertTriangle, color: '#DE350B' },
    { label: 'Referred Today', value: '18', icon: TrendingUp, color: '#00875A' },
    { label: 'Avg Response', value: '2.4h', icon: Clock, color: '#FF991F' },
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="bg-white dark:bg-[#1C2A43] rounded-xl border border-[#DFE1E6] dark:border-[#2C3E5D] p-4">
          <div className="flex items-center justify-between mb-2">
            <Icon size={18} strokeWidth={2} color={color} />
            <span className="text-lg font-bold text-[#172B4D] dark:text-white">{value}</span>
          </div>
          <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA]">{label}</p>
        </div>
      ))}
    </div>
  );
}

// ─── TRAIL log ────────────────────────────────────────────────────────────────
function TrailLog() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-1">
        <Database size={18} color="#00875A" strokeWidth={2} />
        <h2 className="text-base font-bold text-[#172B4D] dark:text-white">TRAIL Memory Log</h2>
        <span className="px-2 py-0.5 rounded-full bg-[#E3FCEF] dark:bg-[#00875A]/20 text-[#00875A] text-xs font-semibold">
          All cases logged
        </span>
      </div>
      <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA]">
        Every visit — regardless of risk level — is immutably logged to the TRAIL memory architecture for audit and continuity of care.
      </p>
      <div className="bg-white dark:bg-[#1C2A43] rounded-xl border border-[#DFE1E6] dark:border-[#2C3E5D] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#DFE1E6] dark:border-[#2C3E5D] bg-[#F4F5F7] dark:bg-[#0B1628]">
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide whitespace-nowrap">TRAIL ID</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide whitespace-nowrap">Patient</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide whitespace-nowrap">Date</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide whitespace-nowrap">Risk</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide whitespace-nowrap">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide whitespace-nowrap">CHW</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide whitespace-nowrap">Logged</th>
              </tr>
            </thead>
            <tbody>
              {TRAIL_LOG.map((row, idx) => (
                <tr
                  key={row.id}
                  className={`border-b border-[#DFE1E6] dark:border-[#2C3E5D] last:border-0 hover:bg-[#F4F5F7] dark:hover:bg-[#0B1628] transition-colors ${
                    idx % 2 === 0 ? '' : 'bg-[#FAFBFC] dark:bg-[#0B1628]/40'
                  }`}
                >
                  <td className="px-4 py-3 text-xs font-mono text-[#6B778C] dark:text-[#A5ADBA] whitespace-nowrap">{row.trailId}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-[#172B4D] dark:text-white whitespace-nowrap">{row.name}</td>
                  <td className="px-4 py-3 text-xs text-[#6B778C] dark:text-[#A5ADBA] whitespace-nowrap">
                    {new Date(row.date).toLocaleDateString('en-KE', { day: '2-digit', month: 'short' })}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${RISK_BADGE[row.riskLevel]}`}>
                      {row.riskLevel}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_BADGE[row.status]}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#6B778C] dark:text-[#A5ADBA] whitespace-nowrap">{row.chwName}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#36B37E]" />
                      <span className="text-xs text-[#36B37E] font-semibold">Logged</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Main Supervisor view ─────────────────────────────────────────────────────
type NavSection = 'queue' | 'trail' | 'health';

export function SupervisorView() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<NavSection>('queue');
  const [selectedPatient, setSelectedPatient] = useState<PatientVisit | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: { id: NavSection; label: string; icon: typeof Activity }[] = [
    { id: 'queue', label: 'Live Triage Queue', icon: Activity },
    { id: 'trail', label: 'TRAIL Memory Log', icon: Database },
    { id: 'health', label: 'System Health', icon: Cpu },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] dark:bg-[#0B1628]">
      {/* Header */}
      <header className="bg-white dark:bg-[#1C2A43] border-b border-[#DFE1E6] dark:border-[#2C3E5D] px-4 py-3 sticky top-0 z-30">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-lg text-[#6B778C] dark:text-[#A5ADBA] hover:bg-[#F4F5F7] dark:hover:bg-[#243450] transition-colors touch-target"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              <Menu size={20} strokeWidth={2} />
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 hover:opacity-75 transition-opacity touch-target p-2 -ml-2"
            >
              <ShieldPlus size={24} color="#00875A" strokeWidth={2} />
              <div>
                <h1 className="text-sm font-bold text-[#172B4D] dark:text-white leading-tight">
                  Dawa Scout
                </h1>
                <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA] leading-tight hidden sm:block">
                  Supervisor Command
                </p>
              </div>
            </button>
          </div>
          <div className="flex items-center gap-3">
            <ViewToggle />
            <div className="flex items-center gap-2">
              <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E3FCEF] dark:bg-[#00875A]/20 text-[#00875A] text-xs font-semibold">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00875A] animate-pulse" />
                Live Monitoring
              </span>
              <DarkModeToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        {/* Sidebar backdrop (mobile) */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed top-0 left-0 h-full z-30 w-64 bg-white dark:bg-[#1C2A43] border-r border-[#DFE1E6] dark:border-[#2C3E5D] flex flex-col pt-20 transition-transform duration-200 lg:static lg:translate-x-0 lg:z-auto lg:pt-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="px-4 py-5">
            <p className="text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide mb-3">
              Navigation
            </p>
            <nav className="space-y-1">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => { setActiveSection(id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors touch-target ${
                    activeSection === id
                      ? 'bg-[#E6F0FF] dark:bg-[#0052CC]/20 text-[#0052CC] dark:text-[#4C9AFF]'
                      : 'text-[#6B778C] dark:text-[#A5ADBA] hover:bg-[#F4F5F7] dark:hover:bg-[#243450] hover:text-[#172B4D] dark:hover:text-white'
                  }`}
                >
                  <Icon size={18} strokeWidth={2} />
                  {label}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto px-4 py-5 border-t border-[#DFE1E6] dark:border-[#2C3E5D]">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-[#36B37E]" />
              <p className="text-xs text-[#6B778C] dark:text-[#A5ADBA]">Guardian Agent</p>
            </div>
            <p className="text-xs font-semibold text-[#172B4D] dark:text-white">
              {MOCK_VISITS.filter(v => v.guardTriggered).length} GUARD cases active
            </p>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 px-4 lg:px-6 py-6 overflow-x-hidden min-w-0">
          {activeSection === 'queue' && (
            <div>
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-1">
                  <Activity size={20} color="#0052CC" strokeWidth={2} />
                  <h2 className="text-base font-bold text-[#172B4D] dark:text-white">Live Triage Queue</h2>
                </div>
                <p className="text-sm text-[#6B778C] dark:text-[#A5ADBA]">
                  Kisumu County — {new Date().toLocaleDateString('en-KE', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}
                </p>
              </div>

              <StatsBar />

              {/* High risk section */}
              {MOCK_VISITS.filter(v => v.riskLevel === 'HIGH').length > 0 && (
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle size={16} color="#DE350B" strokeWidth={2} />
                    <p className="text-xs font-bold text-[#DE350B] uppercase tracking-wide">
                      High Risk — Requires Immediate Review
                    </p>
                  </div>
                  <div className="space-y-3">
                    {MOCK_VISITS.filter(v => v.riskLevel === 'HIGH').map(p => (
                      <PatientCard key={p.id} patient={p} onClick={() => setSelectedPatient(p)} />
                    ))}
                  </div>
                </div>
              )}

              {/* Medium/Low section */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={16} color="#6B778C" strokeWidth={2} />
                  <p className="text-xs font-semibold text-[#6B778C] dark:text-[#A5ADBA] uppercase tracking-wide">
                    Active Queue — Medium &amp; Low Risk
                  </p>
                </div>
                <div className="space-y-3">
                  {MOCK_VISITS.filter(v => v.riskLevel !== 'HIGH').map(p => (
                    <PatientCard key={p.id} patient={p} onClick={() => {}} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'trail' && <TrailLog />}
          {activeSection === 'health' && <SystemHealth />}
        </main>
      </div>

      <Footer />

      {/* Modal */}
      {selectedPatient && (
        <PatientModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />
      )}
    </div>
  );
}
