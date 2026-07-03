import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, BookOpen, Coins, AlertCircle, Calendar, 
  Bell, User, LogOut, Check, Plus, RefreshCw, Zap, 
  FileText, ShieldCheck, Compass, ArrowRight, UserCheck
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';

export default function Dashboard() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tabLoading, setTabLoading] = useState(false);

  // Profile State
  const [profile, setProfile] = useState({
    name: 'Kaito Sato',
    id: 'SCHOLAR-2026-88A',
    email: 'kaito.sato@kyotouniv.edu',
    phone: '+81 (090) 5555-0199',
    emergency: 'Emi Sato (Mother) - +81 (090) 5555-0122',
    cohort: 'Kyoto Shinjuku Node',
  });
  const [profileSaved, setProfileSaved] = useState(false);

  // Key Sync State
  const [keySyncing, setKeySyncing] = useState(false);
  const [keySynced, setKeySynced] = useState(true);

  // Complaints State
  const [complaints, setComplaints] = useState([
    { id: 'C-902', title: 'Shoji sliding screen squeaks', category: 'Maintenance', date: '2026-06-28', status: 'RESOLVED', details: 'The sliding shoji divider screen in the bedroom makes a loud squeaking sound. Needs frame alignment.', imageName: 'shoji_frame.png' },
    { id: 'C-905', title: 'Mesh Router latency spike in study lounge', category: 'Network', date: '2026-07-01', status: 'IN_PROGRESS', details: 'Ping spikes to 300ms every few minutes.', imageName: 'wifi_diagnostic.png' },
    { id: 'C-906', title: 'Tea room Dojo sanitization review', category: 'Cleanliness', date: '2026-07-02', status: 'PENDING', details: 'Workout mats require additional wipes in the locker cabinet.', imageName: '' },
  ]);
  const [newComplaintTitle, setNewComplaintTitle] = useState('');
  const [newComplaintCategory, setNewComplaintCategory] = useState('Maintenance');
  const [newComplaintDetails, setNewComplaintDetails] = useState('');
  const [complaintSubmitted, setComplaintSubmitted] = useState(false);
  
  // Image Upload Mock State
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedImageName, setUploadedImageName] = useState('');
  const [expandedComplaintId, setExpandedComplaintId] = useState(null);

  // Leave Requests State
  const [leaves, setLeaves] = useState([
    { id: 'L-112', parentContact: '+81 (090) 5555-0122', fromDate: '2026-07-10', toDate: '2026-07-16', reason: 'Field research on Kyoto old warehouses.', status: 'APPROVED' }
  ]);
  const [newLeaveParent, setNewLeaveParent] = useState('');
  const [newLeaveStart, setNewLeaveStart] = useState('');
  const [newLeaveEnd, setNewLeaveEnd] = useState('');
  const [newLeaveReason, setNewLeaveReason] = useState('');
  const [leaveSubmitted, setLeaveSubmitted] = useState(false);

  // Fees / Invoices State
  const [invoices, setInvoices] = useState([
    { id: 'INV-401', desc: 'Suite Rental - Matsu Node 304', amount: 450, date: '2026-06-01', status: 'PAID' },
    { id: 'INV-402', desc: 'Study Cafe Pantry Tokens', amount: 35, date: '2026-06-15', status: 'PAID' },
    { id: 'INV-403', desc: 'Suite Rental - Matsu Node 304', amount: 450, date: '2026-07-01', status: 'PENDING' },
  ]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setTabLoading(true);
    setTimeout(() => {
      setTabLoading(false);
    }, 550);
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setProfileSaved(true);
    showToast('Scholar registry profile updated.', 'success');
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    if (newComplaintTitle) {
      const newTicket = {
        id: `C-${Math.floor(907 + Math.random() * 90)}`,
        title: newComplaintTitle,
        category: newComplaintCategory,
        date: new Date().toISOString().split('T')[0],
        status: 'PENDING',
        details: newComplaintDetails,
        imageName: uploadedImageName || ''
      };
      setComplaints([newTicket, ...complaints]);
      setComplaintSubmitted(true);
      showToast('Maintenance ticket successfully dispatched!', 'success');
      setNewComplaintTitle('');
      setNewComplaintDetails('');
      setUploadedImageName('');
      setTimeout(() => setComplaintSubmitted(false), 3000);
    }
  };

  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    if (newLeaveParent && newLeaveStart && newLeaveEnd) {
      const newRequest = {
        id: `L-${Math.floor(113 + Math.random() * 50)}`,
        parentContact: newLeaveParent,
        fromDate: newLeaveStart,
        toDate: newLeaveEnd,
        reason: newLeaveReason,
        status: 'PENDING'
      };
      setLeaves([newRequest, ...leaves]);
      setLeaveSubmitted(true);
      showToast('Leave request submitted for review.', 'info');
      setNewLeaveParent('');
      setNewLeaveStart('');
      setNewLeaveEnd('');
      setNewLeaveReason('');
      setTimeout(() => setLeaveSubmitted(false), 3000);
    }
  };

  const syncNFCKey = () => {
    setKeySyncing(true);
    setKeySynced(false);
    setTimeout(() => {
      setKeySyncing(false);
      setKeySynced(true);
      showToast('NFC Key successfully synced!', 'success');
    }, 2000);
  };

  const handleImageUploadMock = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadingImage(true);
      setUploadProgress(0);
      setUploadedImageName(file.name);
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setUploadingImage(false);
            return 100;
          }
          return prev + 25;
        });
      }, 200);
    }
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const sidebarLinks = [
    { id: 'dashboard', name: 'Dashboard', Icon: Building2 },
    { id: 'room', name: 'My Room', Icon: Compass },
    { id: 'fees', name: 'Fees Registry', Icon: Coins },
    { id: 'complaints', name: 'Complaints', Icon: AlertCircle },
    { id: 'leave', name: 'Leave Request', Icon: Calendar },
    { id: 'notices', name: 'Notices Node', Icon: Bell },
    { id: 'profile', name: 'Profile Log', Icon: User },
  ];

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Background patterns */}
      <div className="absolute inset-0 scrapbook-grid opacity-20 pointer-events-none" />

      {/* Main Container Grid */}
      <div className="max-w-6xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* LEFT COLUMN: Sidebar Directory (Tab look) */}
        <div className="lg:col-span-3 bg-theme-paper dark:bg-[#1c2027] border border-theme-ink dark:border-[#ede3cd] rounded-lg p-4 shadow-[4px_4px_0px_var(--color-theme-ink)] dark:shadow-[4px_4px_0px_rgba(237,227,205,0.15)] relative overflow-hidden">
          <div className="absolute inset-0 halftone-bg pointer-events-none opacity-5 dark:opacity-10" />
          
          <div className="pb-4 mb-6 border-b border-theme-ink/30 relative">
            <h3 className="font-serif text-sm font-black text-theme-ink dark:text-[#ede3cd] uppercase tracking-widest">
              Directory Tab
            </h3>
            <span className="text-[9px] text-theme-ink-light dark:text-[#ede3cd]/70 font-mono">ID: {profile.id}</span>
          </div>

          <ul className="space-y-2 relative font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80">
            {sidebarLinks.map((link) => {
              const Icon = link.Icon;
              const isSelected = activeTab === link.id;
              return (
                <li key={link.id}>
                  <button
                    onClick={() => handleTabChange(link.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-theme-terracotta text-theme-paper border-theme-ink font-black shadow-[2px_2px_0px_var(--color-theme-ink)]'
                        : 'border-transparent hover:bg-theme-ink/5 dark:hover:bg-white/5 hover:text-theme-ink dark:hover:text-[#ede3cd]'
                    }`}
                  >
                    <span className="flex items-center">
                      <Icon className="w-4 h-4 mr-2" />
                      {link.name}
                    </span>
                    {isSelected && <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </li>
              );
            })}

            {/* Logout button */}
            <li className="pt-4 border-t border-theme-ink/20 mt-4">
              <button
                onClick={handleLogout}
                className="w-full flex items-center px-3 py-2.5 rounded border border-transparent text-theme-ink-light dark:text-[#ede3cd]/70 hover:text-theme-terracotta hover:bg-theme-terracotta/5 font-serif font-bold cursor-pointer"
              >
                <LogOut className="w-4 h-4 mr-2 text-theme-terracotta" />
                Disconnect
              </button>
            </li>
          </ul>
        </div>

        {/* RIGHT COLUMN: Content Sheet (Detailed Book Page) */}
        <div className="lg:col-span-9 paper-sheet rounded-lg p-6 sm:p-8 min-h-[500px]">
          <div className="absolute inset-0 halftone-bg pointer-events-none opacity-5 dark:opacity-10" />

          <AnimatePresence mode="wait">
            {tabLoading ? (
              <motion.div
                key="skeleton-loader-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left relative z-10"
              >
                <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                  <Skeleton className="h-8 w-1/3" />
                  <Skeleton className="h-5 w-16" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-full" />
                </div>

                <div className="border border-theme-ink p-6 rounded bg-theme-paper-light dark:bg-[#1b1e25] space-y-4 shadow-[2px_2px_0px_var(--color-theme-ink)]">
                  <Skeleton className="h-6 w-1/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                </div>
              </motion.div>
            ) : (
              <React.Fragment>
                {/* VIEW 1: OVERVIEW DASHBOARD */}
                {activeTab === 'dashboard' && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8 text-left relative z-10 animate-fade-in"
                  >
                    {/* Header */}
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] font-serif font-bold text-theme-terracotta uppercase tracking-widest">CHAPTER 03 — LEDGER</span>
                        <h2 className="text-2xl font-serif font-black text-theme-ink">Resident Overview</h2>
                      </div>
                      <span className="hanko-stamp-green text-[9px] py-0.5 px-2">
                        ACTIVE ROOM
                      </span>
                    </div>

                    {/* Dashboard Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-serif text-xs font-bold text-theme-ink-light">
                      {/* Room Number Card */}
                      <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-4 shadow-[2px_2px_0px_var(--color-theme-ink)] relative flex flex-col justify-between">
                        <span className="text-[10px] text-theme-terracotta uppercase tracking-wider block">ALLOCATED NODE</span>
                        <span className="text-base text-theme-ink dark:text-[#ede3cd] font-black block mt-2">Matsu Node 304</span>
                        <span className="text-[9px] block mt-1">Single Suite • Shinjuku Node</span>
                      </div>

                      {/* Pending Fees Card */}
                      <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-4 shadow-[2px_2px_0px_var(--color-theme-ink)] relative flex flex-col justify-between">
                        <span className="text-[10px] text-theme-terracotta uppercase tracking-wider block">PENDING FEES</span>
                        <span className="text-base text-theme-ink dark:text-[#ede3cd] font-black block mt-2">$450.00 Due</span>
                        <span className="text-[9px] block mt-1 text-theme-terracotta font-black">Due Date: Jul 15, 2026</span>
                      </div>

                      {/* Active Complaints */}
                      <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-4 shadow-[2px_2px_0px_var(--color-theme-ink)] relative flex flex-col justify-between">
                        <span className="text-[10px] text-theme-terracotta uppercase tracking-wider block">ACTIVE TICKET</span>
                        <span className="text-base text-theme-ink dark:text-[#ede3cd] font-black block mt-2">{complaints.filter(c => c.status !== 'RESOLVED').length} Active Cases</span>
                        <span className="text-[9px] block mt-1">Category: Network & maintenance</span>
                      </div>

                      {/* Leave Request status */}
                      <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-4 shadow-[2px_2px_0px_var(--color-theme-ink)] relative flex flex-col justify-between col-span-1 sm:col-span-2 lg:col-span-1">
                        <span className="text-[10px] text-theme-terracotta uppercase tracking-wider block">LEAVE REGISTRY</span>
                        <span className="text-base text-theme-ink dark:text-[#ede3cd] font-black block mt-2">AUTHORIZED</span>
                        <span className="text-[9px] block mt-1">Jul 10 - Jul 16 (6 days remaining)</span>
                      </div>

                      {/* Latest notices */}
                      <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-4 shadow-[2px_2px_0px_var(--color-theme-ink)] relative col-span-1 sm:col-span-2 flex flex-col justify-between">
                        <span className="text-[10px] text-theme-terracotta uppercase tracking-wider block">LATEST BULLETIN</span>
                        <div className="mt-2 space-y-1 font-sans text-xs font-medium text-theme-ink-light dark:text-[#ede3cd]/80">
                          <p className="line-clamp-1">● Router upgrade on Jul 15 [10 Gbps Backbone]</p>
                          <p className="line-clamp-1">● Dojo workout mat guidelines updated</p>
                        </div>
                      </div>
                    </div>

                    {/* Statistics & Custom SVG Charts Placeholders */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-theme-ink/20">
                      
                      {/* SVG Bar Chart: Monthly Utility consumption */}
                      <div className="space-y-4">
                        <h4 className="font-serif text-sm font-black text-theme-ink dark:text-[#ede3cd] flex items-center">
                          <Zap className="w-4 h-4 mr-2 text-theme-terracotta" />
                          Monthly Power / Water Units
                        </h4>
                        
                        <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink p-4 rounded shadow-[2px_2px_0px_var(--color-theme-ink)]">
                          {/* SVG Bar Chart */}
                          <svg viewBox="0 0 320 150" className="w-full h-36 font-serif text-[10px] fill-theme-ink dark:fill-[#ede3cd] stroke-theme-ink dark:stroke-[#ede3cd] font-bold">
                            {/* Y Axis line */}
                            <line x1="40" y1="20" x2="40" y2="120" strokeWidth="1.5" />
                            {/* X Axis line */}
                            <line x1="40" y1="120" x2="280" y2="120" strokeWidth="1.5" />
                            
                            {/* Y Labels */}
                            <text x="15" y="25" stroke="none">100u</text>
                            <text x="20" y="72" stroke="none">50u</text>
                            <text x="25" y="120" stroke="none">0</text>

                            {/* Bar 1 (April) */}
                            <rect x="70" y="45" width="25" height="75" className="fill-theme-terracotta stroke-theme-ink dark:stroke-[#ede3cd]" strokeWidth="1" />
                            <text x="72" y="135" stroke="none">April</text>
                            
                            {/* Bar 2 (May) */}
                            <rect x="135" y="30" width="25" height="90" className="fill-theme-sage stroke-theme-ink dark:stroke-[#ede3cd]" strokeWidth="1" />
                            <text x="139" y="135" stroke="none">May</text>

                            {/* Bar 3 (June) */}
                            <rect x="200" y="55" width="25" height="65" className="fill-theme-mustard stroke-theme-ink dark:stroke-[#ede3cd]" strokeWidth="1" />
                            <text x="203" y="135" stroke="none">June</text>
                          </svg>
                        </div>
                      </div>

                      {/* SVG Circle Progress: Lease cycle details */}
                      <div className="space-y-4">
                        <h4 className="font-serif text-sm font-black text-theme-ink dark:text-[#ede3cd] flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-theme-terracotta" />
                          Lease Term Registry
                        </h4>

                        <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink p-4 rounded shadow-[2px_2px_0px_var(--color-theme-ink)] flex items-center justify-around">
                          {/* SVG circular progress */}
                          <svg viewBox="0 0 100 100" className="w-24 h-24">
                            {/* Background track circle */}
                            <circle cx="50" cy="50" r="40" fill="none" className="stroke-theme-ink/10 dark:stroke-white/5" strokeWidth="8" />
                            {/* Progress circle */}
                            <circle cx="50" cy="50" r="40" fill="none" className="stroke-theme-terracotta" strokeWidth="8"
                                    strokeDasharray="251.2" strokeDashoffset="80" strokeLinecap="round" transform="rotate(-90 50 50)" />
                            
                            {/* Inside text */}
                            <text x="50" y="53" textAnchor="middle" className="font-serif font-black text-xs fill-theme-ink dark:fill-[#ede3cd]">84 / 180</text>
                            <text x="50" y="65" textAnchor="middle" className="font-sans font-bold text-[6px] fill-theme-ink-light dark:fill-[#ede3cd]/70 uppercase">Days Left</text>
                          </svg>
                          
                          <div className="text-left font-serif text-[11px] font-bold text-theme-ink-light dark:text-[#ede3cd]/70 space-y-1.5">
                            <p>Total Cycle: <span className="text-theme-ink dark:text-[#ede3cd]">180 Days (6mo)</span></p>
                            <p>Accumulated: <span className="text-theme-ink dark:text-[#ede3cd]">96 Days</span></p>
                            <p className="text-theme-terracotta font-black">Status: 3 Weeks Remaining</p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* VIEW 2: MY ROOM */}
                {activeTab === 'room' && (
                  <motion.div
                    key="room"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 text-left relative z-10 font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80 animate-fade-in"
                  >
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">CHAPTER 03 — SUITE LOG</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Suite & Roommates Details</h2>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                      {/* Room Details Cards */}
                      <div className="md:col-span-7 space-y-6">
                        <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                          <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Suite Mat Registry</h3>
                          
                          <div className="grid grid-cols-2 gap-4 text-theme-ink dark:text-[#ede3cd]">
                            <div>
                              <span className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase block">SUITE NO.</span>
                              <span className="text-sm font-black block mt-0.5">304 - Matsu Node</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase block">FLOOR TIER</span>
                              <span className="text-sm font-black block mt-0.5">3rd Floor (North Wing)</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase block">DESK UNITS</span>
                              <span className="text-sm font-black block mt-0.5">Single Desk Console</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase block">CONNECTED MAIN</span>
                              <span className="text-sm font-black block mt-0.5">Router Node 14</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                          <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">NFC Access Key</h3>
                          <p className="text-xs font-sans font-medium text-theme-ink-light dark:text-[#ede3cd]/70">
                            Verify and synchronize your smart keycard data locally. Syncing validates local shoji doors access.
                          </p>
                          
                          <div className="flex items-center space-x-4">
                            <button
                              onClick={syncNFCKey}
                              disabled={keySyncing}
                              className="px-4 py-2 border border-theme-ink rounded font-serif font-black uppercase text-[10px] tracking-wider bg-theme-terracotta text-theme-paper shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] cursor-pointer"
                            >
                              {keySyncing ? 'Syncing Key...' : 'Sync Smart Key'}
                            </button>
                            {keySynced && !keySyncing && (
                              <span className="flex items-center text-theme-sage text-[10px]">
                                <Check className="w-4.5 h-4.5 mr-1" />
                                NFC Sync Token Verified
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Roommates side card */}
                      <div className="md:col-span-5 space-y-6">
                        <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                          <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Roommates</h3>
                          
                          <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 rounded-full border border-theme-ink flex items-center justify-center bg-theme-terracotta/5 font-serif font-black text-theme-terracotta -rotate-6">
                                KS
                              </div>
                              <div>
                                <span className="text-theme-ink dark:text-[#ede3cd] font-black block">Kaito Sato (You)</span>
                                <span className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 block">Seat Node A</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 rounded-full border border-theme-ink flex items-center justify-center bg-theme-sage/5 font-serif font-black text-theme-sage -rotate-6">
                                ST
                              </div>
                              <div>
                                <span className="text-theme-ink dark:text-[#ede3cd] font-black block">Sora Takahashi</span>
                                <span className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 block">Seat Node B</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 3: FEES REGISTRY */}
                {activeTab === 'fees' && (
                  <motion.div
                    key="fees"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 text-left relative z-10 font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80 animate-fade-in"
                  >
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">CHAPTER 03 — BILLING REGISTER</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Bills & Transaction Ledger</h2>
                      </div>
                    </div>

                    <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                      <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Active Invoices</h3>
                      
                      <div className="overflow-x-auto">
                        <table className="w-full text-left font-serif text-xs">
                          <thead>
                            <tr className="border-b border-theme-ink text-theme-terracotta text-[10px] uppercase tracking-wider">
                              <th className="pb-3">Invoice ID</th>
                              <th className="pb-3">Log Details</th>
                              <th className="pb-3">Amount</th>
                              <th className="pb-3">Billing Date</th>
                              <th className="pb-3">Status</th>
                              <th className="pb-3 text-right">Receipt</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-theme-ink/10 text-theme-ink dark:text-[#ede3cd]">
                            {invoices.map((inv) => (
                              <tr key={inv.id} className="hover:bg-theme-ink/5">
                                <td className="py-3.5 font-mono">{inv.id}</td>
                                <td className="py-3.5">{inv.desc}</td>
                                <td className="py-3.5">${inv.amount}.00</td>
                                <td className="py-3.5 font-mono">{inv.date}</td>
                                <td className="py-3.5">
                                  {inv.status === 'PAID' ? (
                                    <span className="hanko-stamp-green text-[8px] py-0.5 px-1.5 leading-none">PAID</span>
                                  ) : (
                                    <span className="hanko-stamp text-[8px] py-0.5 px-1.5 leading-none">PENDING</span>
                                  )}
                                </td>
                                <td className="py-3.5 text-right font-serif font-black">
                                  <a href="#" className="text-theme-terracotta hover:underline flex items-center justify-end">
                                    <FileText className="w-3.5 h-3.5 mr-1" />
                                    Details
                                  </a>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 4: COMPLAINTS */}
                {activeTab === 'complaints' && (
                  <motion.div
                    key="complaints"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 text-left relative z-10 font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80 animate-fade-in"
                  >
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">CHAPTER 03 — DISPATCHER REGISTER</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Friction & Maintenance Log</h2>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Left Column: Register Form */}
                      <div className="lg:col-span-5 bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                        <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Open New Ticket</h3>
                        
                        {!complaintSubmitted ? (
                          <form onSubmit={handleComplaintSubmit} className="space-y-4">
                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Inquiry Title</label>
                              <input
                                type="text"
                                required
                                value={newComplaintTitle}
                                onChange={(e) => setNewComplaintTitle(e.target.value)}
                                placeholder="Enter ticket title..."
                                className="w-full px-3 py-2 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-xs text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono placeholder-theme-ink-light/40"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Category</label>
                              <select
                                value={newComplaintCategory}
                                onChange={(e) => setNewComplaintCategory(e.target.value)}
                                className="w-full px-3 py-2 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-xs text-theme-ink-light dark:text-[#ede3cd]/80 focus:outline-none focus:border-theme-terracotta font-serif font-bold"
                              >
                                <option value="Maintenance">Tatami Maintenance</option>
                                <option value="Network">WiFi Desk Router</option>
                                <option value="IoT Lock">Smart Access Key</option>
                                <option value="Cleanliness">Quiet Space Cleanliness</option>
                              </select>
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Detailed Description</label>
                              <textarea
                                rows="2"
                                required
                                value={newComplaintDetails}
                                onChange={(e) => setNewComplaintDetails(e.target.value)}
                                placeholder="Write ticket details..."
                                className="w-full px-3 py-2 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-xs text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-sans font-medium resize-none placeholder-theme-ink-light/40"
                              />
                            </div>

                            {/* Image Upload Drag-and-Drop Mockup */}
                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Upload Image Proof</label>
                              <div className="border border-dashed border-theme-ink/50 dark:border-[#ede3cd]/30 bg-theme-paper dark:bg-[#1b1e25] p-3 rounded text-center relative hover:bg-theme-ink/5 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                                <input 
                                  type="file" 
                                  accept="image/*"
                                  onChange={handleImageUploadMock}
                                  className="absolute inset-0 opacity-0 cursor-pointer" 
                                />
                                {uploadingImage ? (
                                  <div className="space-y-2 py-1 font-mono text-[10px]">
                                    <p className="animate-pulse text-theme-terracotta">UPLOADING MEDIA HANDSHAKE...</p>
                                    <div className="w-full bg-theme-ink/10 h-1.5 rounded overflow-hidden">
                                      <div className="bg-theme-terracotta h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                                    </div>
                                  </div>
                                ) : uploadedImageName ? (
                                  <div className="text-[10px] flex items-center justify-center text-theme-sage">
                                    <Check className="w-3.5 h-3.5 mr-1" />
                                    <span className="truncate max-w-[150px]">{uploadedImageName}</span>
                                  </div>
                                ) : (
                                  <div className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 font-sans font-semibold">
                                    <span className="text-theme-terracotta underline">Select image</span> or drop file
                                  </div>
                                )}
                              </div>
                            </div>

                            <button
                              type="submit"
                              className="w-full py-2.5 bg-theme-terracotta text-theme-paper font-serif font-black uppercase tracking-wider text-[10px] rounded border border-theme-ink shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] cursor-pointer"
                            >
                              Dispatch Ticket
                            </button>
                          </form>
                        ) : (
                          <div className="py-6 text-center space-y-2">
                            <Check className="w-8 h-8 text-theme-sage mx-auto animate-bounce" />
                            <h4 className="font-serif font-black text-theme-ink dark:text-[#ede3cd]">TICKET DISPATCHED</h4>
                            <p className="text-[10px] font-sans font-medium">Your request has been added to our active logs queue.</p>
                          </div>
                        )}
                      </div>

                      {/* Right Column: Active Tickets */}
                      <div className="lg:col-span-7 bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                        <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Active Logs (Click to track timeline)</h3>
                        
                        <div className="space-y-4 font-serif text-xs">
                          {complaints.map((c) => {
                            const isExpanded = expandedComplaintId === c.id;
                            return (
                              <div 
                                key={c.id} 
                                onClick={() => setExpandedComplaintId(isExpanded ? null : c.id)}
                                className="border border-theme-ink/50 p-4 rounded bg-theme-paper dark:bg-[#1b1e25] relative cursor-pointer hover:border-theme-terracotta transition-all shadow-[2px_2px_0px_var(--color-theme-ink)]"
                              >
                                <div className="absolute inset-0 halftone-bg pointer-events-none opacity-5 dark:opacity-10" />
                                <div className="flex justify-between items-start relative z-10">
                                  <div>
                                    <span className="text-[9px] text-theme-terracotta uppercase block font-mono">{c.id} • {c.date}</span>
                                    <h4 className="text-sm font-black text-theme-ink dark:text-[#ede3cd] mt-1">{c.title}</h4>
                                    <span className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 mt-1 block font-sans font-medium">Category: {c.category}</span>
                                  </div>
                                  <span className={c.status === 'RESOLVED' ? 'hanko-stamp-green text-[8px] py-0.5 px-1.5 leading-none' : c.status === 'IN_PROGRESS' ? 'hanko-stamp text-[8px] py-0.5 px-1.5 leading-none border-theme-mustard text-theme-mustard bg-theme-mustard/5' : 'hanko-stamp text-[8px] py-0.5 px-1.5 leading-none'}>
                                    {c.status}
                                  </span>
                                </div>

                                {/* Tracking Timeline (Collapsible) */}
                                {isExpanded && (
                                  <div className="mt-4 pt-4 border-t border-theme-ink/20 space-y-4 relative z-10" onClick={(e) => e.stopPropagation()}>
                                    <p className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 leading-relaxed font-sans font-medium">
                                      <strong>Description:</strong> {c.details || 'No additional details provided.'}
                                    </p>
                                    
                                    {c.imageName && (
                                      <div className="inline-flex items-center space-x-2 p-1.5 bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded text-[9px] font-mono text-theme-ink-light">
                                        <FileText className="w-3.5 h-3.5 text-theme-terracotta" />
                                        <span>{c.imageName} (Attached)</span>
                                      </div>
                                    )}

                                    <div className="space-y-4 pt-2">
                                      <span className="text-[9px] text-theme-terracotta uppercase tracking-wider block">TIMELINE TRACKING</span>
                                      
                                      <div className="relative pl-6 border-l-2 border-theme-ink/30 space-y-6">
                                        {/* Step 1: Pending */}
                                        <div className="relative">
                                          <div className={`absolute -left-[29px] top-0 w-3 h-3 rounded-full border border-theme-ink ${
                                            c.status === 'PENDING' ? 'bg-theme-terracotta animate-pulse' : 'bg-theme-sage'
                                          }`} />
                                          <div className="text-left leading-normal">
                                            <span className="text-[10px] font-black text-theme-ink dark:text-[#ede3cd] block">Step 01: Ticket Dispatched (PENDING)</span>
                                            <p className="text-[9px] text-theme-ink-light dark:text-[#ede3cd]/70 font-sans font-medium">Logged in system databases on {c.date}.</p>
                                          </div>
                                        </div>

                                        {/* Step 2: In Progress */}
                                        <div className="relative">
                                          <div className={`absolute -left-[29px] top-0 w-3 h-3 rounded-full border border-theme-ink ${
                                            c.status === 'IN_PROGRESS' ? 'bg-theme-terracotta animate-pulse' : c.status === 'RESOLVED' ? 'bg-theme-sage' : 'bg-theme-paper-light'
                                          }`} />
                                          <div className="text-left leading-normal">
                                            <span className="text-[10px] font-black text-theme-ink dark:text-[#ede3cd] block">Step 02: Operator Assigned (IN PROGRESS)</span>
                                            <p className="text-[9px] text-theme-ink-light dark:text-[#ede3cd]/70 font-sans font-medium">
                                              {c.status !== 'PENDING' ? 'Operations director has checked diagnostics and dispatched technicians.' : 'Awaiting ticket scheduling.'}
                                            </p>
                                          </div>
                                        </div>

                                        {/* Step 3: Resolved */}
                                        <div className="relative">
                                          <div className={`absolute -left-[29px] top-0 w-3 h-3 rounded-full border border-theme-ink ${
                                            c.status === 'RESOLVED' ? 'bg-theme-sage' : 'bg-theme-paper-light'
                                          }`} />
                                          <div className="text-left leading-normal">
                                            <span className="text-[10px] font-black text-theme-ink dark:text-[#ede3cd] block">Step 03: Resolution Confirmed (RESOLVED)</span>
                                            <p className="text-[9px] text-theme-ink-light dark:text-[#ede3cd]/70 font-sans font-medium font-bold">
                                              {c.status === 'RESOLVED' ? 'Maintenance audit complete. Resolution confirmed.' : 'Awaiting final closure.'}
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 5: LEAVE REQUEST */}
                {activeTab === 'leave' && (
                  <motion.div
                    key="leave"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 text-left relative z-10 font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80 animate-fade-in"
                  >
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">CHAPTER 03 — LEAVE REGISTRY</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Leave Log & Submissions</h2>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Request Form */}
                      <div className="lg:col-span-4 bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                        <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Request Leave Permit</h3>
                        
                        {!leaveSubmitted ? (
                          <form onSubmit={handleLeaveSubmit} className="space-y-4 font-serif text-xs font-bold">
                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Parent Contact</label>
                              <input
                                type="text"
                                required
                                value={newLeaveParent}
                                onChange={(e) => setNewLeaveParent(e.target.value)}
                                placeholder="Enter parent phone/email..."
                                className="w-full px-3 py-2 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-xs text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono placeholder-theme-ink-light/40"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">From Date</label>
                              <input
                                type="date"
                                required
                                value={newLeaveStart}
                                onChange={(e) => setNewLeaveStart(e.target.value)}
                                className="w-full px-3 py-2 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-xs text-theme-ink-light dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">To Date</label>
                              <input
                                type="date"
                                required
                                value={newLeaveEnd}
                                onChange={(e) => setNewLeaveEnd(e.target.value)}
                                className="w-full px-3 py-2 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-xs text-theme-ink-light dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Reason details</label>
                              <textarea
                                rows="2"
                                required
                                value={newLeaveReason}
                                onChange={(e) => setNewLeaveReason(e.target.value)}
                                placeholder="State reason for leave..."
                                className="w-full px-3 py-2 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-xs text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-sans font-medium resize-none placeholder-theme-ink-light/40"
                              />
                            </div>

                            <button
                              type="submit"
                              className="w-full py-2.5 bg-theme-terracotta text-theme-paper font-serif font-black uppercase tracking-wider text-[10px] rounded border border-theme-ink shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] cursor-pointer"
                            >
                              Request Leave
                            </button>
                          </form>
                        ) : (
                          <div className="py-6 text-center space-y-2">
                            <Check className="w-8 h-8 text-theme-sage mx-auto animate-bounce" />
                            <h4 className="font-serif font-black text-theme-ink dark:text-[#ede3cd]">REQUEST DISPATCHED</h4>
                            <p className="text-[10px] font-sans font-medium font-bold">Your leave permit is pending system administrator review.</p>
                          </div>
                        )}
                      </div>

                      {/* Leave Log Table */}
                      <div className="lg:col-span-8 bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                        <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Registry Logs</h3>
                        
                        <div className="overflow-x-auto">
                          <table className="w-full text-left font-serif text-xs">
                            <thead>
                              <tr className="border-b border-theme-ink text-theme-terracotta text-[9px] uppercase tracking-wider">
                                <th className="pb-3">Log ID</th>
                                <th className="pb-3">From Date</th>
                                <th className="pb-3">To Date</th>
                                <th className="pb-3">Parent Contact</th>
                                <th className="pb-3">Reason</th>
                                <th className="pb-3 text-right">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-theme-ink/10 text-theme-ink dark:text-[#ede3cd] font-sans font-medium text-[11px]">
                              {leaves.map((l) => (
                                <tr key={l.id} className="hover:bg-theme-ink/5">
                                  <td className="py-3 font-mono text-[10px]">{l.id}</td>
                                  <td className="py-3 font-mono">{l.fromDate}</td>
                                  <td className="py-3 font-mono">{l.toDate}</td>
                                  <td className="py-3 font-mono text-[10px]">{l.parentContact}</td>
                                  <td className="py-3 max-w-[120px] truncate">{l.reason}</td>
                                  <td className="py-3 text-right font-serif">
                                    {l.status === 'APPROVED' ? (
                                      <span className="hanko-stamp-green text-[7px] py-0.5 px-1.5 leading-none">APPROVED</span>
                                    ) : l.status === 'PENDING' ? (
                                      <span className="hanko-stamp text-[7px] py-0.5 px-1.5 border-theme-mustard text-theme-mustard bg-theme-mustard/5 leading-none">PENDING</span>
                                    ) : (
                                      <span className="hanko-stamp text-[7px] py-0.5 px-1.5 leading-none">REJECTED</span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 6: NOTICES */}
                {activeTab === 'notices' && (
                  <motion.div
                    key="notices"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 text-left relative z-10 font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80 animate-fade-in"
                  >
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">CHAPTER 03 — ANNOUNCEMENTS BULLETIN</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">System Bulletins Bulletin</h2>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {[
                        {
                          title: 'Mesh Router upgrade at Matsu wing',
                          date: '2026-07-01',
                          desc: 'NOC engineers will conduct system router refactoring on July 15. Expect transient connection outages between 02:00 and 04:00 JST.',
                          category: 'MAINTENANCE',
                          stamp: 'SYSTEM'
                        },
                        {
                          title: 'Zen Workout Dojo guidelines',
                          date: '2026-06-25',
                          desc: 'Residents are politely requested to wipe down tatami exercise mats and weights after finishing sessions. Dojo quiet guidelines active after 22:00.',
                          category: 'DOJO CORE',
                          stamp: 'REGULATION'
                        },
                        {
                          title: 'Tea lounge hours extension',
                          date: '2026-06-20',
                          desc: 'Following resident consensus, the central tea lounge hours are extended to midnight on weekdays. Matcha and coffee terminals will remain active.',
                          category: 'SERVICES',
                          stamp: 'UPDATE'
                        },
                      ].map((notice, idx) => (
                        <div key={idx} className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink p-6 rounded shadow-[3px_3px_0px_var(--color-theme-ink)] relative overflow-hidden">
                          <div className="absolute inset-0 halftone-bg pointer-events-none opacity-5 dark:opacity-10" />
                          
                          <div className="flex justify-between items-start relative z-10 border-b border-theme-ink/20 pb-3 mb-3">
                            <div>
                              <span className="text-[9px] text-theme-terracotta font-mono uppercase block">{notice.date} • {notice.category}</span>
                              <h4 className="text-base font-black text-theme-ink dark:text-[#ede3cd] mt-0.5">{notice.title}</h4>
                            </div>
                            <span className="hanko-stamp-green text-[8px] py-0.5 px-1.5 leading-none font-black">
                              {notice.stamp}
                            </span>
                          </div>
                          
                          <p className="text-xs text-theme-ink-light dark:text-[#ede3cd]/70 leading-relaxed font-sans font-medium relative z-10">
                            {notice.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* VIEW 7: PROFILE */}
                {activeTab === 'profile' && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 text-left relative z-10 font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80 animate-fade-in"
                  >
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">CHAPTER 03 — SCHOLAR REGISTRY</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Profile Registry Ledger</h2>
                      </div>
                    </div>

                    <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-6">
                      <div className="flex items-center space-x-4 border-b border-theme-ink/20 pb-4">
                        <div className="w-16 h-16 rounded-full border-2 border-theme-terracotta flex items-center justify-center font-black text-xl text-theme-terracotta bg-theme-terracotta/5 -rotate-6">
                          KS
                        </div>
                        <div>
                          <h3 className="text-lg font-black text-theme-ink dark:text-[#ede3cd]">{profile.name}</h3>
                          <p className="text-[10px] font-sans font-bold uppercase tracking-wider text-theme-terracotta">ID: {profile.id}</p>
                        </div>
                      </div>

                      <form onSubmit={handleProfileSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Full Name</label>
                            <input
                              type="text"
                              required
                              value={profile.name}
                              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                              className="w-full px-4 py-2.5 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-sm text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase font-sans">Contact Email</label>
                            <input
                              type="email"
                              required
                              value={profile.email}
                              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                              className="w-full px-4 py-2.5 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-sm text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase font-sans">Phone Number</label>
                            <input
                              type="text"
                              required
                              value={profile.phone}
                              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                              className="w-full px-4 py-2.5 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-sm text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase font-sans">Cohort Node</label>
                            <input
                              type="text"
                              disabled
                              value={profile.cohort}
                              className="w-full px-4 py-2.5 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-sm text-theme-ink-light dark:text-[#ede3cd]/70 font-mono cursor-not-allowed"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase font-sans">Emergency Contact Log</label>
                          <input
                            type="text"
                            required
                            value={profile.emergency}
                            onChange={(e) => setProfile({ ...profile, emergency: e.target.value })}
                            className="w-full px-4 py-2.5 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-sm text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono"
                          />
                        </div>

                        <div className="flex items-center space-x-4 pt-2">
                          <button
                            type="submit"
                            className="px-6 py-2.5 bg-theme-terracotta text-theme-paper font-serif font-black uppercase tracking-wider text-xs rounded border border-theme-ink shadow-[3px_3px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_var(--color-theme-ink)] transition-all cursor-pointer"
                          >
                            Update Ledger
                          </button>
                          {profileSaved && (
                            <span className="text-theme-sage text-[10px] animate-pulse">
                              ✓ Registry ledger updated successfully.
                            </span>
                          )}
                        </div>
                      </form>
                    </div>
                  </motion.div>
                )}
              </React.Fragment>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
