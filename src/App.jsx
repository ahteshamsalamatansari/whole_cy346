import React, { useState, useEffect, useMemo } from 'react';
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts';
import {
  Search, Bell, Sun, Moon, ChevronRight, ChevronLeft, ChevronDown,
  LayoutDashboard, Users, FileText, Activity, Brain, Shield, Settings,
  TrendingUp, TrendingDown, AlertTriangle, Sparkles, Lock, Eye,
  Calendar, Clock, MessageSquare, Award, Target, Briefcase, Phone,
  Mail, MapPin, ArrowUpRight, ArrowDownRight, Zap, Filter, Plus,
  MoreHorizontal, Star, CircleDot, Hexagon, Command
} from 'lucide-react';

/* ============================================================
   SAMPLE DATA — 10 deeply detailed dossiers
   ============================================================ */
const EMPLOYEES = [
  {
    id: 'AX-001', name: 'Aanya Mehta', role: 'VP, Strategic Operations',
    dept: 'Operations', avatar: 'AM', accent: '#C9A876',
    status: 'active', band: 'A', tenure: '6.2 yrs',
    performance: 94, leadership: 92, attendance: 98,
    promotionReady: 88, burnoutRisk: 22, retention: 91,
    joined: '15 Mar 2019', reports: 'CEO', salary: '₹42.0 LPA',
    shift: '09:30 — 18:30', location: 'Bhopal HQ',
    email: 'aanya.m@firm.in', phone: '+91 98765 43210',
    behavioral: { Professionalism: 95, Communication: 92, Leadership: 92, Attitude: 90, Ownership: 96, Discipline: 94, Adaptability: 88, Coordination: 91, Pressure: 93, ProblemSolving: 89 },
    history: [88,89,87,90,91,92,93,91,92,93,94,94],
    kpi:    [85,87,86,88,89,90,92,90,91,93,94,95],
    quality:[90,91,89,90,91,92,92,93,94,93,94,95],
    notes: [
      { date: '28 Apr 2026', author: 'CEO', tag: 'STRATEGIC', text: 'Demonstrated exceptional ownership during the Q1 client crisis. Single-handedly reorganized the delivery cadence across three teams. Strong successor candidate for COO track.' },
      { date: '12 Mar 2026', author: 'CEO', tag: 'CONFIDENTIAL', text: 'Privately raised concerns about workload allocation in Data Ops. Flagged compensation review for two of her direct reports — recommendation accepted.' },
      { date: '02 Feb 2026', author: 'HR', tag: 'PROMOTION', text: 'Eligible for SVP review next cycle. Behavioral panel recommends fast-track. Awaiting board signoff.' },
    ],
    comms: [
      { date: '02 May 2026', type: 'Meeting', label: '1:1 with CEO — Operating cadence Q2' },
      { date: '24 Apr 2026', type: 'Appreciation', label: 'Public recognition: Crisis response framework' },
      { date: '18 Apr 2026', type: 'Feedback', label: 'Quarterly performance review — exceeds' },
      { date: '02 Apr 2026', type: 'Email', label: 'Escalation to Board re: vendor renegotiation' },
    ],
    attendance: { present: 22, absent: 0, late: 1, leaves: 0, days: generateAttendance(0.96, 'AX-001') },
  },
  {
    id: 'AX-002', name: 'Rohan Sharma', role: 'Performance Marketing Lead',
    dept: 'Marketing', avatar: 'RS', accent: '#86C28A',
    status: 'active', band: 'A', tenure: '3.8 yrs',
    performance: 89, leadership: 78, attendance: 95,
    promotionReady: 72, burnoutRisk: 41, retention: 76,
    joined: '08 Jul 2022', reports: 'Aanya Mehta', salary: '₹28.5 LPA',
    shift: '10:00 — 19:00', location: 'Bhopal HQ',
    email: 'rohan.s@firm.in', phone: '+91 98123 45678',
    behavioral: { Professionalism: 88, Communication: 90, Leadership: 78, Attitude: 86, Ownership: 88, Discipline: 84, Adaptability: 92, Coordination: 85, Pressure: 80, ProblemSolving: 91 },
    history: [82,83,85,84,86,88,87,89,90,89,89,89],
    kpi:    [80,82,84,85,87,89,90,91,92,90,89,88],
    quality:[85,86,87,86,88,89,89,90,91,90,90,90],
    notes: [
      { date: '01 May 2026', author: 'CEO', tag: 'WATCH', text: 'CTR optimization across PetGently campaigns is industry-leading. Monitor — competitor signals indicate active poaching attempt via LinkedIn intermediaries.' },
      { date: '14 Apr 2026', author: 'Manager', tag: 'BURNOUT', text: 'Working consistently past 21:00 for the past 6 weeks. Schedule mandatory recovery time. Burnout risk climbing.' },
    ],
    comms: [
      { date: '04 May 2026', type: 'Meeting', label: 'Pipeline review — 11 active campaigns' },
      { date: '28 Apr 2026', type: 'Training', label: 'Advanced GA4 funnel attribution' },
      { date: '15 Apr 2026', type: 'Appreciation', label: '4.1× ROAS on Q1 supplement vertical' },
    ],
    attendance: { present: 21, absent: 1, late: 2, leaves: 1, days: generateAttendance(0.92, 'AX-002') },
  },
  {
    id: 'AX-003', name: 'Priya Krishnan', role: 'Senior Data Analyst',
    dept: 'Data Operations', avatar: 'PK', accent: '#7AB8D8',
    status: 'active', band: 'B', tenure: '2.4 yrs',
    performance: 84, leadership: 68, attendance: 96,
    promotionReady: 64, burnoutRisk: 28, retention: 82,
    joined: '22 Nov 2023', reports: 'Vikram Singh', salary: '₹18.0 LPA',
    shift: '09:30 — 18:30', location: 'Remote — Chennai',
    email: 'priya.k@firm.in', phone: '+91 99887 76543',
    behavioral: { Professionalism: 90, Communication: 82, Leadership: 68, Attitude: 88, Ownership: 84, Discipline: 92, Adaptability: 78, Coordination: 80, Pressure: 76, ProblemSolving: 90 },
    history: [76,78,79,80,81,82,83,84,84,85,84,84],
    kpi:    [74,76,78,80,81,83,84,85,86,85,84,83],
    quality:[82,83,84,84,85,86,86,87,87,88,88,88],
    notes: [
      { date: '20 Apr 2026', author: 'Manager', tag: 'STRENGTH', text: 'Outstanding data hygiene. SQL output requires zero rework. Recommend pairing with junior analysts as informal mentor.' },
      { date: '08 Mar 2026', author: 'HR', tag: 'OBSERVATION', text: 'Quiet in cross-functional meetings. Coach for executive presence — high analytical potential under-leveraged.' },
    ],
    comms: [
      { date: '06 May 2026', type: 'Meeting', label: 'Data quality audit kickoff' },
      { date: '21 Apr 2026', type: 'Feedback', label: 'Mid-quarter check-in — on track' },
    ],
    attendance: { present: 22, absent: 0, late: 1, leaves: 1, days: generateAttendance(0.94, 'AX-003') },
  },
  {
    id: 'AX-004', name: 'Vikram Singh', role: 'Team Lead, Data Ops',
    dept: 'Data Operations', avatar: 'VS', accent: '#D4A574',
    status: 'active', band: 'B', tenure: '4.6 yrs',
    performance: 81, leadership: 75, attendance: 92,
    promotionReady: 58, burnoutRisk: 52, retention: 68,
    joined: '03 Sep 2021', reports: 'Aanya Mehta', salary: '₹24.0 LPA',
    shift: '09:30 — 18:30', location: 'Bhopal HQ',
    email: 'vikram.s@firm.in', phone: '+91 90123 45678',
    behavioral: { Professionalism: 84, Communication: 76, Leadership: 75, Attitude: 78, Ownership: 82, Discipline: 80, Adaptability: 72, Coordination: 78, Pressure: 70, ProblemSolving: 84 },
    history: [78,80,81,80,82,83,82,81,80,81,82,81],
    kpi:    [76,78,80,79,81,82,80,79,78,80,81,80],
    quality:[82,83,82,83,84,84,83,82,82,83,83,82],
    notes: [
      { date: '02 May 2026', author: 'CEO', tag: 'WATCH', text: 'Plateau pattern — performance flat for 3 quarters. Discuss role evolution or lateral move. Risk of disengagement rising.' },
      { date: '15 Apr 2026', author: 'Manager', tag: 'CONCERN', text: 'Two direct reports flagged communication gaps in skip-levels. Coach on 1:1 cadence and feedback delivery.' },
      { date: '02 Apr 2026', author: 'HR', tag: 'RETENTION', text: 'Compensation benchmark 12% below market. Initiate retention conversation before Q3.' },
    ],
    comms: [
      { date: '03 May 2026', type: 'Warning', label: 'Verbal: Late delivery on Q2 reporting build' },
      { date: '20 Apr 2026', type: 'Meeting', label: 'Skip-level with VP — team morale review' },
    ],
    attendance: { present: 20, absent: 1, late: 4, leaves: 2, days: generateAttendance(0.88, 'AX-004') },
  },
  {
    id: 'AX-005', name: 'Sneha Reddy', role: 'CRO Specialist',
    dept: 'Marketing', avatar: 'SR', accent: '#B894C9',
    status: 'active', band: 'A', tenure: '1.8 yrs',
    performance: 91, leadership: 70, attendance: 97,
    promotionReady: 78, burnoutRisk: 31, retention: 84,
    joined: '11 Aug 2024', reports: 'Rohan Sharma', salary: '₹21.0 LPA',
    shift: '10:00 — 19:00', location: 'Remote — Hyderabad',
    email: 'sneha.r@firm.in', phone: '+91 91234 56789',
    behavioral: { Professionalism: 92, Communication: 88, Leadership: 70, Attitude: 94, Ownership: 92, Discipline: 90, Adaptability: 95, Coordination: 86, Pressure: 88, ProblemSolving: 94 },
    history: [82,84,86,88,89,90,91,92,91,92,91,91],
    kpi:    [80,83,86,89,90,92,93,94,93,94,93,92],
    quality:[86,88,89,90,91,92,92,93,93,94,93,93],
    notes: [
      { date: '05 May 2026', author: 'CEO', tag: 'STAR', text: 'Identified the persona-pricing mismatch on the Joint Care advertorial. Single change drove +38% on chunk-1 conversion. Fast-track for Lead role.' },
      { date: '18 Apr 2026', author: 'Manager', tag: 'STRENGTH', text: 'Best instinct for direct-response copy on the team. Pair with senior analyst to systematize the framework.' },
    ],
    comms: [
      { date: '05 May 2026', type: 'Appreciation', label: 'Recognition email — Joint Care win' },
      { date: '29 Apr 2026', type: 'Meeting', label: 'CRO framework deep-dive with VP' },
    ],
    attendance: { present: 22, absent: 0, late: 0, leaves: 1, days: generateAttendance(0.97, 'AX-005') },
  },
  {
    id: 'AX-006', name: 'Arjun Iyer', role: 'Operations Manager',
    dept: 'Operations', avatar: 'AI', accent: '#86C28A',
    status: 'active', band: 'B', tenure: '3.1 yrs',
    performance: 78, leadership: 72, attendance: 94,
    promotionReady: 54, burnoutRisk: 36, retention: 78,
    joined: '17 Apr 2023', reports: 'Aanya Mehta', salary: '₹19.5 LPA',
    shift: '09:30 — 18:30', location: 'Bhopal HQ',
    email: 'arjun.i@firm.in', phone: '+91 98870 12345',
    behavioral: { Professionalism: 80, Communication: 78, Leadership: 72, Attitude: 82, Ownership: 76, Discipline: 84, Adaptability: 70, Coordination: 80, Pressure: 74, ProblemSolving: 76 },
    history: [74,75,76,77,78,79,78,79,78,77,78,78],
    kpi:    [72,74,76,77,78,79,78,77,76,77,78,77],
    quality:[78,79,80,80,81,81,80,80,79,80,80,80],
    notes: [
      { date: '24 Apr 2026', author: 'Manager', tag: 'OBSERVATION', text: 'Solid execution but defaults to status-quo. Push for one structural improvement initiative per quarter.' },
    ],
    comms: [
      { date: '02 May 2026', type: 'Meeting', label: 'Monthly operations review' },
    ],
    attendance: { present: 21, absent: 1, late: 2, leaves: 1, days: generateAttendance(0.91, 'AX-006') },
  },
  {
    id: 'AX-007', name: 'Kavya Patel', role: 'Quality Analyst',
    dept: 'Data Operations', avatar: 'KP', accent: '#7AB8D8',
    status: 'active', band: 'B', tenure: '2.0 yrs',
    performance: 86, leadership: 64, attendance: 99,
    promotionReady: 62, burnoutRisk: 19, retention: 88,
    joined: '12 May 2024', reports: 'Vikram Singh', salary: '₹14.0 LPA',
    shift: '09:30 — 18:30', location: 'Bhopal HQ',
    email: 'kavya.p@firm.in', phone: '+91 92345 67890',
    behavioral: { Professionalism: 92, Communication: 78, Leadership: 64, Attitude: 90, Ownership: 88, Discipline: 96, Adaptability: 82, Coordination: 84, Pressure: 84, ProblemSolving: 88 },
    history: [80,81,82,83,84,85,85,86,86,86,86,86],
    kpi:    [78,80,82,84,85,86,87,88,88,87,87,86],
    quality:[88,89,90,90,91,91,92,92,92,93,93,93],
    notes: [
      { date: '22 Apr 2026', author: 'Manager', tag: 'STRENGTH', text: 'Exceptional attention to error patterns in the EOD reporting mainsheet. Caught two systemic issues in March. Promote audit ownership.' },
    ],
    comms: [
      { date: '06 May 2026', type: 'Training', label: 'Advanced QA frameworks workshop' },
      { date: '18 Apr 2026', type: 'Appreciation', label: 'Catch of the month — error system' },
    ],
    attendance: { present: 23, absent: 0, late: 0, leaves: 0, days: generateAttendance(0.99, 'AX-007') },
  },
  {
    id: 'AX-008', name: 'Aditya Bose', role: 'Junior Data Analyst',
    dept: 'Data Operations', avatar: 'AB', accent: '#7AB8D8',
    status: 'observation', band: 'C', tenure: '0.8 yrs',
    performance: 64, leadership: 42, attendance: 84,
    promotionReady: 22, burnoutRisk: 48, retention: 52,
    joined: '14 Aug 2025', reports: 'Priya Krishnan', salary: '₹8.5 LPA',
    shift: '09:30 — 18:30', location: 'Bhopal HQ',
    email: 'aditya.b@firm.in', phone: '+91 90876 54321',
    behavioral: { Professionalism: 64, Communication: 58, Leadership: 42, Attitude: 70, Ownership: 60, Discipline: 64, Adaptability: 72, Coordination: 62, Pressure: 56, ProblemSolving: 70 },
    history: [70,68,66,64,62,60,62,64,65,64,64,64],
    kpi:    [68,66,64,62,60,58,60,62,63,63,62,62],
    quality:[72,70,68,66,64,62,64,66,67,66,66,66],
    notes: [
      { date: '03 May 2026', author: 'CEO', tag: 'ESCALATION', text: 'Performance trajectory reversed in Q2. Three errors in production reporting. Place on 60-day improvement plan with weekly checkpoints.' },
      { date: '20 Apr 2026', author: 'Manager', tag: 'WARNING', text: 'Second written warning — repeated late logins and missed EOD submissions. HR consultation required.' },
      { date: '02 Apr 2026', author: 'HR', tag: 'CONCERN', text: 'Possible personal matters affecting attendance. Conduct empathetic check-in before formal escalation.' },
    ],
    comms: [
      { date: '03 May 2026', type: 'Warning', label: 'Written: PIP issued — 60 day plan' },
      { date: '20 Apr 2026', type: 'Warning', label: 'Verbal: Attendance pattern' },
      { date: '12 Apr 2026', type: 'Meeting', label: 'Wellness check-in with HR' },
    ],
    attendance: { present: 18, absent: 3, late: 5, leaves: 2, days: generateAttendance(0.78, 'AX-008') },
  },
  {
    id: 'AX-009', name: 'Ishaan Verma', role: 'Business Development Manager',
    dept: 'Sales', avatar: 'IV', accent: '#D4A574',
    status: 'active', band: 'A', tenure: '5.4 yrs',
    performance: 92, leadership: 84, attendance: 93,
    promotionReady: 82, burnoutRisk: 38, retention: 80,
    joined: '02 Jan 2021', reports: 'CEO', salary: '₹32.0 LPA',
    shift: 'Flexible', location: 'Bhopal HQ',
    email: 'ishaan.v@firm.in', phone: '+91 98989 12321',
    behavioral: { Professionalism: 92, Communication: 96, Leadership: 84, Attitude: 92, Ownership: 90, Discipline: 84, Adaptability: 90, Coordination: 88, Pressure: 90, ProblemSolving: 88 },
    history: [86,88,89,90,91,92,93,92,91,92,92,92],
    kpi:    [84,86,89,91,92,94,95,93,92,93,93,93],
    quality:[88,89,90,91,91,92,92,92,92,93,93,93],
    notes: [
      { date: '30 Apr 2026', author: 'CEO', tag: 'STRATEGIC', text: 'Closed the OnMyWay enterprise deal — landmark contract. Bonus structure renegotiation due. Position as future Head of Revenue.' },
      { date: '14 Apr 2026', author: 'CEO', tag: 'WATCH', text: 'Travel calendar unsustainable. Force schedule review or risk losing him to a competitor. Two recruiter contacts confirmed.' },
    ],
    comms: [
      { date: '01 May 2026', type: 'Appreciation', label: 'OnMyWay enterprise close — ₹4.2 Cr ARR' },
      { date: '22 Apr 2026', type: 'Meeting', label: 'Quarterly revenue strategy with CEO' },
    ],
    attendance: { present: 20, absent: 1, late: 3, leaves: 2, days: generateAttendance(0.89, 'AX-009') },
  },
  {
    id: 'AX-010', name: 'Meera Nair', role: 'HR Manager',
    dept: 'People & Culture', avatar: 'MN', accent: '#B894C9',
    status: 'active', band: 'B', tenure: '4.0 yrs',
    performance: 85, leadership: 80, attendance: 96,
    promotionReady: 70, burnoutRisk: 26, retention: 86,
    joined: '08 Jun 2022', reports: 'CEO', salary: '₹22.0 LPA',
    shift: '09:30 — 18:30', location: 'Bhopal HQ',
    email: 'meera.n@firm.in', phone: '+91 90909 80808',
    behavioral: { Professionalism: 92, Communication: 94, Leadership: 80, Attitude: 90, Ownership: 86, Discipline: 88, Adaptability: 84, Coordination: 92, Pressure: 80, ProblemSolving: 82 },
    history: [80,81,82,83,84,85,86,85,85,85,85,85],
    kpi:    [78,80,82,84,85,86,87,86,85,85,85,85],
    quality:[84,85,86,86,87,88,88,89,88,89,89,89],
    notes: [
      { date: '26 Apr 2026', author: 'CEO', tag: 'OBSERVATION', text: 'Trusted confidante for sensitive personnel matters. Increase compensation transparency on her recommendations — track record is 9 of 10.' },
    ],
    comms: [
      { date: '03 May 2026', type: 'Meeting', label: 'Hiring pipeline review' },
      { date: '24 Apr 2026', type: 'Feedback', label: 'Annual review prep — exceeds expectations' },
    ],
    attendance: { present: 22, absent: 0, late: 1, leaves: 1, days: generateAttendance(0.95, 'AX-010') },
  },
];

