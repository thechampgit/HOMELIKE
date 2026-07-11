import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Users, Compass, Calendar, AlertCircle, 
  Coins, Bell, Settings, LogOut, Check, X, Plus, 
  Search, RefreshCw, BarChart, UserCheck, ShieldAlert, ArrowRight, FileText
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import ConfirmModal from '../components/ConfirmModal';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);
  const [tabLoading, setTabLoading] = useState(false);

  // Stats States
  const [stats, setStats] = useState({
    totalStudents: 482,
    occupiedRooms: 238,
    availableRooms: 12,
    revenue: 124500,
    pendingComplaints: 3,
  });

  // Students Database State
  const [students, setStudents] = useState([
    { id: 'S-101', name: 'Kaito Sato', room: '304', email: 'kaito.sato@kyotouniv.edu', status: 'ACTIVE' },
    { id: 'S-102', name: 'Sora Takahashi', room: '304', email: 'sora.takahashi@kyotouniv.edu', status: 'ACTIVE' },
    { id: 'S-103', name: 'Ren Tanaka', room: '102', email: 'ren.tanaka@kyotouniv.edu', status: 'ACTIVE' },
    { id: 'S-104', name: 'Yuki Suzuki', room: '101', email: 'yuki.suzuki@kyotouniv.edu', status: 'ON LEAVE' },
  ]);

  // Rooms Inventory State
  const [roomInventory, setRoomInventory] = useState([
    { number: '304', type: 'Single', occupancy: '2/2', status: 'FULL' },
    { number: '102', type: 'Double', occupancy: '1/2', status: 'AVAILABLE' },
    { number: '101', type: 'Single', occupancy: '1/1', status: 'FULL' },
    { number: '205', type: 'Executive', occupancy: '0/2', status: 'VACANT' },
  ]);

  // Pending Bookings State
  const [bookings, setBookings] = useState([
    { id: 'B-901', name: 'Hiroshi Sato', roomType: 'Single Suite', date: '2026-07-12', term: '6 Months' },
    { id: 'B-902', name: 'Nanami Ito', roomType: 'Double Shared', date: '2026-07-15', term: '12 Months' },
  ]);

  // Active Complaints State
  const [complaints, setComplaints] = useState([
    { id: 'C-905', name: 'Kaito Sato', title: 'Mesh Router latency spike', date: '2026-07-01', status: 'PENDING' },
    { id: 'C-906', name: 'Sora Takahashi', title: 'Shoji door screen repair', date: '2026-07-02', status: 'PENDING' },
    { id: 'C-907', name: 'Ren Tanaka', title: 'Zen Dojo mat cleanup', date: '2026-07-02', status: 'PENDING' },
  ]);

  // Notices / Bulletins State
  const [notices, setNotices] = useState([
    { id: 'N-881', title: 'Mesh Router upgrade at Matsu wing', date: '2026-07-01', category: 'MAINTENANCE' },
    { id: 'N-882', title: 'Zen Workout Dojo guidelines', date: '2026-06-25', category: 'REGULATION' },
  ]);
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeDesc, setNewNoticeDesc] = useState('');
  const [newNoticeCategory, setNewNoticeCategory] = useState('MAINTENANCE');
  const [noticePublished, setNoticePublished] = useState(false);

  // Settings State
  const [settings, setSettings] = useState({
    quietHours: '22:00 - 07:00 JST',
    routerBandwidthLimit: '100 Mbps / client',
    laundryTokenRate: '1.50 USD',
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Recent Activities State
  const [activities, setActivities] = useState([
    { id: 'A-1', action: 'NFC keycard synced', time: '10 mins ago', user: 'Kaito Sato', status: 'SUCCESS' },
    { id: 'A-2', action: 'Leave permit authorized', time: '1 hour ago', user: 'Yuki Suzuki', status: 'APPROVED' },
    { id: 'A-3', action: 'Fee invoice processed', time: '3 hours ago', user: 'System Ledger', status: 'PAID' },
  ]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setTabLoading(true);
    setTimeout(() => {
      setTabLoading(false);
    }, 550);
  };

  const handleApproveBooking = (bookingId, index) => {
    const booking = bookings[index];
    const newStudent = {
      id: `S-${Math.floor(105 + Math.random() * 80)}`,
      name: booking.name,
      room: '205',
      email: `${booking.name.toLowerCase().replace(' ', '.')}@kyotouniv.edu`,
      status: 'ACTIVE'
    };

    setStudents([...students, newStudent]);
    setStats(prev => ({
      ...prev,
      totalStudents: prev.totalStudents + 1,
      occupiedRooms: prev.occupiedRooms + 1,
      availableRooms: prev.availableRooms - 1,
    }));
    setBookings(bookings.filter(b => b.id !== bookingId));
    showToast(`Approved residency check-in for ${booking.name}.`, 'success');
    
    setActivities([
      { id: `A-${Date.now()}`, action: `Approved residency for ${booking.name}`, time: 'Just now', user: 'Admin Ledger', status: 'APPROVED' },
      ...activities
    ]);
  };

  const handleRejectBooking = (bookingId, index) => {
    const booking = bookings[index];
    setBookings(bookings.filter(b => b.id !== bookingId));
    showToast(`Rejected reservation request for ${booking.name}.`, 'error');
    setActivities([
      { id: `A-${Date.now()}`, action: `Rejected residency for ${booking.name}`, time: 'Just now', user: 'Admin Ledger', status: 'REJECTED' },
      ...activities
    ]);
  };

  const handleSetInProgress = (complaintId, name) => {
    setComplaints(complaints.map(c => c.id === complaintId ? { ...c, status: 'IN_PROGRESS' } : c));
    showToast('Complaint ticket marked In-Progress.', 'info');
    setActivities([
      { id: `A-${Date.now()}`, action: `Set complaint from ${name} to In Progress`, time: 'Just now', user: 'Admin Ledger', status: 'IN_PROGRESS' },
      ...activities
    ]);
  };

  const handleResolveComplaint = (complaintId, name) => {
    setComplaints(complaints.map(c => c.id === complaintId ? { ...c, status: 'RESOLVED' } : c));
    setStats(prev => ({
      ...prev,
      pendingComplaints: Math.max(0, prev.pendingComplaints - 1)
    }));
    showToast('Complaint ticket marked Resolved.', 'success');
    setActivities([
      { id: `A-${Date.now()}`, action: `Resolved complaint from ${name}`, time: 'Just now', user: 'Admin Ledger', status: 'RESOLVED' },
      ...activities
    ]);
  };

  const handleNoticeSubmit = (e) => {
    e.preventDefault();
    if (newNoticeTitle) {
      const newBull = {
        id: `N-${Math.floor(883 + Math.random() * 50)}`,
        title: newNoticeTitle,
        date: new Date().toISOString().split('T')[0],
        category: newNoticeCategory
      };
      setNotices([newBull, ...notices]);
      setNoticePublished(true);
      showToast('Bulletin announcement published successfully.', 'success');
      setNewNoticeTitle('');
      setNewNoticeDesc('');
      setTimeout(() => setNoticePublished(false), 3000);
      setActivities([
        { id: `A-${Date.now()}`, action: `Published bulletin: ${newNoticeTitle}`, time: 'Just now', user: 'Admin Ledger', status: 'DISPATCHED' },
        ...activities
      ]);
    }
  };

  const handleSettingsSubmit = (e) => {
    e.preventDefault();
    setSettingsSaved(true);
    showToast('System parameter configurations saved.', 'success');
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const handleLogoutClick = () => {
    setIsLogoutConfirmOpen(true);
  };

  const handleConfirmLogout = () => {
    setIsLogoutConfirmOpen(false);
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  const sidebarLinks = [
    { id: 'dashboard', name: 'Dashboard', Icon: Building2 },
    { id: 'students', name: 'Students Registry', Icon: Users },
    { id: 'rooms', name: 'Rooms Inventory', Icon: Compass },
    { id: 'bookings', name: 'Check-in Queue', Icon: UserCheck },
    { id: 'complaints', name: 'Complaints Logs', Icon: AlertCircle },
    { id: 'fees', name: 'Fee Management', Icon: Coins },
    { id: 'notices', name: 'Notices Editor', Icon: Bell },
    { id: 'settings', name: 'System Settings', Icon: Settings },
  ];

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Background patterns */}
      <div className="absolute inset-0 scrapbook-grid opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* LEFT COLUMN: Sidebar Directory */}
        <div className="lg:col-span-3 bg-theme-paper dark:bg-[#1c2027] border border-theme-ink dark:border-[#ede3cd] rounded-lg p-4 shadow-[4px_4px_0px_var(--color-theme-ink)] dark:shadow-[4px_4px_0px_rgba(237,227,205,0.15)] relative overflow-hidden">
          <div className="absolute inset-0 halftone-bg pointer-events-none opacity-5 dark:opacity-10" />
          
          <div className="pb-4 mb-6 border-b border-theme-ink/30 relative">
            <h3 className="font-serif text-sm font-black text-theme-ink dark:text-[#ede3cd] uppercase tracking-widest">
              Admin Directory
            </h3>
            <span className="text-[9px] text-theme-ink-light dark:text-[#ede3cd]/70 font-mono">ROLE: SYSTEM CONTROLLER</span>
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

            {/* Logout */}
            <li className="pt-4 border-t border-theme-ink/20 mt-4">
              <button
                onClick={handleLogoutClick}
                className="w-full flex items-center px-3 py-2.5 rounded border border-transparent text-theme-ink-light dark:text-[#ede3cd]/70 hover:text-theme-terracotta hover:bg-theme-terracotta/5 font-serif font-bold cursor-pointer"
              >
                <LogOut className="w-4 h-4 mr-2 text-theme-terracotta" />
                Disconnect
              </button>
            </li>
          </ul>
        </div>

        {/* RIGHT COLUMN: Content Ledger Sheet */}
        <div className="lg:col-span-9 paper-sheet rounded-lg p-6 sm:p-8 min-h-[550px]">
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
                
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                </div>

                <div className="border border-theme-ink p-6 rounded bg-theme-paper-light dark:bg-[#1b1e25] space-y-4 shadow-[2px_2px_0px_var(--color-theme-ink)]">
                  <Skeleton className="h-6 w-1/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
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
                        <span className="text-[9px] font-serif font-bold text-theme-terracotta uppercase tracking-widest">ADMIN LEDGER — OVERVIEW</span>
                        <h2 className="text-2xl font-serif font-black text-theme-ink dark:text-[#ede3cd]">System Diagnostics</h2>
                      </div>
                      <span className="hanko-stamp-green text-[9px] py-0.5 px-2">
                        NOC ONLINE
                      </span>
                    </div>

                    {/* Dashboard Widgets Row */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 font-serif text-xs font-bold text-theme-ink-light">
                      {[
                        { label: 'Total Scholars', val: stats.totalStudents, stamp: 'STUDENTS' },
                        { label: 'Occupied Nodes', val: stats.occupiedRooms, stamp: 'OCCUPIED' },
                        { label: 'Available Nodes', val: stats.availableRooms, stamp: 'VACANT' },
                        { label: 'Revenue Pool', val: `$${stats.revenue.toLocaleString()}`, stamp: 'REVENUE' },
                        { label: 'Pending Cases', val: complaints.filter(c => c.status !== 'RESOLVED').length, stamp: 'TICKETS', red: complaints.filter(c => c.status !== 'RESOLVED').length > 0 },
                      ].map((wid, idx) => (
                        <div key={idx} className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-3 shadow-[2px_2px_0px_var(--color-theme-ink)] flex flex-col justify-between">
                          <span className="text-[9px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase block leading-tight">{wid.label}</span>
                          <span className={`text-base text-theme-ink dark:text-[#ede3cd] font-black block mt-2 ${wid.red ? 'text-theme-terracotta' : ''}`}>{wid.val}</span>
                          <span className="text-[8px] border border-theme-ink/30 px-1 py-0.5 rounded text-theme-ink-light dark:text-[#ede3cd]/60 mt-2 text-center uppercase tracking-wider block font-mono">
                            {wid.stamp}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* SVG Charts: Monthly Revenue Analysis */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-theme-ink/15 items-start">
                      
                      {/* Revenue Growth Bar Graph */}
                      <div className="lg:col-span-7 space-y-4">
                        <h4 className="font-serif text-sm font-black text-theme-ink dark:text-[#ede3cd] flex items-center">
                          <BarChart className="w-4 h-4 mr-2 text-theme-terracotta" />
                          Monthly Revenue Analytics
                        </h4>
                        
                        <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink p-4 rounded shadow-[2px_2px_0px_var(--color-theme-ink)]">
                          <svg viewBox="0 0 320 160" className="w-full h-40 font-serif text-[9px] fill-theme-ink dark:fill-[#ede3cd] stroke-theme-ink dark:stroke-[#ede3cd] font-bold">
                            <line x1="40" y1="20" x2="40" y2="130" strokeWidth="1.5" />
                            <line x1="40" y1="130" x2="290" y2="130" strokeWidth="1.5" />
                            
                            <text x="12" y="25" stroke="none">150k</text>
                            <text x="15" y="75" stroke="none">75k</text>
                            <text x="25" y="130" stroke="none">0</text>

                            {/* Bar April */}
                            <rect x="65" y="45" width="22" height="85" className="fill-theme-terracotta stroke-theme-ink dark:stroke-[#ede3cd]" strokeWidth="1" />
                            <text x="65" y="145" stroke="none">April</text>
                            
                            {/* Bar May */}
                            <rect x="125" y="30" width="22" height="100" className="fill-theme-sage stroke-theme-ink dark:stroke-[#ede3cd]" strokeWidth="1" />
                            <text x="128" y="145" stroke="none">May</text>

                            {/* Bar June */}
                            <rect x="185" y="20" width="22" height="110" className="fill-theme-mustard stroke-theme-ink dark:stroke-[#ede3cd]" strokeWidth="1" />
                            <text x="188" y="145" stroke="none">June</text>

                            {/* Bar July */}
                            <rect x="245" y="15" width="22" height="115" className="fill-theme-terracotta stroke-theme-ink dark:stroke-[#ede3cd]" strokeWidth="1" />
                            <text x="248" y="145" stroke="none">July</text>
                          </svg>
                        </div>
                      </div>

                      {/* Recent Activities Log */}
                      <div className="lg:col-span-5 space-y-4">
                        <h4 className="font-serif text-sm font-black text-theme-ink dark:text-[#ede3cd] flex items-center">
                          <ShieldAlert className="w-4 h-4 mr-2 text-theme-terracotta" />
                          System Operations Log
                        </h4>

                        <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink p-4 rounded shadow-[2px_2px_0px_var(--color-theme-ink)] space-y-3">
                          {activities.slice(0, 3).map((act) => (
                            <div key={act.id} className="flex justify-between items-center text-[10px] pb-2 border-b border-theme-ink/10">
                              <div>
                                <span className="font-mono text-theme-terracotta block">{act.time}</span>
                                <span className="text-theme-ink dark:text-[#ede3cd] font-black">{act.action}</span>
                              </div>
                              <span className="text-[8px] hanko-stamp-green py-0 px-1 leading-none">{act.status}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 2: STUDENTS REGISTRY */}
                {activeTab === 'students' && (
                  <motion.div
                    key="students"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 text-left relative z-10 font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80 animate-fade-in"
                  >
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">ADMIN LEDGER — SCHOLARS</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Scholar Registry Database</h2>
                      </div>
                    </div>

                    <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)]">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left font-serif text-xs">
                          <thead>
                            <tr className="border-b border-theme-ink text-theme-terracotta text-[10px] uppercase tracking-wider">
                              <th className="pb-3">Scholar ID</th>
                              <th className="pb-3">Full Name</th>
                              <th className="pb-3">Allocated Node</th>
                              <th className="pb-3">University Email</th>
                              <th className="pb-3 text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-theme-ink/10 text-theme-ink dark:text-[#ede3cd] font-sans font-medium">
                            {students.map((stud) => (
                              <tr key={stud.id} className="hover:bg-theme-ink/5">
                                <td className="py-3 font-mono">{stud.id}</td>
                                <td className="py-3 font-serif font-black">{stud.name}</td>
                                <td className="py-3 font-mono">{stud.room}</td>
                                <td className="py-3 font-mono text-[10px]">{stud.email}</td>
                                <td className="py-3 text-right">
                                  <span className={stud.status === 'ACTIVE' ? 'hanko-stamp-green text-[7px] py-0.5 px-1.5' : 'hanko-stamp text-[7px] py-0.5 px-1.5 border-theme-mustard text-theme-mustard bg-theme-mustard/5'}>
                                    {stud.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 3: ROOMS INVENTORY */}
                {activeTab === 'rooms' && (
                  <motion.div
                    key="rooms"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 text-left relative z-10 font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80 animate-fade-in"
                  >
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">ADMIN LEDGER — INVENTORY</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Suites Node status</h2>
                      </div>
                    </div>

                    <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {roomInventory.map((room, idx) => (
                          <div key={idx} className="border border-theme-ink p-4 rounded bg-theme-paper dark:bg-[#1b1e25] flex flex-col justify-between shadow-[2px_2px_0px_var(--color-theme-ink)]">
                            <div>
                              <span className="text-[9px] text-theme-terracotta uppercase tracking-wider block font-mono">NODE {room.number}</span>
                              <span className="text-base text-theme-ink dark:text-[#ede3cd] font-black block mt-1">{room.type} Suite</span>
                              <span className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 block mt-1">Occupancy: {room.occupancy}</span>
                            </div>
                            <div className="pt-4 border-t border-theme-ink/10 mt-4 flex items-center justify-between">
                              <span className="text-[9px] font-sans font-medium text-theme-ink-light dark:text-[#ede3cd]/60">Matsu wing</span>
                              <span className={room.status === 'AVAILABLE' || room.status === 'VACANT' ? 'hanko-stamp-green text-[7px] py-0.5 px-1.5 rotate-0 animate-pulse' : 'hanko-stamp text-[7px] py-0.5 px-1.5 rotate-0'}>
                                {room.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 4: BOOKINGS APPROVALS */}
                {activeTab === 'bookings' && (
                  <motion.div
                    key="bookings"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 text-left relative z-10 font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80 animate-fade-in"
                  >
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">ADMIN LEDGER — QUEUE</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Check-in Registry Requests</h2>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {bookings.map((booking, idx) => (
                        <div key={booking.id} className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink p-6 rounded shadow-[3px_3px_0px_var(--color-theme-ink)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                          <div className="space-y-2">
                            <span className="text-[9px] text-theme-terracotta font-mono uppercase block">{booking.id} • REQUEST ON {booking.date}</span>
                            <h4 className="text-base font-black text-theme-ink dark:text-[#ede3cd]">{booking.name}</h4>
                            <p className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 leading-relaxed">
                              Requesting: <span className="text-theme-ink dark:text-[#ede3cd]">{booking.roomType}</span> • Lease Duration: <span className="text-theme-ink dark:text-[#ede3cd]">{booking.term}</span>
                            </p>
                          </div>

                          <div className="flex gap-3 shrink-0 font-serif text-[10px] font-black uppercase tracking-wider">
                            <button
                              onClick={() => handleRejectBooking(booking.id, idx)}
                              className="px-3.5 py-2 border border-theme-ink dark:border-[#ede3cd]/30 rounded text-theme-ink dark:text-[#ede3cd] hover:bg-theme-ink/5 dark:hover:bg-white/5 cursor-pointer"
                            >
                              Reject
                            </button>
                            <button
                              onClick={() => handleApproveBooking(booking.id, idx)}
                              className="px-3.5 py-2 bg-theme-terracotta text-theme-paper rounded border border-theme-ink shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] cursor-pointer"
                            >
                              Approve Check-in
                            </button>
                          </div>
                        </div>
                      ))}

                      {bookings.length === 0 && (
                        <EmptyState 
                          title="Check-in Queue Clear"
                          description="No pending student residency registrations are currently awaiting review in this wing."
                          Icon={UserCheck}
                        />
                      )}
                    </div>
                  </motion.div>
                )}

                {/* VIEW 5: COMPLAINTS LOGGER */}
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
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">ADMIN LEDGER — TICKETS</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Resident Inquiries & Grievances</h2>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {complaints.map((c) => (
                        <div key={c.id} className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink p-6 rounded shadow-[3px_3px_0px_var(--color-theme-ink)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="text-[9px] text-theme-terracotta font-mono uppercase block">{c.id} • LOGGED ON {c.date}</span>
                              <span className={c.status === 'RESOLVED' ? 'hanko-stamp-green text-[7px] py-0 px-1 rotate-0' : c.status === 'IN_PROGRESS' ? 'hanko-stamp text-[7px] py-0 px-1 border-theme-mustard text-theme-mustard bg-theme-mustard/5 rotate-0' : 'hanko-stamp text-[7px] py-0 px-1 rotate-0'}>
                                {c.status}
                              </span>
                            </div>
                            <h4 className="text-base font-black text-theme-ink dark:text-[#ede3cd]">{c.title}</h4>
                            <span className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 block font-sans font-semibold">Resident Scholar: {c.name}</span>
                          </div>

                          <div className="flex gap-2 shrink-0 font-serif text-[10px] font-black uppercase tracking-wider">
                            {c.status === 'PENDING' && (
                              <>
                                <button
                                  onClick={() => handleSetInProgress(c.id, c.name)}
                                  className="px-3 py-2 bg-theme-mustard text-theme-ink border border-theme-ink rounded shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] cursor-pointer"
                                >
                                  Set In-Progress
                                </button>
                                <button
                                  onClick={() => handleResolveComplaint(c.id, c.name)}
                                  className="px-3 py-2 bg-theme-sage text-theme-paper border border-theme-ink rounded shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] cursor-pointer"
                                >
                                  Resolve
                                </button>
                              </>
                            )}
                            {c.status === 'IN_PROGRESS' && (
                              <button
                                  onClick={() => handleResolveComplaint(c.id, c.name)}
                                className="px-3 py-2 bg-theme-sage text-theme-paper border border-theme-ink rounded shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] cursor-pointer"
                              >
                                Resolve Ticket
                              </button>
                            )}
                            {c.status === 'RESOLVED' && (
                              <span className="text-theme-sage flex items-center font-sans font-bold text-[11px] pr-2">
                                ✓ Ticket Closed
                              </span>
                            )}
                          </div>
                        </div>
                      ))}

                      {complaints.length === 0 && (
                        <EmptyState 
                          title="Complaints Queue Clear"
                          description="All resident support requests have been successfully resolved and stamped."
                          Icon={Check}
                        />
                      )}
                    </div>
                  </motion.div>
                )}

                {/* VIEW 6: FEE MANAGEMENT */}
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
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">ADMIN LEDGER — BILLS</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Scholar Billing & Revenue</h2>
                      </div>
                    </div>

                    <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                      <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Rent & Token Ledger</h3>
                      
                      <div className="overflow-x-auto">
                        <table className="w-full text-left font-serif text-xs">
                          <thead>
                            <tr className="border-b border-theme-ink text-theme-terracotta text-[10px] uppercase tracking-wider">
                              <th className="pb-3">Invoice ID</th>
                              <th className="pb-3">Resident Scholar</th>
                              <th className="pb-3">Description</th>
                              <th className="pb-3">Amount</th>
                              <th className="pb-3 text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-theme-ink/10 text-theme-ink dark:text-[#ede3cd] font-sans font-medium">
                            {[
                              { id: 'INV-401', student: 'Kaito Sato', desc: 'Suite Rental - Node 304', amount: 450, status: 'PAID' },
                              { id: 'INV-402', student: 'Kaito Sato', desc: 'Pantry Café Tokens', amount: 35, status: 'PAID' },
                              { id: 'INV-403', student: 'Kaito Sato', desc: 'Suite Rental - Node 304', amount: 450, status: 'PENDING' },
                              { id: 'INV-404', student: 'Ren Tanaka', desc: 'Suite Rental - Node 102', amount: 450, status: 'PAID' },
                            ].map((inv) => (
                              <tr key={inv.id} className="hover:bg-theme-ink/5">
                                <td className="py-3 font-mono">{inv.id}</td>
                                <td className="py-3 font-serif font-black">{inv.student}</td>
                                <td className="py-3">{inv.desc}</td>
                                <td className="py-3 font-mono">${inv.amount}.00</td>
                                <td className="py-3 text-right">
                                  <span className={inv.status === 'PAID' ? 'hanko-stamp-green text-[7px] py-0.5 px-1.5' : 'hanko-stamp text-[7px] py-0.5 px-1.5'}>
                                    {inv.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 7: NOTICES EDITOR */}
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
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">ADMIN LEDGER — BULLETIN</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">Notice Bulletin Board Editor</h2>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Left write notice form */}
                      <div className="lg:col-span-5 bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                        <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Publish Bulletin</h3>
                        
                        {!noticePublished ? (
                          <form onSubmit={handleNoticeSubmit} className="space-y-4">
                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Bulletin Title</label>
                              <input
                                type="text"
                                required
                                value={newNoticeTitle}
                                onChange={(e) => setNewNoticeTitle(e.target.value)}
                                placeholder="Enter announcement title..."
                                className="w-full px-3 py-2 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-xs text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono placeholder-theme-ink-light/40"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase font-sans">Category</label>
                              <select
                                value={newNoticeCategory}
                                onChange={(e) => setNewNoticeCategory(e.target.value)}
                                className="w-full px-3 py-2 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-xs text-theme-ink-light dark:text-[#ede3cd]/80 focus:outline-none focus:border-theme-terracotta font-serif font-bold"
                              >
                                <option value="MAINTENANCE">Maintenance</option>
                                <option value="REGULATION">Regulation</option>
                                <option value="UPDATE">Update</option>
                                <option value="SERVICES">Services</option>
                              </select>
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Content details</label>
                              <textarea
                                rows="3"
                                required
                                value={newNoticeDesc}
                                onChange={(e) => setNewNoticeDesc(e.target.value)}
                                placeholder="Write notice details..."
                                className="w-full px-3 py-2 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-xs text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-sans font-medium resize-none placeholder-theme-ink-light/40"
                              />
                            </div>

                            <button
                              type="submit"
                              className="w-full py-2.5 bg-theme-terracotta text-theme-paper font-serif font-black uppercase tracking-wider text-[10px] rounded border border-theme-ink shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] cursor-pointer"
                            >
                              Publish Bulletin
                            </button>
                          </form>
                        ) : (
                          <div className="py-6 text-center space-y-2">
                            <Check className="w-8 h-8 text-theme-sage mx-auto animate-bounce" />
                            <h4 className="font-serif font-black text-theme-ink dark:text-[#ede3cd]">NOTICE PUBLISHED</h4>
                            <p className="text-[10px] font-sans font-medium font-bold">Successfully logged and synced on notices bulletin board.</p>
                          </div>
                        )}
                      </div>

                      {/* Right active notices list */}
                      <div className="lg:col-span-7 bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-4">
                        <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Active bulletins</h3>
                        
                        <div className="space-y-4">
                          {notices.map((n) => (
                            <div key={n.id} className="border border-theme-ink p-4 rounded bg-theme-paper dark:bg-[#1b1e25] relative">
                              <div className="absolute inset-0 halftone-bg pointer-events-none opacity-5 dark:opacity-10" />
                              <div className="flex justify-between items-start relative z-10">
                                <div>
                                  <span className="text-[9px] text-theme-terracotta font-mono uppercase block">{n.id} • {n.date}</span>
                                  <h4 className="text-sm font-serif font-black text-theme-ink dark:text-[#ede3cd] mt-1">{n.title}</h4>
                                </div>
                                <span className="hanko-stamp-green text-[7px] py-0.5 px-1.5 leading-none font-black">
                                  {n.category}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* VIEW 8: SETTINGS */}
                {activeTab === 'settings' && (
                  <motion.div
                    key="settings"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6 text-left relative z-10 font-serif text-xs font-bold text-theme-ink-light dark:text-[#ede3cd]/80 animate-fade-in"
                  >
                    <div className="pb-4 border-b-2 border-theme-ink flex justify-between items-center">
                      <div>
                        <span className="text-[9px] text-theme-terracotta uppercase tracking-widest">ADMIN LEDGER — CONFIGURATION</span>
                        <h2 className="text-2xl font-black text-theme-ink dark:text-[#ede3cd]">System parameter ledgers</h2>
                      </div>
                    </div>

                    <div className="bg-theme-paper-light dark:bg-[#242933] border border-theme-ink rounded p-6 shadow-[3px_3px_0px_var(--color-theme-ink)] space-y-6">
                      <h3 className="text-base font-black text-theme-ink dark:text-[#ede3cd] border-b border-theme-ink/20 pb-2">Regulatory Constants</h3>

                      <form onSubmit={handleSettingsSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Quiet Hours Period</label>
                            <input
                              type="text"
                              required
                              value={settings.quietHours}
                              onChange={(e) => setSettings({ ...settings, quietHours: e.target.value })}
                              className="w-full px-4 py-2.5 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-sm text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Client Bandwidth cap</label>
                            <input
                              type="text"
                              required
                              value={settings.routerBandwidthLimit}
                              onChange={(e) => setSettings({ ...settings, routerBandwidthLimit: e.target.value })}
                              className="w-full px-4 py-2.5 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-sm text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-theme-ink-light dark:text-[#ede3cd]/70 uppercase">Laundry Tokens rate</label>
                            <input
                              type="text"
                              required
                              value={settings.laundryTokenRate}
                              onChange={(e) => setSettings({ ...settings, laundryTokenRate: e.target.value })}
                              className="w-full px-4 py-2.5 bg-theme-paper dark:bg-[#1b1e25] border border-theme-ink dark:border-[#ede3cd]/30 rounded text-sm text-theme-ink dark:text-[#ede3cd] focus:outline-none focus:border-theme-terracotta font-mono"
                            />
                          </div>
                        </div>

                        <div className="flex items-center space-x-4 pt-2">
                          <button
                            type="submit"
                            className="px-6 py-2.5 bg-theme-terracotta text-theme-paper font-serif font-black uppercase tracking-wider text-xs rounded border border-theme-ink shadow-[3px_3px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_var(--color-theme-ink)] transition-all cursor-pointer"
                          >
                            Save Settings
                          </button>
                          {settingsSaved && (
                            <span className="text-theme-sage text-[10px] animate-pulse">
                              ✓ System parameters updated successfully.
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

      <ConfirmModal
        isOpen={isLogoutConfirmOpen}
        onClose={() => setIsLogoutConfirmOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </div>
  );
}
