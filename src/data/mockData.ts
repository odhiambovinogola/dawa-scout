export type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW';
export type VisitStatus = 'Pending Review' | 'Referred' | 'Escalated' | 'Cleared';

export interface PatientVisit {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  location: string;
  symptoms: string[];
  riskSignals: string[];
  riskLevel: RiskLevel;
  action: string;
  threshold: string;
  status: VisitStatus;
  date: string;
  chwName: string;
  guardTriggered: boolean;
}

export const MOCK_VISITS: PatientVisit[] = [
  {
    id: 'V-001',
    name: 'Akinyi Otieno',
    age: 1,
    gender: 'F',
    location: 'Kisumu Central',
    symptoms: ['Fever', 'Lethargy'],
    riskSignals: ['Child under 2'],
    riskLevel: 'HIGH',
    action: 'Refer to Kisumu County Hospital immediately. Suspected severe febrile illness.',
    threshold: 'Kenya IDSR 2023: Fever > 2 days, child < 2 years — mandatory escalation',
    status: 'Pending Review',
    date: '2026-06-03T08:14:00Z',
    chwName: 'Grace Adhiambo',
    guardTriggered: true,
  },
  {
    id: 'V-002',
    name: 'Juma Ochieng',
    age: 34,
    gender: 'M',
    location: 'Nyando Sub-County',
    symptoms: ['Cough', 'Fever'],
    riskSignals: ['No prior clinic visits'],
    riskLevel: 'MEDIUM',
    action: 'Schedule clinic visit within 48 hours. Monitor temperature daily.',
    threshold: 'Kenya IDSR 2023: Persistent cough + fever > 3 days',
    status: 'Referred',
    date: '2026-06-03T07:45:00Z',
    chwName: 'Peter Onyango',
    guardTriggered: false,
  },
  {
    id: 'V-003',
    name: 'Zawadi Mwangi',
    age: 27,
    gender: 'F',
    location: 'Muhoroni',
    symptoms: ['Swelling'],
    riskSignals: ['Pregnant'],
    riskLevel: 'HIGH',
    action: 'Immediate referral to ANC clinic. Pre-eclampsia risk assessment required.',
    threshold: 'Kenya ANC Protocol 2022: Edema in pregnancy — refer same day',
    status: 'Pending Review',
    date: '2026-06-03T09:02:00Z',
    chwName: 'Mary Achieng',
    guardTriggered: true,
  },
  {
    id: 'V-004',
    name: 'Omondi Siaya',
    age: 52,
    gender: 'M',
    location: 'Seme Sub-County',
    symptoms: ['Cough'],
    riskSignals: [],
    riskLevel: 'LOW',
    action: 'Monitor at home. Advise ORS and hydration. Follow up in 7 days.',
    threshold: 'Kenya IMCI 2021: Mild cough, no danger signs present',
    status: 'Cleared',
    date: '2026-06-02T14:30:00Z',
    chwName: 'Grace Adhiambo',
    guardTriggered: false,
  },
  {
    id: 'V-005',
    name: 'Akoth Ayugi',
    age: 8,
    gender: 'F',
    location: 'Kisumu East',
    symptoms: ['Fever', 'Lethargy'],
    riskSignals: ['No prior clinic visits'],
    riskLevel: 'MEDIUM',
    action: 'Refer to sub-county health centre within 24 hours. Malaria RDT needed.',
    threshold: 'Kenya NMCP 2023: Fever in child 5-14 without RDT — refer within 24h',
    status: 'Referred',
    date: '2026-06-02T11:20:00Z',
    chwName: 'Daniel Otieno',
    guardTriggered: false,
  },
  {
    id: 'V-006',
    name: 'Chebet Rono',
    age: 19,
    gender: 'F',
    location: 'Kisumu North',
    symptoms: ['Swelling', 'Lethargy'],
    riskSignals: ['Pregnant', 'No prior clinic visits'],
    riskLevel: 'HIGH',
    action: 'Emergency referral to Jaramogi Oginga Odinga Hospital. Multiple risk flags.',
    threshold: 'Kenya MoH Alert: Pregnancy + no ANC history + edema — immediate referral',
    status: 'Escalated',
    date: '2026-06-02T16:55:00Z',
    chwName: 'Faith Oloo',
    guardTriggered: true,
  },
];

export const TRAIL_LOG = MOCK_VISITS.map((v, i) => ({
  id: v.id,
  name: v.name,
  date: v.date,
  riskLevel: v.riskLevel,
  status: v.status,
  chwName: v.chwName,
  logged: true,
  trailId: `TRAIL-KSM-${String(i + 1).padStart(4, '0')}`,
}));