// Deterministic attendance generator
function generateAttendance(baseRate, seed) {
  const days = [];
  let s = seed.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 30; i++) {
    const r = rand();
    if (r < baseRate - 0.1) days.push('present');
    else if (r < baseRate) days.push('late');
    else if (r < baseRate + 0.05) days.push('leave');
    else days.push('absent');
  }
  return days;
}

const MONTHS = ['Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May'];

const DEPT_DATA = [
  { dept: 'Operations', headcount: 14, avg: 87, top: 2, watch: 1 },
  { dept: 'Data Ops',   headcount: 22, avg: 79, top: 3, watch: 4 },
  { dept: 'Marketing',  headcount: 9,  avg: 90, top: 3, watch: 0 },
  { dept: 'Sales',      headcount: 11, avg: 84, top: 2, watch: 2 },
  { dept: 'People',     headcount: 4,  avg: 85, top: 1, watch: 0 },
];

/* ============================================================
   MAIN APP
   ============================================================ */
export default function App() {
  const [theme, setTheme] = useState('dark');
  const [view, setView] = useState('dashboard');
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState('');

  // Inject editorial typography
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@300;400;500;600&display=swap';
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch(e){} };
  }, []);

  const t = useMemo(() => themeTokens(theme), [theme]);
  const selected = EMPLOYEES.find(e => e.id === selectedId);

  const goProfile = (id) => { setSelectedId(id); setView('profile'); };

  return (
    <div className="min-h-screen w-full" style={{ background: t.bg, color: t.text, fontFamily: "'IBM Plex Sans', sans-serif" }}>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(8px);} to { opacity:1; transform:translateY(0);} }
        @keyframes pulse-ring { 0% { box-shadow: 0 0 0 0 rgba(201,168,118,0.4);} 70% { box-shadow: 0 0 0 8px rgba(201,168,118,0);} 100% { box-shadow: 0 0 0 0 rgba(201,168,118,0);} }
        @keyframes shimmer { 0% { background-position: -200% 0;} 100% { background-position: 200% 0;} }
        .anim-up { animation: fadeUp 0.5s ease-out both; }
        .stagger > * { animation: fadeUp 0.5s ease-out both; }
        .stagger > *:nth-child(1){ animation-delay:0.04s; } .stagger > *:nth-child(2){ animation-delay:0.08s; }
        .stagger > *:nth-child(3){ animation-delay:0.12s; } .stagger > *:nth-child(4){ animation-delay:0.16s; }
        .stagger > *:nth-child(5){ animation-delay:0.20s; } .stagger > *:nth-child(6){ animation-delay:0.24s; }
        .stagger > *:nth-child(7){ animation-delay:0.28s; } .stagger > *:nth-child(8){ animation-delay:0.32s; }
        .stagger > *:nth-child(9){ animation-delay:0.36s; } .stagger > *:nth-child(10){ animation-delay:0.40s; }
        .stagger > *:nth-child(11){ animation-delay:0.44s; } .stagger > *:nth-child(12){ animation-delay:0.48s; }
        .pulse-dot { animation: pulse-ring 2s infinite; }
        .grain { position: relative; }
        .grain::after { content:''; position:absolute; inset:0; pointer-events:none; opacity:0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .scrollbar::-webkit-scrollbar-track { background: transparent; }
        .scrollbar::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 3px; }
        .scrollbar::-webkit-scrollbar-thumb:hover { background: ${t.muted}; }
        .ring-glow:hover { box-shadow: 0 0 0 1px ${t.accent}33, 0 8px 24px -4px rgba(0,0,0,0.4); }
        input::placeholder { color: ${t.muted}; opacity: 0.6; }
        .num { font-family: 'IBM Plex Mono', monospace; font-feature-settings: 'tnum'; }
        .serif { font-family: 'Instrument Serif', serif; font-weight: 400; letter-spacing: -0.01em; }
        .uppercase-track { letter-spacing: 0.14em; text-transform: uppercase; }
      `}</style>

      <div className="flex">
        <Sidebar t={t} view={view} setView={(v) => { setView(v); if (v !== 'profile') setSelectedId(null); }} theme={theme} setTheme={setTheme} />
        <div className="flex-1 min-w-0">
          <Header t={t} theme={theme} setTheme={setTheme} search={search} setSearch={setSearch} view={view} selected={selected} onBack={() => setView('directory')} />
          <main className="px-8 py-8 max-w-[1600px] mx-auto">
            {view === 'dashboard' && <Dashboard t={t} goProfile={goProfile} />}
            {view === 'directory' && <Directory t={t} search={search} goProfile={goProfile} />}
            {view === 'profile' && selected && <Profile t={t} emp={selected} />}
            {view === 'briefings' && <ComingSoon t={t} title="Daily CEO Briefing" subtitle="Curated intelligence delivered every morning at 07:00." />}
            {view === 'reports' && <ComingSoon t={t} title="Strategic Reports" subtitle="Generate auto-synthesized executive reports across the workforce." />}
            {view === 'security' && <ComingSoon t={t} title="Security & Audit" subtitle="Role-based access control, audit trails, and encryption policies." />}
          </main>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   THEME TOKENS
   ============================================================ */
function themeTokens(theme) {
  if (theme === 'dark') {
    return {
      bg: '#08090B',
      surface: '#0F1012',
      elev: '#15171A',
      elev2: '#1B1D21',
      border: '#22252A',
      borderStrong: '#2E323A',
      text: '#E5E4E1',
      textStrong: '#F5F4F0',
      muted: '#7C7B75',
      mutedStrong: '#9B9A93',
      accent: '#C9A876',
      accentSoft: '#C9A87622',
      good: '#86C28A',
      warn: '#D4A574',
      bad: '#C97373',
      info: '#7AB8D8',
      isDark: true,
    };
  }
  return {
    bg: '#F8F6F0',
    surface: '#FFFFFF',
    elev: '#FCFAF4',
    elev2: '#F2EFE7',
    border: '#E5E1D5',
    borderStrong: '#D2CDBE',
    text: '#1A1A1A',
    textStrong: '#000000',
    muted: '#7C7A72',
    mutedStrong: '#5A5852',
    accent: '#8B6F3F',
    accentSoft: '#8B6F3F18',
    good: '#3F8B49',
    warn: '#B8842A',
    bad: '#A14242',
    info: '#3D7DA8',
    isDark: false,
  };
}

/* ============================================================
   SIDEBAR
   ============================================================ */
function Sidebar({ t, view, setView, theme, setTheme }) {
  const sections = [
    { label: 'Intelligence', items: [
      { key: 'dashboard', icon: LayoutDashboard, label: 'Executive Overview' },
      { key: 'briefings', icon: Sparkles, label: 'Daily Briefing' },
      { key: 'reports', icon: FileText, label: 'Strategic Reports' },
    ]},
    { label: 'Workforce', items: [
      { key: 'directory', icon: Users, label: 'Personnel Directory' },
      { key: 'profile', icon: Briefcase, label: 'Active Dossier', disabled: view !== 'profile' },
    ]},
    { label: 'System', items: [
      { key: 'security', icon: Shield, label: 'Security & Audit' },
    ]},
  ];

  return (
    <aside className="sticky top-0 h-screen w-[260px] shrink-0 flex flex-col" style={{ background: t.surface, borderRight: `1px solid ${t.border}` }}>
      {/* Brand */}
      <div className="px-6 pt-7 pb-6" style={{ borderBottom: `1px solid ${t.border}` }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md flex items-center justify-center grain" style={{ background: `linear-gradient(135deg, ${t.accent}, ${t.accent}88)` }}>
            <Hexagon className="w-4 h-4" strokeWidth={1.5} style={{ color: t.bg }} />
          </div>
          <div>
            <div className="serif text-[18px] leading-none" style={{ color: t.textStrong }}>Praxis</div>
            <div className="num text-[10px] uppercase-track mt-1" style={{ color: t.muted }}>Executive Cortex</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 overflow-y-auto scrollbar">
        {sections.map((s, i) => (
          <div key={i} className="mb-6">
            <div className="px-3 mb-2 num text-[10px] uppercase-track" style={{ color: t.muted }}>{s.label}</div>
            {s.items.map((item) => {
              const Icon = item.icon;
              const active = view === item.key;
              return (
                <button
                  key={item.key}
                  disabled={item.disabled}
                  onClick={() => setView(item.key)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-left transition-all mb-0.5 group"
                  style={{
                    background: active ? t.elev : 'transparent',
                    color: active ? t.textStrong : (item.disabled ? t.muted : t.text),
                    opacity: item.disabled ? 0.4 : 1,
                    cursor: item.disabled ? 'not-allowed' : 'pointer',
                    borderLeft: `2px solid ${active ? t.accent : 'transparent'}`,
                  }}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-[13px]">{item.label}</span>
                  {active && <ChevronRight className="w-3 h-3 ml-auto" style={{ color: t.accent }} />}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User card + theme */}
      <div className="px-4 pb-5 pt-3" style={{ borderTop: `1px solid ${t.border}` }}>
        <div className="flex items-center gap-3 px-2 py-2.5 rounded-md" style={{ background: t.elev }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-medium" style={{ background: t.accent, color: t.bg }}>FA</div>
          <div className="flex-1 min-w-0">
            <div className="text-[12px] leading-tight truncate" style={{ color: t.textStrong }}>Faizan A.</div>
            <div className="num text-[10px] uppercase-track" style={{ color: t.muted }}>CEO · Owner</div>
          </div>
        </div>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="mt-3 w-full flex items-center gap-2 px-3 py-2 rounded-md text-[12px] transition-colors"
          style={{ background: 'transparent', color: t.muted, border: `1px solid ${t.border}` }}
        >
          {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>
      </div>
    </aside>
  );
}

/* ============================================================
   HEADER
   ============================================================ */
function Header({ t, theme, setTheme, search, setSearch, view, selected, onBack }) {
  const breadcrumb = view === 'dashboard' ? ['Intelligence', 'Executive Overview']
    : view === 'directory' ? ['Workforce', 'Personnel Directory']
    : view === 'profile' && selected ? ['Workforce', 'Personnel Directory', selected.name]
    : view === 'briefings' ? ['Intelligence', 'Daily Briefing']
    : view === 'reports' ? ['Intelligence', 'Strategic Reports']
    : view === 'security' ? ['System', 'Security & Audit']
    : ['—'];

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <header className="sticky top-0 z-20 backdrop-blur-md" style={{ background: t.isDark ? 'rgba(8,9,11,0.7)' : 'rgba(248,246,240,0.7)', borderBottom: `1px solid ${t.border}` }}>
      <div className="px-8 py-4 flex items-center gap-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 num text-[11px] uppercase-track">
          {view === 'profile' && (
            <button onClick={onBack} className="mr-1 p-1 rounded hover:bg-black/5" style={{ color: t.muted }}>
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          )}
          {breadcrumb.map((b, i) => (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight className="w-3 h-3" style={{ color: t.muted }} />}
              <span style={{ color: i === breadcrumb.length - 1 ? t.textStrong : t.muted }}>{b}</span>
            </React.Fragment>
          ))}
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md ml-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: t.muted }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dossiers, notes, KPIs…"
            className="w-full pl-9 pr-16 py-2 rounded-md text-[12px] outline-none transition-colors"
            style={{ background: t.elev, color: t.text, border: `1px solid ${t.border}` }}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5 num text-[10px] px-1.5 py-0.5 rounded" style={{ background: t.elev2, color: t.muted }}>
            <Command className="w-2.5 h-2.5" /> K
          </div>
        </div>

        {/* Date + actions */}
        <div className="hidden lg:flex items-center gap-2 num text-[11px]" style={{ color: t.muted }}>
          <span>{dateStr}</span>
          <span style={{ color: t.borderStrong }}>·</span>
          <span style={{ color: t.text }}>{timeStr}</span>
        </div>
        <button className="relative p-2 rounded-md transition-colors" style={{ color: t.muted, background: t.elev, border: `1px solid ${t.border}` }}>
          <Bell className="w-3.5 h-3.5" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full" style={{ background: t.accent }} />
        </button>
      </div>
    </header>
  );
}

/* ============================================================
   DASHBOARD VIEW
   ============================================================ */
function Dashboard({ t, goProfile }) {
  const stats = [
    { label: 'Total Personnel', value: 60, delta: '+3', trend: 'up', sub: 'across 5 departments' },
    { label: 'Active Headcount', value: 58, delta: '96.7%', trend: 'flat', sub: '2 on leave' },
    { label: 'High Performers', value: 14, delta: '+2', trend: 'up', sub: 'Band A · top 23%' },
    { label: 'Under Observation', value: 5, delta: '−1', trend: 'down', sub: 'PIPs active' },
    { label: 'Promotion Ready', value: 9, delta: '+4', trend: 'up', sub: 'eligible Q2 cycle' },
    { label: 'Open Escalations', value: 3, delta: '0', trend: 'flat', sub: '2 reviewed' },
  ];

  const heatmap = [
    ['Operations',   88, 91, 89, 92, 94, 90, 92],
    ['Data Ops',     76, 78, 79, 80, 81, 79, 80],
    ['Marketing',    85, 87, 88, 90, 91, 89, 91],
    ['Sales',        82, 84, 86, 88, 89, 87, 88],
    ['People',       80, 82, 83, 85, 86, 85, 86],
  ];

  const trend = MONTHS.map((m, i) => ({
    month: m,
    productivity: 76 + i*1.2 + (i%3===0?2:0),
    engagement: 70 + i*1.1,
    quality: 80 + i*0.9,
  }));

  const topPerformers = [...EMPLOYEES].sort((a,b) => b.performance - a.performance).slice(0, 5);
  const watch = EMPLOYEES.filter(e => e.status === 'observation' || e.burnoutRisk > 45).slice(0, 4);

  return (
    <div className="anim-up">
      {/* Page header */}
      <div className="mb-10">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="num text-[10px] uppercase-track" style={{ color: t.accent }}>◆ Briefing № 0142</span>
          <span className="num text-[10px] uppercase-track" style={{ color: t.muted }}>Restricted · CEO</span>
        </div>
        <h1 className="serif text-[64px] leading-[1.05] tracking-tight" style={{ color: t.textStrong }}>
          Executive Intelligence
        </h1>
        <p className="text-[14px] mt-3 max-w-2xl" style={{ color: t.mutedStrong }}>
          A consolidated view of human capital across the organization. Behavioral signals, performance trajectories, and confidential dossiers — synthesized for executive decision.
        </p>
      </div>

      {/* Stat row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px stagger mb-10" style={{ background: t.border, border: `1px solid ${t.border}` }}>
        {stats.map((s, i) => (
          <div key={i} className="p-5" style={{ background: t.surface }}>
            <div className="num text-[10px] uppercase-track mb-3" style={{ color: t.muted }}>{s.label}</div>
            <div className="flex items-baseline gap-2 mb-2">
              <div className="serif text-[42px] leading-none" style={{ color: t.textStrong }}>{s.value}</div>
              <div className="num text-[11px] flex items-center gap-0.5" style={{ color: s.trend === 'up' ? t.good : s.trend === 'down' ? t.bad : t.muted }}>
                {s.trend === 'up' && <ArrowUpRight className="w-3 h-3" />}
                {s.trend === 'down' && <ArrowDownRight className="w-3 h-3" />}
                {s.delta}
              </div>
            </div>
            <div className="text-[11px]" style={{ color: t.muted }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Two col: trend chart + dept heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <Panel t={t} className="lg:col-span-2" title="Workforce Trajectory" subtitle="12-month rolling indices · normalized" right={<LegendDot t={t} items={[{c:t.accent,l:'Productivity'},{c:t.info,l:'Engagement'},{c:t.good,l:'Quality'}]} />}>
          <div className="h-[280px] mt-4">
            <ResponsiveContainer>
              <AreaChart data={trend} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={t.accent} stopOpacity={0.35}/>
                    <stop offset="100%" stopColor={t.accent} stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={t.info} stopOpacity={0.25}/>
                    <stop offset="100%" stopColor={t.info} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={t.border} strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="month" stroke={t.muted} fontSize={10} tickLine={false} axisLine={false} fontFamily="IBM Plex Mono" />
                <YAxis stroke={t.muted} fontSize={10} tickLine={false} axisLine={false} fontFamily="IBM Plex Mono" domain={[60, 100]} />
                <Tooltip contentStyle={{ background: t.elev, border: `1px solid ${t.border}`, borderRadius: 4, fontSize: 11, fontFamily: 'IBM Plex Mono' }} />
                <Area type="monotone" dataKey="productivity" stroke={t.accent} strokeWidth={1.5} fill="url(#g1)" />
                <Area type="monotone" dataKey="engagement"   stroke={t.info}   strokeWidth={1.5} fill="url(#g2)" />
                <Line type="monotone" dataKey="quality"      stroke={t.good}   strokeWidth={1.5} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel t={t} title="Department Heatmap" subtitle="Weekly performance · last 7 weeks">
          <div className="mt-5 space-y-2">
            {heatmap.map(([name, ...vals], i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-20 text-[11px] truncate" style={{ color: t.text }}>{name}</div>
                <div className="flex gap-1 flex-1">
                  {vals.map((v, j) => {
                    const intensity = (v - 70) / 30; // 0..1
                    return (
                      <div key={j}
                        className="flex-1 h-6 rounded-sm flex items-center justify-center num text-[9px]"
                        style={{
                          background: `${t.accent}${Math.round(intensity * 200 + 30).toString(16).padStart(2,'0')}`,
                          color: intensity > 0.5 ? t.bg : t.text
                        }}
                      >{v}</div>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between pt-3 mt-3 num text-[9px] uppercase-track" style={{ color: t.muted, borderTop: `1px solid ${t.border}` }}>
              <span>W-7</span><span>W-6</span><span>W-5</span><span>W-4</span><span>W-3</span><span>W-2</span><span>W-1</span>
            </div>
          </div>
        </Panel>
      </div>

      {/* Three col: top performers, watch, AI insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <Panel t={t} title="Top Performers" subtitle="By composite score this period" right={<button className="num text-[10px] uppercase-track" style={{ color: t.accent }}>View all</button>}>
          <div className="mt-4 space-y-px" style={{ background: t.border }}>
            {topPerformers.map((e, i) => (
              <button key={e.id} onClick={() => goProfile(e.id)} className="w-full flex items-center gap-3 px-3 py-3 text-left transition-colors hover:opacity-90" style={{ background: t.surface }}>
                <div className="num text-[10px] w-4" style={{ color: t.muted }}>{String(i+1).padStart(2,'0')}</div>
                <Avatar t={t} emp={e} size={32} />
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] truncate" style={{ color: t.textStrong }}>{e.name}</div>
                  <div className="num text-[10px]" style={{ color: t.muted }}>{e.role}</div>
                </div>
                <ScoreBadge t={t} value={e.performance} />
              </button>
            ))}
          </div>
        </Panel>

        <Panel t={t} title="Under Observation" subtitle="Burnout · escalation · retention risk" badge="3 active">
          <div className="mt-4 space-y-3">
            {watch.map(e => (
              <button key={e.id} onClick={() => goProfile(e.id)} className="w-full p-3 rounded-md text-left transition-all" style={{ background: t.elev, border: `1px solid ${t.border}` }}>
                <div className="flex items-start gap-3">
                  <Avatar t={t} emp={e} size={28} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="text-[12px]" style={{ color: t.textStrong }}>{e.name}</div>
                      <span className="num text-[9px] uppercase-track px-1.5 py-0.5 rounded" style={{ background: `${t.bad}22`, color: t.bad }}>
                        {e.status === 'observation' ? 'PIP' : 'BURNOUT'}
                      </span>
                    </div>
                    <div className="num text-[10px] mt-0.5" style={{ color: t.muted }}>{e.role}</div>
                    <div className="mt-2 flex items-center gap-3">
                      <MiniMetric t={t} label="PERF" value={e.performance} good={t.good} bad={t.bad} />
                      <MiniMetric t={t} label="BURN" value={e.burnoutRisk} good={t.bad} bad={t.good} invert />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Panel>

        <Panel t={t} title="AI Strategic Insights" subtitle="Synthesized from 142 signals · today" right={<Sparkles className="w-3.5 h-3.5" style={{ color: t.accent }} />}>
          <div className="mt-4 space-y-3">
            {[
              { tag: 'OPPORTUNITY', color: t.good, text: 'Sneha Reddy is operating at Lead-tier performance for 4 consecutive months. Consider title elevation in Q2 review.' },
              { tag: 'RISK',        color: t.bad,  text: 'Ishaan Verma logged 3 unscheduled out-of-office windows. Recruiter contact pattern flagged. Initiate retention discussion.' },
              { tag: 'PATTERN',     color: t.info, text: 'Data Ops department shows widening gap (−9pts) vs Operations. Likely root cause: unclear reporting cadence under V. Singh.' },
              { tag: 'WIN',         color: t.warn, text: 'Quality scores across the board climbed +3.2pts after the EOD reporting framework rollout. Document the playbook.' },
            ].map((insight, i) => (
              <div key={i} className="p-3 rounded-md" style={{ background: t.elev, border: `1px solid ${t.border}`, borderLeft: `2px solid ${insight.color}` }}>
                <div className="num text-[9px] uppercase-track mb-1.5" style={{ color: insight.color }}>{insight.tag}</div>
                <div className="text-[12px] leading-relaxed" style={{ color: t.text }}>{insight.text}</div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Department comparison */}
      <Panel t={t} title="Department Composition" subtitle="Headcount, average score, top performers, watch list">
        <div className="mt-5 grid grid-cols-1 md:grid-cols-5 gap-px" style={{ background: t.border, border: `1px solid ${t.border}` }}>
          {DEPT_DATA.map((d, i) => (
            <div key={i} className="p-5" style={{ background: t.surface }}>
              <div className="text-[12px] mb-1" style={{ color: t.textStrong }}>{d.dept}</div>
              <div className="num text-[10px] uppercase-track mb-4" style={{ color: t.muted }}>{d.headcount} headcount</div>
              <div className="serif text-[36px] leading-none mb-3" style={{ color: t.accent }}>{d.avg}</div>
              <div className="h-1 rounded-full mb-4" style={{ background: t.elev }}>
                <div className="h-full rounded-full" style={{ width: `${d.avg}%`, background: t.accent }} />
              </div>
              <div className="flex items-center justify-between text-[10px] num">
                <div><span style={{ color: t.muted }}>TOP </span><span style={{ color: t.good }}>{d.top}</span></div>
                <div><span style={{ color: t.muted }}>WATCH </span><span style={{ color: t.bad }}>{d.watch}</span></div>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* ============================================================
   DIRECTORY VIEW
   ============================================================ */
function Directory({ t, search, goProfile }) {
  const [filterDept, setFilterDept] = useState('All');
  const [filterBand, setFilterBand] = useState('All');
  const [sort, setSort] = useState('performance');

  const depts = ['All', ...new Set(EMPLOYEES.map(e => e.dept))];
  const bands = ['All', 'A', 'B', 'C'];

  const filtered = useMemo(() => {
    let list = EMPLOYEES.filter(e => {
      if (filterDept !== 'All' && e.dept !== filterDept) return false;
      if (filterBand !== 'All' && e.band !== filterBand) return false;
      if (search && !`${e.name} ${e.role} ${e.dept}`.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
    list.sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : b[sort] - a[sort]);
    return list;
  }, [filterDept, filterBand, search, sort]);

  return (
    <div className="anim-up">
      <div className="mb-8 flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="num text-[10px] uppercase-track mb-2" style={{ color: t.accent }}>◆ Personnel Index</div>
          <h1 className="serif text-[48px] leading-[1.05]" style={{ color: t.textStrong }}>Personnel Directory</h1>
          <p className="text-[13px] mt-2" style={{ color: t.mutedStrong }}>{filtered.length} dossiers · click any record to open the full intelligence file.</p>
        </div>
        <div className="flex items-center gap-2 num text-[11px]">
          <FilterSelect t={t} label="Department" value={filterDept} options={depts} onChange={setFilterDept} />
          <FilterSelect t={t} label="Band" value={filterBand} options={bands} onChange={setFilterBand} />
          <FilterSelect t={t} label="Sort by" value={sort} options={['performance', 'leadership', 'attendance', 'name']} onChange={setSort} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px stagger" style={{ background: t.border, border: `1px solid ${t.border}` }}>
        {filtered.map(e => (
          <button key={e.id} onClick={() => goProfile(e.id)} className="text-left p-5 transition-all group ring-glow" style={{ background: t.surface }}>
            <div className="flex items-start gap-4 mb-4">
              <Avatar t={t} emp={e} size={48} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <div className="text-[14px] truncate" style={{ color: t.textStrong }}>{e.name}</div>
                  <BandPill t={t} band={e.band} />
                </div>
                <div className="text-[11px] truncate" style={{ color: t.muted }}>{e.role}</div>
                <div className="num text-[10px] uppercase-track mt-1" style={{ color: t.muted }}>{e.id} · {e.dept}</div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: t.accent }} />
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4" style={{ borderTop: `1px solid ${t.border}` }}>
              <Metric t={t} label="Perf" value={e.performance} />
              <Metric t={t} label="Lead" value={e.leadership} />
              <Metric t={t} label="Attn" value={e.attendance} />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {e.status === 'observation' && (
                  <span className="num text-[9px] uppercase-track px-1.5 py-0.5 rounded" style={{ background: `${t.bad}22`, color: t.bad }}>Observation</span>
                )}
                {e.burnoutRisk > 45 && (
                  <span className="num text-[9px] uppercase-track px-1.5 py-0.5 rounded" style={{ background: `${t.warn}22`, color: t.warn }}>Burnout risk</span>
                )}
                {e.promotionReady > 80 && (
                  <span className="num text-[9px] uppercase-track px-1.5 py-0.5 rounded" style={{ background: `${t.good}22`, color: t.good }}>Promo ready</span>
                )}
              </div>
              <div className="num text-[10px]" style={{ color: t.muted }}>{e.tenure}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   PROFILE VIEW
   ============================================================ */
function Profile({ t, emp }) {
  const [tab, setTab] = useState('overview');
  const tabs = [
    { key: 'overview',   label: 'Overview' },
    { key: 'behavioral', label: 'Behavioral Intelligence' },
    { key: 'performance',label: 'Performance Track' },
    { key: 'notes',      label: 'Strategic Notes', restricted: true },
    { key: 'comms',      label: 'Communications' },
    { key: 'attendance', label: 'Attendance' },
  ];

  return (
    <div className="anim-up">
      {/* Hero */}
      <div className="mb-8 p-8 rounded-md grain" style={{ background: `linear-gradient(135deg, ${t.elev}, ${t.surface})`, border: `1px solid ${t.border}` }}>
        <div className="flex items-start gap-6 flex-wrap">
          <div className="relative">
            <div className="w-24 h-24 rounded-md flex items-center justify-center serif text-[40px]" style={{ background: emp.accent, color: t.bg, border: `1px solid ${t.borderStrong}` }}>{emp.avatar}</div>
            <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded num text-[9px] uppercase-track" style={{ background: t.bg, color: t.accent, border: `1px solid ${t.accent}` }}>BAND {emp.band}</div>
          </div>
          <div className="flex-1 min-w-[280px]">
            <div className="flex items-center gap-2 mb-2">
              <span className="num text-[10px] uppercase-track" style={{ color: t.accent }}>◆ Dossier</span>
              <span className="num text-[10px] uppercase-track" style={{ color: t.muted }}>{emp.id}</span>
              <span className="num text-[10px] uppercase-track px-1.5 py-0.5 rounded" style={{ background: emp.status === 'active' ? `${t.good}22` : `${t.bad}22`, color: emp.status === 'active' ? t.good : t.bad }}>
                <span className="inline-block w-1 h-1 rounded-full mr-1 align-middle pulse-dot" style={{ background: emp.status === 'active' ? t.good : t.bad }} />
                {emp.status}
              </span>
            </div>
            <h1 className="serif text-[52px] leading-[1] mb-2" style={{ color: t.textStrong }}>{emp.name}</h1>
            <div className="text-[14px]" style={{ color: t.mutedStrong }}>{emp.role}</div>
            <div className="num text-[11px] mt-1" style={{ color: t.muted }}>{emp.dept} · Reports to {emp.reports} · {emp.tenure} tenure</div>
            <div className="mt-4 flex flex-wrap gap-4 num text-[11px]">
              <InfoLine t={t} icon={Mail} value={emp.email} />
              <InfoLine t={t} icon={Phone} value={emp.phone} />
              <InfoLine t={t} icon={MapPin} value={emp.location} />
              <InfoLine t={t} icon={Clock} value={emp.shift} />
            </div>
          </div>
          <div className="flex flex-col gap-2 min-w-[200px]">
            <ScoreBlock t={t} label="Performance"        value={emp.performance}    color={t.accent} />
            <ScoreBlock t={t} label="Promotion Ready"    value={emp.promotionReady} color={t.good} />
            <ScoreBlock t={t} label="Burnout Risk"       value={emp.burnoutRisk}    color={emp.burnoutRisk > 40 ? t.bad : t.muted} invert />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-6 overflow-x-auto scrollbar" style={{ borderBottom: `1px solid ${t.border}` }}>
        {tabs.map(tb => (
          <button
            key={tb.key}
            onClick={() => setTab(tb.key)}
            className="px-4 py-3 text-[12px] whitespace-nowrap transition-colors flex items-center gap-1.5"
            style={{
              color: tab === tb.key ? t.textStrong : t.muted,
              borderBottom: `2px solid ${tab === tb.key ? t.accent : 'transparent'}`,
              marginBottom: '-1px',
            }}
          >
            {tb.restricted && <Lock className="w-3 h-3" />}
            {tb.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'overview' && <TabOverview t={t} emp={emp} />}
      {tab === 'behavioral' && <TabBehavioral t={t} emp={emp} />}
      {tab === 'performance' && <TabPerformance t={t} emp={emp} />}
      {tab === 'notes' && <TabNotes t={t} emp={emp} />}
      {tab === 'comms' && <TabComms t={t} emp={emp} />}
      {tab === 'attendance' && <TabAttendance t={t} emp={emp} />}
    </div>
  );
}

/* ============================================================
   PROFILE TABS
   ============================================================ */
function TabOverview({ t, emp }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Panel t={t} title="AI Executive Summary" subtitle="Synthesized from behavioral + performance signals" right={<Sparkles className="w-3.5 h-3.5" style={{ color: t.accent }} />}>
          <div className="mt-4 p-4 rounded-md" style={{ background: t.elev, borderLeft: `2px solid ${t.accent}` }}>
            <p className="serif italic text-[18px] leading-relaxed" style={{ color: t.text }}>
              {emp.name.split(' ')[0]} demonstrates {emp.performance >= 90 ? 'exceptional' : emp.performance >= 80 ? 'strong' : 'adequate'} composite performance with {emp.behavioral.Ownership >= 90 ? 'standout ownership' : 'reliable execution'} traits. Behavioral pattern suggests {emp.promotionReady > 80 ? 'imminent readiness for elevation' : emp.promotionReady > 60 ? 'mid-cycle development potential' : 'continued role tenure with structured coaching'}. {emp.burnoutRisk > 40 ? 'Burnout indicators warrant proactive intervention.' : 'Engagement signals remain healthy.'}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-px mt-4" style={{ background: t.border, border: `1px solid ${t.border}` }}>
            <Stat t={t} label="Composite Score"    value={Math.round((emp.performance + emp.leadership + emp.attendance) / 3)} suffix="/100" />
            <Stat t={t} label="Retention Index"    value={emp.retention} suffix="%" color={emp.retention > 75 ? t.good : t.warn} />
            <Stat t={t} label="Leadership Signal"  value={emp.leadership} suffix="/100" />
          </div>
        </Panel>

        <Panel t={t} title="Recent Performance Trajectory" subtitle="Last 12 months">
          <div className="h-[220px] mt-4">
            <ResponsiveContainer>
              <LineChart data={emp.history.map((v,i) => ({ m: MONTHS[i], score: v, kpi: emp.kpi[i], q: emp.quality[i] }))} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                <CartesianGrid stroke={t.border} strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="m" stroke={t.muted} fontSize={10} tickLine={false} axisLine={false} fontFamily="IBM Plex Mono" />
                <YAxis stroke={t.muted} fontSize={10} tickLine={false} axisLine={false} fontFamily="IBM Plex Mono" domain={[50, 100]} />
                <Tooltip contentStyle={{ background: t.elev, border: `1px solid ${t.border}`, borderRadius: 4, fontSize: 11, fontFamily: 'IBM Plex Mono' }} />
                <Line type="monotone" dataKey="score" stroke={t.accent} strokeWidth={2} dot={{ r: 2.5, fill: t.accent }} />
                <Line type="monotone" dataKey="kpi"   stroke={t.info}   strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
                <Line type="monotone" dataKey="q"     stroke={t.good}   strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <LegendDot t={t} items={[{c:t.accent,l:'Composite'},{c:t.info,l:'KPI'},{c:t.good,l:'Quality'}]} className="mt-2" />
        </Panel>
      </div>

      <div className="space-y-6">
        <Panel t={t} title="Compensation & Role">
          <dl className="mt-4 space-y-3 num text-[12px]">
            <Row t={t} k="Salary" v={emp.salary} />
            <Row t={t} k="Joined" v={emp.joined} />
            <Row t={t} k="Tenure" v={emp.tenure} />
            <Row t={t} k="Reports To" v={emp.reports} />
            <Row t={t} k="Department" v={emp.dept} />
            <Row t={t} k="Shift" v={emp.shift} />
          </dl>
        </Panel>

        <Panel t={t} title="Quick Signals">
          <div className="mt-4 space-y-3">
            <SignalBar t={t} label="Performance"    value={emp.performance} />
            <SignalBar t={t} label="Leadership"     value={emp.leadership} />
            <SignalBar t={t} label="Attendance"     value={emp.attendance} />
            <SignalBar t={t} label="Promotion Ready" value={emp.promotionReady} />
            <SignalBar t={t} label="Retention"       value={emp.retention} />
            <SignalBar t={t} label="Burnout Risk"    value={emp.burnoutRisk} invert />
          </div>
        </Panel>
      </div>
    </div>
  );
}

function TabBehavioral({ t, emp }) {
  const data = Object.entries(emp.behavioral).map(([k, v]) => ({ trait: k, value: v }));
  const sorted = [...data].sort((a,b) => b.value - a.value);
  const strengths = sorted.slice(0, 3);
  const weaknesses = sorted.slice(-3).reverse();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Panel t={t} className="lg:col-span-2" title="Behavioral Radar" subtitle="10-dimensional personality and execution profile">
        <div className="h-[420px] mt-4">
          <ResponsiveContainer>
            <RadarChart data={data} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
              <PolarGrid stroke={t.border} />
              <PolarAngleAxis dataKey="trait" tick={{ fill: t.muted, fontSize: 10, fontFamily: 'IBM Plex Mono' }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: t.muted, fontSize: 9, fontFamily: 'IBM Plex Mono' }} stroke={t.border} />
              <Radar dataKey="value" stroke={t.accent} fill={t.accent} fillOpacity={0.25} strokeWidth={1.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <div className="space-y-6">
        <Panel t={t} title="Standout Strengths" right={<TrendingUp className="w-3.5 h-3.5" style={{ color: t.good }} />}>
          <div className="mt-4 space-y-2">
            {strengths.map(s => (
              <div key={s.trait} className="flex items-center justify-between p-2.5 rounded" style={{ background: t.elev }}>
                <span className="text-[12px]" style={{ color: t.text }}>{s.trait}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1 rounded-full" style={{ background: t.border }}>
                    <div className="h-full rounded-full" style={{ width: `${s.value}%`, background: t.good }} />
                  </div>
                  <span className="num text-[11px] w-7 text-right" style={{ color: t.good }}>{s.value}</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel t={t} title="Development Areas" right={<TrendingDown className="w-3.5 h-3.5" style={{ color: t.warn }} />}>
          <div className="mt-4 space-y-2">
            {weaknesses.map(s => (
              <div key={s.trait} className="flex items-center justify-between p-2.5 rounded" style={{ background: t.elev }}>
                <span className="text-[12px]" style={{ color: t.text }}>{s.trait}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1 rounded-full" style={{ background: t.border }}>
                    <div className="h-full rounded-full" style={{ width: `${s.value}%`, background: t.warn }} />
                  </div>
                  <span className="num text-[11px] w-7 text-right" style={{ color: t.warn }}>{s.value}</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel t={t} className="lg:col-span-3" title="Trait Matrix" subtitle="Full behavioral fingerprint">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-px mt-4" style={{ background: t.border, border: `1px solid ${t.border}` }}>
          {data.map(d => (
            <div key={d.trait} className="p-4" style={{ background: t.surface }}>
              <div className="num text-[9px] uppercase-track mb-2" style={{ color: t.muted }}>{d.trait}</div>
              <div className="serif text-[28px] leading-none mb-2" style={{ color: t.textStrong }}>{d.value}</div>
              <div className="h-0.5 rounded-full" style={{ background: t.border }}>
                <div className="h-full rounded-full" style={{ width: `${d.value}%`, background: d.value >= 85 ? t.good : d.value >= 70 ? t.accent : t.warn }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function TabPerformance({ t, emp }) {
  const data = emp.history.map((v, i) => ({ m: MONTHS[i], composite: v, kpi: emp.kpi[i], quality: emp.quality[i] }));

  return (
    <div className="space-y-6">
      <Panel t={t} title="Performance Composite" subtitle="12-month trend across composite, KPI, and quality dimensions">
        <div className="h-[320px] mt-4">
          <ResponsiveContainer>
            <AreaChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id={`pgrad-${emp.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={t.accent} stopOpacity={0.3}/>
                  <stop offset="100%" stopColor={t.accent} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke={t.border} strokeDasharray="2 4" vertical={false} />
              <XAxis dataKey="m" stroke={t.muted} fontSize={10} tickLine={false} axisLine={false} fontFamily="IBM Plex Mono" />
              <YAxis stroke={t.muted} fontSize={10} tickLine={false} axisLine={false} fontFamily="IBM Plex Mono" domain={[40, 100]} />
              <Tooltip contentStyle={{ background: t.elev, border: `1px solid ${t.border}`, borderRadius: 4, fontSize: 11, fontFamily: 'IBM Plex Mono' }} />
              <Area type="monotone" dataKey="composite" stroke={t.accent} strokeWidth={2} fill={`url(#pgrad-${emp.id})`} />
              <Line type="monotone" dataKey="kpi" stroke={t.info} strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="quality" stroke={t.good} strokeWidth={1.5} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <LegendDot t={t} items={[{c:t.accent,l:'Composite'},{c:t.info,l:'KPI'},{c:t.good,l:'Quality'}]} className="mt-2" />
      </Panel>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-px" style={{ background: t.border, border: `1px solid ${t.border}` }}>
        <Stat t={t} label="Current Score"    value={emp.performance} suffix="/100" />
        <Stat t={t} label="6-mo Avg"          value={Math.round(emp.history.slice(-6).reduce((a,b)=>a+b,0)/6)} suffix="/100" />
        <Stat t={t} label="Target Achievement" value={Math.round(emp.kpi[emp.kpi.length-1])} suffix="%" color={t.good} />
        <Stat t={t} label="Quality Index"     value={Math.round(emp.quality[emp.quality.length-1])} suffix="/100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Panel t={t} title="Quarterly KPI Achievement" subtitle="Last 4 quarters">
          <div className="h-[220px] mt-4">
            <ResponsiveContainer>
              <BarChart data={[
                { q: 'Q3 25', target: 100, actual: emp.kpi[2] },
                { q: 'Q4 25', target: 100, actual: emp.kpi[5] },
                { q: 'Q1 26', target: 100, actual: emp.kpi[8] },
                { q: 'Q2 26', target: 100, actual: emp.kpi[11] },
              ]} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                <CartesianGrid stroke={t.border} strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="q" stroke={t.muted} fontSize={10} tickLine={false} axisLine={false} fontFamily="IBM Plex Mono" />
                <YAxis stroke={t.muted} fontSize={10} tickLine={false} axisLine={false} fontFamily="IBM Plex Mono" />
                <Tooltip contentStyle={{ background: t.elev, border: `1px solid ${t.border}`, borderRadius: 4, fontSize: 11, fontFamily: 'IBM Plex Mono' }} />
                <Bar dataKey="target" fill={t.border} radius={[2,2,0,0]} />
                <Bar dataKey="actual" fill={t.accent} radius={[2,2,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel t={t} title="Performance Bands" subtitle="Distribution across the org">
          <div className="mt-4 space-y-4">
            {[
              { band: 'A · Top tier (90+)', count: 14, you: emp.performance >= 90 },
              { band: 'B · Strong (75–89)',  count: 28, you: emp.performance >= 75 && emp.performance < 90 },
              { band: 'C · Developing (60–74)', count: 12, you: emp.performance >= 60 && emp.performance < 75 },
              { band: 'D · At risk (<60)',  count: 6,  you: emp.performance < 60 },
            ].map((b, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] flex items-center gap-2" style={{ color: t.text }}>
                    {b.band}
                    {b.you && <span className="num text-[9px] uppercase-track px-1.5 py-0.5 rounded" style={{ background: t.accentSoft, color: t.accent }}>You</span>}
                  </span>
                  <span className="num text-[11px]" style={{ color: t.muted }}>{b.count}</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: t.elev }}>
                  <div className="h-full rounded-full" style={{ width: `${(b.count/60)*100}%`, background: b.you ? t.accent : t.borderStrong }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function TabNotes({ t, emp }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="mb-4 p-3 rounded-md flex items-center gap-3" style={{ background: t.elev, border: `1px dashed ${t.borderStrong}` }}>
          <Lock className="w-4 h-4" style={{ color: t.accent }} />
          <div className="num text-[10px] uppercase-track" style={{ color: t.muted }}>Restricted · CEO Eyes Only · Activity logged · {emp.notes.length} entries</div>
          <button className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px]" style={{ background: t.surface, color: t.text, border: `1px solid ${t.border}` }}>
            <Plus className="w-3 h-3" /> New entry
          </button>
        </div>

        <div className="space-y-4">
          {emp.notes.map((n, i) => (
            <div key={i} className="p-5 rounded-md" style={{ background: t.surface, border: `1px solid ${t.border}`, borderLeft: `2px solid ${tagColor(n.tag, t)}` }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="num text-[9px] uppercase-track px-1.5 py-0.5 rounded" style={{ background: `${tagColor(n.tag, t)}22`, color: tagColor(n.tag, t) }}>{n.tag}</span>
                  <span className="num text-[10px]" style={{ color: t.muted }}>{n.date}</span>
                  <span className="num text-[10px]" style={{ color: t.muted }}>·</span>
                  <span className="num text-[10px] uppercase-track" style={{ color: t.text }}>{n.author}</span>
                </div>
                <button className="p-1 opacity-50 hover:opacity-100" style={{ color: t.muted }}>
                  <MoreHorizontal className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="serif text-[17px] leading-relaxed" style={{ color: t.text }}>{n.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <Panel t={t} title="Confidentiality Status" right={<Shield className="w-3.5 h-3.5" style={{ color: t.accent }} />}>
          <div className="mt-4 space-y-3 num text-[11px]">
            <Row t={t} k="Classification" v="L4 — CEO" />
            <Row t={t} k="Encryption" v="AES-256" />
            <Row t={t} k="Access count (30d)" v="3" />
            <Row t={t} k="Last accessed" v="2h ago" />
            <Row t={t} k="Audit trail" v="Active" />
          </div>
        </Panel>

        <Panel t={t} title="Tag Distribution">
          <div className="mt-4 space-y-2">
            {['STRATEGIC', 'CONFIDENTIAL', 'PROMOTION', 'WATCH', 'BURNOUT', 'WARNING'].map(tag => {
              const count = emp.notes.filter(n => n.tag === tag).length;
              return (
                <div key={tag} className="flex items-center justify-between p-2 rounded" style={{ background: count ? t.elev : 'transparent' }}>
                  <span className="num text-[10px] uppercase-track" style={{ color: count ? tagColor(tag, t) : t.muted }}>{tag}</span>
                  <span className="num text-[10px]" style={{ color: count ? t.text : t.muted }}>{count}</span>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function TabComms({ t, emp }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Panel t={t} className="lg:col-span-2" title="Communications Timeline" subtitle="Meetings, feedback, warnings, appreciation, escalations">
        <div className="mt-5 relative" style={{ paddingLeft: '24px' }}>
          <div className="absolute left-2 top-2 bottom-2 w-px" style={{ background: t.border }} />
          {emp.comms.map((c, i) => (
            <div key={i} className="relative mb-5 pl-5">
              <div className="absolute left-[-2px] top-1 w-2.5 h-2.5 rounded-full" style={{ background: t.bg, border: `1.5px solid ${commsColor(c.type, t)}` }} />
              <div className="num text-[10px] uppercase-track mb-1" style={{ color: t.muted }}>{c.date} · <span style={{ color: commsColor(c.type, t) }}>{c.type}</span></div>
              <div className="text-[13px]" style={{ color: t.text }}>{c.label}</div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="space-y-6">
        <Panel t={t} title="Communication Stats">
          <div className="grid grid-cols-2 gap-px mt-4" style={{ background: t.border, border: `1px solid ${t.border}` }}>
            <Stat t={t} label="Meetings" value={emp.comms.filter(c => c.type === 'Meeting').length} small />
            <Stat t={t} label="Feedback" value={emp.comms.filter(c => c.type === 'Feedback').length} small />
            <Stat t={t} label="Praise" value={emp.comms.filter(c => c.type === 'Appreciation').length} small color={t.good} />
            <Stat t={t} label="Warnings" value={emp.comms.filter(c => c.type === 'Warning').length} small color={t.bad} />
          </div>
        </Panel>

        <Panel t={t} title="Engagement Pulse">
          <div className="mt-4 space-y-3">
            <SignalBar t={t} label="Response Rate" value={88} />
            <SignalBar t={t} label="Initiative"     value={72} />
            <SignalBar t={t} label="Reciprocity"    value={84} />
          </div>
        </Panel>
      </div>
    </div>
  );
}

function TabAttendance({ t, emp }) {
  const a = emp.attendance;
  const total = a.present + a.absent + a.late + a.leaves;
  const pct = Math.round((a.present / total) * 100);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px" style={{ background: t.border, border: `1px solid ${t.border}` }}>
        <Stat t={t} label="Present"  value={a.present}  suffix={` /${total}`} color={t.good} />
        <Stat t={t} label="Late"     value={a.late}     color={t.warn} />
        <Stat t={t} label="Leaves"   value={a.leaves}   color={t.info} />
        <Stat t={t} label="Absent"   value={a.absent}   color={t.bad} />
      </div>

      <Panel t={t} title="Attendance Calendar" subtitle={`30-day view · ${pct}% present rate`}>
        <div className="mt-5 grid grid-cols-7 gap-1.5">
          {['M','T','W','T','F','S','S'].map((d, i) => (
            <div key={i} className="num text-[9px] uppercase-track text-center" style={{ color: t.muted }}>{d}</div>
          ))}
          {a.days.map((s, i) => {
            const colors = { present: t.good, absent: t.bad, late: t.warn, leave: t.info };
            const c = colors[s];
            return (
              <div key={i} className="aspect-square rounded flex items-center justify-center num text-[9px]"
                style={{ background: `${c}22`, border: `1px solid ${c}33`, color: c }}>
                {i + 1}
              </div>
            );
          })}
        </div>
        <div className="mt-5 pt-4 flex items-center gap-4 num text-[10px]" style={{ borderTop: `1px solid ${t.border}` }}>
          <Legend2 t={t} c={t.good} l="Present" />
          <Legend2 t={t} c={t.warn} l="Late" />
          <Legend2 t={t} c={t.info} l="Leave" />
          <Legend2 t={t} c={t.bad}  l="Absent" />
        </div>
      </Panel>

      <Panel t={t} title="Discipline Timeline" subtitle="12-month attendance pattern">
        <div className="h-[180px] mt-4">
          <ResponsiveContainer>
            <BarChart data={MONTHS.map((m, i) => ({ m, attendance: 88 + (i*0.6) + (Math.sin(i)*4) }))} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
              <CartesianGrid stroke={t.border} strokeDasharray="2 4" vertical={false} />
              <XAxis dataKey="m" stroke={t.muted} fontSize={10} tickLine={false} axisLine={false} fontFamily="IBM Plex Mono" />
              <YAxis stroke={t.muted} fontSize={10} tickLine={false} axisLine={false} fontFamily="IBM Plex Mono" domain={[70, 100]} />
              <Tooltip contentStyle={{ background: t.elev, border: `1px solid ${t.border}`, borderRadius: 4, fontSize: 11, fontFamily: 'IBM Plex Mono' }} />
              <Bar dataKey="attendance" fill={t.accent} radius={[2,2,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </div>
  );
}

/* ============================================================
   ATOMIC COMPONENTS
   ============================================================ */
function Panel({ t, title, subtitle, children, className = '', right, badge }) {
  return (
    <section className={`p-5 rounded-md ${className}`} style={{ background: t.surface, border: `1px solid ${t.border}` }}>
      <header className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-[13px]" style={{ color: t.textStrong }}>{title}</h2>
            {badge && <span className="num text-[9px] uppercase-track px-1.5 py-0.5 rounded" style={{ background: t.accentSoft, color: t.accent }}>{badge}</span>}
          </div>
          {subtitle && <div className="num text-[10px] uppercase-track mt-1" style={{ color: t.muted }}>{subtitle}</div>}
        </div>
        {right && <div>{right}</div>}
      </header>
      {children}
    </section>
  );
}

function Avatar({ t, emp, size = 36 }) {
  return (
    <div className="rounded-md flex items-center justify-center shrink-0" style={{
      width: size, height: size, background: emp.accent, color: t.bg,
      fontSize: size * 0.36, fontFamily: 'Instrument Serif, serif',
      border: `1px solid ${t.borderStrong}`,
    }}>{emp.avatar}</div>
  );
}

function ScoreBadge({ t, value }) {
  const c = value >= 90 ? t.good : value >= 75 ? t.accent : value >= 60 ? t.warn : t.bad;
  return (
    <div className="flex items-center gap-2">
      <div className="num text-[14px]" style={{ color: c }}>{value}</div>
      <div className="w-12 h-1 rounded-full" style={{ background: t.border }}>
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: c }} />
      </div>
    </div>
  );
}

function ScoreBlock({ t, label, value, color, invert }) {
  const v = invert ? value : value;
  const displayColor = invert ? (value > 40 ? t.bad : t.muted) : color;
  return (
    <div className="px-4 py-3 rounded-md" style={{ background: t.surface, border: `1px solid ${t.border}` }}>
      <div className="num text-[9px] uppercase-track mb-1" style={{ color: t.muted }}>{label}</div>
      <div className="flex items-baseline gap-2">
        <div className="serif text-[28px] leading-none" style={{ color: displayColor }}>{v}</div>
        <div className="num text-[10px]" style={{ color: t.muted }}>/100</div>
      </div>
      <div className="h-0.5 rounded-full mt-2" style={{ background: t.border }}>
        <div className="h-full rounded-full" style={{ width: `${v}%`, background: displayColor }} />
      </div>
    </div>
  );
}

function MiniMetric({ t, label, value, good, bad, invert }) {
  const c = invert ? (value > 40 ? bad : good) : (value > 70 ? good : bad);
  return (
    <div className="flex items-center gap-1.5">
      <span className="num text-[9px] uppercase-track" style={{ color: t.muted }}>{label}</span>
      <span className="num text-[11px]" style={{ color: c }}>{value}</span>
    </div>
  );
}

function Metric({ t, label, value }) {
  const c = value >= 90 ? t.good : value >= 75 ? t.accent : value >= 60 ? t.warn : t.bad;
  return (
    <div>
      <div className="num text-[9px] uppercase-track mb-1" style={{ color: t.muted }}>{label}</div>
      <div className="flex items-baseline gap-1">
        <div className="num text-[15px]" style={{ color: c }}>{value}</div>
        <div className="num text-[9px]" style={{ color: t.muted }}>/100</div>
      </div>
    </div>
  );
}

function BandPill({ t, band }) {
  const colors = { A: t.good, B: t.accent, C: t.warn, D: t.bad };
  return (
    <span className="num text-[9px] uppercase-track px-1.5 py-0.5 rounded" style={{ background: `${colors[band]}22`, color: colors[band] }}>
      {band}
    </span>
  );
}

function FilterSelect({ t, label, value, options, onChange }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none pl-3 pr-8 py-2 rounded-md text-[11px] num cursor-pointer outline-none"
        style={{ background: t.surface, color: t.text, border: `1px solid ${t.border}` }}
      >
        {options.map(o => <option key={o} value={o}>{label}: {o}</option>)}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none" style={{ color: t.muted }} />
    </div>
  );
}

function Row({ t, k, v }) {
  return (
    <div className="flex items-center justify-between py-1.5" style={{ borderBottom: `1px solid ${t.border}` }}>
      <dt className="num text-[10px] uppercase-track" style={{ color: t.muted }}>{k}</dt>
      <dd className="text-[12px]" style={{ color: t.text }}>{v}</dd>
    </div>
  );
}

function SignalBar({ t, label, value, invert }) {
  const c = invert ? (value > 50 ? t.bad : value > 30 ? t.warn : t.good) : (value >= 85 ? t.good : value >= 70 ? t.accent : value >= 50 ? t.warn : t.bad);
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-[11px]" style={{ color: t.text }}>{label}</span>
        <span className="num text-[11px]" style={{ color: c }}>{value}</span>
      </div>
      <div className="h-1 rounded-full" style={{ background: t.border }}>
        <div className="h-full rounded-full" style={{ width: `${value}%`, background: c, transition: 'width 0.6s' }} />
      </div>
    </div>
  );
}

function Stat({ t, label, value, suffix, color, small }) {
  return (
    <div className="p-4" style={{ background: t.surface }}>
      <div className="num text-[9px] uppercase-track mb-2" style={{ color: t.muted }}>{label}</div>
      <div className="flex items-baseline gap-1">
        <div className={`serif ${small ? 'text-[24px]' : 'text-[32px]'} leading-none`} style={{ color: color || t.textStrong }}>{value}</div>
        {suffix && <div className="num text-[10px]" style={{ color: t.muted }}>{suffix}</div>}
      </div>
    </div>
  );
}

function InfoLine({ t, icon: Icon, value }) {
  return (
    <div className="flex items-center gap-1.5" style={{ color: t.muted }}>
      <Icon className="w-3 h-3" />
      <span style={{ color: t.text }}>{value}</span>
    </div>
  );
}

function LegendDot({ t, items, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {items.map((it, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full" style={{ background: it.c }} />
          <span className="num text-[9px] uppercase-track" style={{ color: t.muted }}>{it.l}</span>
        </div>
      ))}
    </div>
  );
}

function Legend2({ t, c, l }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-2.5 h-2.5 rounded-sm" style={{ background: `${c}33`, border: `1px solid ${c}` }} />
      <span style={{ color: t.muted }}>{l}</span>
    </div>
  );
}

function ComingSoon({ t, title, subtitle }) {
  return (
    <div className="anim-up flex flex-col items-center justify-center text-center py-32">
      <div className="w-16 h-16 rounded-md flex items-center justify-center mb-6 grain" style={{ background: t.elev, border: `1px solid ${t.border}` }}>
        <Sparkles className="w-6 h-6" style={{ color: t.accent }} />
      </div>
      <div className="num text-[10px] uppercase-track mb-2" style={{ color: t.accent }}>◆ Module in deployment</div>
      <h1 className="serif text-[48px] leading-[1.05] mb-3" style={{ color: t.textStrong }}>{title}</h1>
      <p className="text-[13px] max-w-md" style={{ color: t.muted }}>{subtitle}</p>
    </div>
  );
}

function tagColor(tag, t) {
  const map = {
    STRATEGIC: t.accent, CONFIDENTIAL: t.bad, PROMOTION: t.good, WATCH: t.warn,
    BURNOUT: t.bad, STAR: t.good, STRENGTH: t.good, OBSERVATION: t.info,
    ESCALATION: t.bad, WARNING: t.bad, CONCERN: t.warn, RETENTION: t.warn,
  };
  return map[tag] || t.muted;
}

function commsColor(type, t) {
  const map = {
    Meeting: t.info, Feedback: t.accent, Appreciation: t.good,
    Warning: t.bad, Training: t.info, Email: t.muted,
  };
  return map[type] || t.muted;
}
