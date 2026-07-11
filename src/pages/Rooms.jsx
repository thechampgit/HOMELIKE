import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Check, ShieldAlert, Calendar, DollarSign, User, X } from 'lucide-react';

const initialRooms = [
  {
    id: 'room-1',
    name: ' Single Suite',
    type: 'Single',
    price: 450,
    occupancy: '1 Resident',
    available: 7,
    total: 20,
    image: '/cozy_single.jpg',
    amenities: ['1 Gbps WiFi', 'Smart Lock', 'Temperature Control', 'Ensuite Bath', 'Desk Console'],
    desc: 'Perfect for requiring absolute focus. Features integrated workspace console, Custom wooden cabinet, and isolated network lines.',
    accent: 'cyber-cyan',
    badge: 'MOST POPULAR',
  },
  {
    id: 'room-2',
    name: 'Twin Suite',
    type: 'Double',
    price: 320,
    occupancy: '2 Residents',
    available: 5,
    total: 40,
    image: '/twin_shared.jpg',
    amenities: ['Mesh WiFi', 'Smart Storage', 'Shared Balcony', 'Temperature Control', 'Dual Workdesks'],
    desc: 'Collaborative shared room equipped with dual modular desks, pinterest-inspired decor and individual storage hubs.',
    accent: 'cyber-emerald',
    badge: 'COHORT FAVORITE',
  },
  {
    id: 'room-3',
    name: 'Executive Penthouse',
    type: 'Executive',
    price: 750,
    occupancy: '2-3 Residents',
    available: 2,
    total: 3,
    image: '/exec_penthouse.jpg',
    amenities: ['10 Gbps Fiber', 'Biometric Lock', 'Private Kitchenette', 'Study Loft', 'Private Lounge'],
    desc: 'Premium large studio setup. Includes high-capacity network lines, dedicated study loft, integrated smart utilities, and panoramic windows.',
    accent: 'cyber-purple',
    badge: 'LIMITED RELEASE',
  },
  {
    id: 'room-4',
    name: 'Solitary Retreat',
    type: 'Single',
    price: 380,
    occupancy: '1 Resident',
    available: 0,
    total: 15,
    image: '/basic_focus.jpg',
    amenities: ['Gigabit WiFi', 'Smart Lock', 'Shared Bath', 'Climate Control'],
    desc: 'Compact, budget-friendly single cabin. Optimized for space, featuring a cozy fold-down desk and full system access.',
    accent: 'cyber-cyan',
    badge: 'WAITLIST ONLY',
  },
  {
    id: 'room-5',
    name: 'Quad Synergy Suite',
    type: 'Quad',
    price: 260,
    occupancy: '4 Residents',
    available: 8,
    total: 20,
    image: '/quad_synergy.jpg',
    amenities: ['Shared Mesh WiFi', 'Bunk Workspaces', 'Large Common Room', 'Ensuite Bath'],
    desc: 'Spacious four-resident cluster. Designed for cohort acceleration, providing individual workspace cubbies and shared lounge.',
    accent: 'cyber-emerald',
    badge: 'BEST VALUE',
  },
   {
    id: 'room-6',
    name: 'Open-Kitchen Suite',
    type: 'Single',
    price: 260,
    occupancy: '1 Resident',
    available: 8,
    total: 15,
    image: '/room_kitchen_synergy.jpg',
    amenities: ['Shared Mesh WiFi', 'Smart Housing', 'Open kitchen', 'Balcony', 'Ensuite Bath'],
    desc: 'Combines functionality with social living, creating a bright, connected environment and mood.',
    accent: 'cyber-emerald',
    badge: 'BEST VALUE',
  },
];

export default function Rooms() {
  const [rooms, setRooms] = useState(initialRooms);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  
  // Booking Form State
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingDuration, setBookingDuration] = useState('6');
  const [isBooked, setIsBooked] = useState(false);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (bookingName && bookingEmail && bookingDate) {
      setIsBooked(true);
      setTimeout(() => {
        setIsBooked(false);
        setSelectedRoom(null);
        setBookingName('');
        setBookingEmail('');
        setBookingDate('');
        setBookingDuration('6');
      }, 3500);
    }
  };

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          room.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          room.amenities.some(a => a.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = selectedType === 'All' || room.type === selectedType;
    
    let matchesPrice = true;
    if (priceRange === 'under-400') {
      matchesPrice = room.price < 400;
    } else if (priceRange === '400-plus') {
      matchesPrice = room.price >= 400;
    }

    const matchesAvailability = !onlyAvailable || room.available > 0;

    return matchesSearch && matchesType && matchesPrice && matchesAvailability;
  });

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      {/* Grid background */}
      <div className="absolute inset-0 scrapbook-grid opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-left space-y-4 max-w-2xl mb-12 border-b-2 border-theme-ink pb-6">
          <div className="inline-flex items-center space-x-2">
            <span className="hanko-stamp text-[10px] py-0.5 px-2">CHAPTER 03</span>
            <span className="font-serif text-xs font-bold text-theme-mustard uppercase tracking-widest">
              — Living catalog
            </span>
          </div>
          <h1 className="text-4xl font-serif font-black text-theme-text-light leading-none">
            Living <span className="text-theme-terracotta underline decoration-wavy decoration-2 underline-offset-4">Suites Registry</span>
          </h1>
          <p className="text-sm text-theme-mustard font-sans font-medium">
            Explore our curated selection of spaces. Each node integrates organic materials with modern fiber connectivity.
          </p>
        </div>

        {/* Filter Toolbar (Booklet design) */}
        <div className="paper-sheet rounded-lg p-6 mb-12 flex flex-col lg:flex-row gap-6 justify-between items-stretch lg:items-center relative">
          <div className="absolute inset-0 halftone-bg pointer-events-none" />

          {/* Search Input */}
          <div className="relative flex-grow max-w-md z-10">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-theme-ink-light" />
            <input
              type="text"
              placeholder="Search catalog, type, WiFi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-theme-paper-light border border-theme-ink rounded text-xs text-theme-ink focus:outline-none focus:border-theme-terracotta font-mono placeholder-theme-ink-light/50"
            />
          </div>

          {/* Selector group */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-serif font-bold text-theme-ink relative z-10">
            {/* Room Type */}
            <div className="flex items-center space-x-2">
              <span className="text-theme-ink-light text-[10px] uppercase font-sans tracking-widest">Type:</span>
              <div className="flex bg-theme-paper-light border border-theme-ink rounded p-0.5">
                {['All', 'Single', 'Double', 'Quad', 'Executive'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-2.5 py-1.5 rounded text-[10px] tracking-wider transition-all cursor-pointer ${
                      selectedType === type
                        ? 'bg-theme-terracotta text-theme-paper font-black'
                        : 'text-theme-ink hover:text-theme-terracotta'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-2">
              <span className="text-theme-ink-light text-[10px] uppercase font-sans tracking-widest">Budget:</span>
              <div className="flex bg-theme-paper-light border border-theme-ink rounded p-0.5">
                {[
                  { name: 'All', val: 'All' },
                  { name: '< $400', val: 'under-400' },
                  { name: '$400+', val: '400-plus' },
                ].map((range) => (
                  <button
                    key={range.val}
                    onClick={() => setPriceRange(range.val)}
                    className={`px-2.5 py-1.5 rounded text-[10px] tracking-wider transition-all cursor-pointer ${
                      priceRange === range.val
                        ? 'bg-theme-terracotta text-theme-paper font-black'
                        : 'text-theme-ink hover:text-theme-terracotta'
                    }`}
                  >
                    {range.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Availability Toggle */}
            <label className="flex items-center space-x-2 cursor-pointer select-none border border-theme-ink bg-theme-paper-light px-3 py-2 rounded hover:border-theme-terracotta transition-colors">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={() => setOnlyAvailable(!onlyAvailable)}
                className="rounded border-theme-ink text-theme-terracotta focus:ring-theme-terracotta"
              />
              <span className="text-[10px] text-theme-ink font-serif uppercase tracking-widest">Vacancies Only</span>
            </label>
          </div>
        </div>

        {/* Room Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room) => (
              <motion.div
                key={room.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-theme-paper border border-theme-ink rounded-lg overflow-hidden flex flex-col justify-between hover:shadow-[6px_6px_0px_var(--color-theme-ink)] shadow-[4px_4px_0px_var(--color-theme-ink)] transition-all duration-300 relative"
              >
                <div className="absolute inset-0 halftone-bg pointer-events-none" />

                {/* Room Image */}
                <div className="relative aspect-square overflow-hidden bg-theme-paper-light border-b border-theme-ink z-10">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 hanko-stamp text-[8px] py-0.5 px-1.5 select-none leading-none">
                    {room.badge}
                  </div>
                  
                  {/* Availability Stamp Badge */}
                  <div className="absolute top-4 right-4">
                    {room.available > 0 ? (
                      <span className="hanko-stamp-green text-[8px] py-0.5 px-1.5 leading-none">
                        {room.available} VACANCIES
                      </span>
                    ) : (
                      <span className="hanko-stamp text-[8px] py-0.5 px-1.5 leading-none">
                        WAITLISTED
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between text-left relative z-10">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-serif font-black text-theme-ink leading-tight">{room.name}</h3>
                      <div className="text-right">
                        <span className="text-lg font-serif font-black text-theme-ink">${room.price}</span>
                        <span className="text-[9px] text-theme-ink-light block font-mono">/ month</span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-theme-ink-light leading-relaxed font-sans font-medium line-clamp-3">
                      {room.desc}
                    </p>
                  </div>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {room.amenities.slice(0, 3).map((amenity, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-theme-paper-light border border-theme-ink/40 text-[9px] text-theme-ink font-serif font-bold"
                      >
                        {amenity}
                      </span>
                    ))}
                    {room.amenities.length > 3 && (
                      <span className="px-2 py-0.5 rounded bg-theme-paper-light border border-theme-ink/40 text-[9px] text-theme-terracotta font-serif font-black">
                        +{room.amenities.length - 3} MORE
                      </span>
                    )}
                  </div>

                  {/* Book Button */}
                  <div className="pt-4 border-t border-theme-ink/15 mt-4 flex items-center justify-between font-serif text-[10px] font-bold">
                    <span className="text-theme-ink-light uppercase">
                      Class: {room.type} Suite
                    </span>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      disabled={room.available === 0}
                      className={`px-4 py-2 font-serif font-black uppercase tracking-wider rounded border border-theme-ink transition-all cursor-pointer ${
                        room.available > 0
                          ? 'bg-theme-terracotta hover:bg-theme-terracotta-dark text-theme-paper shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)]'
                          : 'bg-theme-paper-light text-theme-ink-light cursor-not-allowed'
                      }`}
                    >
                      {room.available > 0 ? 'Reserve Suite' : 'Waitlist'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredRooms.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center p-16 border border-theme-ink rounded-lg bg-theme-paper shadow-[4px_4px_0px_var(--color-theme-ink)] mt-12"
          >
            <ShieldAlert className="w-10 h-10 text-theme-terracotta mx-auto mb-4" />
            <h3 className="text-lg font-serif font-black text-theme-ink mb-2">No Suites Matching Filters</h3>
            <p className="text-xs text-theme-ink-light max-w-sm mx-auto font-sans font-medium">
              We couldn't find any rooms matching your search parameters. Try adjusting filters or budget sizes.
            </p>
          </motion.div>
        )}
      </div>

      {/* Booking Modal (Paper Envelope Layout) */}
      <AnimatePresence>
        {selectedRoom && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRoom(null)}
              className="absolute inset-0 bg-black"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-theme-paper border-ink-double rounded-lg w-full max-w-lg p-6 sm:p-8 relative z-10 text-left shadow-2xl overflow-hidden"
            >
              <div className="absolute inset-0 halftone-bg pointer-events-none" />

              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b-2 border-theme-ink relative z-10">
                <div>
                  <span className="text-[9px] font-serif font-bold text-theme-terracotta uppercase tracking-widest">Suite Registry Ledger</span>
                  <h3 className="text-xl font-serif font-black text-theme-ink">{selectedRoom.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="text-theme-ink-light hover:text-theme-ink p-1.5 rounded border border-theme-ink hover:border-theme-terracotta transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form Content */}
              {!isBooked ? (
                <form onSubmit={handleBookingSubmit} className="space-y-6 pt-6 relative z-10">
                  {/* Rate details */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-theme-paper-light border border-theme-ink rounded text-xs font-serif font-bold text-theme-ink-light">
                    <div>
                      <span className="text-theme-terracotta block uppercase text-[9px] tracking-wider">MONTHLY LEDGER RATE</span>
                      <span className="text-base text-theme-ink">${selectedRoom.price} / month</span>
                    </div>
                    <div>
                      <span className="text-theme-sage block uppercase text-[9px] tracking-wider">REGISTRY HANDSHAKE</span>
                      <span className="text-theme-sage flex items-center mt-1">
                        ✓ Active Operational
                      </span>
                    </div>
                  </div>

                  {/* Input Fields */}
                  <div className="space-y-4 font-serif text-xs font-bold text-theme-ink">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-theme-ink-light uppercase tracking-wider flex items-center">
                        <User className="w-3.5 h-3.5 mr-1.5 text-theme-terracotta" /> Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="Enter full name..."
                        className="w-full px-4 py-2.5 bg-theme-paper-light border border-theme-ink rounded text-sm text-theme-ink focus:outline-none focus:border-theme-terracotta font-mono placeholder-theme-ink-light/40"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-theme-ink-light uppercase tracking-wider flex items-center">
                        <DollarSign className="w-3.5 h-3.5 mr-1.5 text-theme-terracotta" /> Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        placeholder="Enter email address..."
                        className="w-full px-4 py-2.5 bg-theme-paper-light border border-theme-ink rounded text-sm text-theme-ink focus:outline-none focus:border-theme-terracotta font-mono placeholder-theme-ink-light/40"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-theme-ink-light uppercase tracking-wider flex items-center">
                          <Calendar className="w-3.5 h-3.5 mr-1.5 text-theme-terracotta" /> Move-in Date
                        </label>
                        <input
                          type="date"
                          required
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full px-4 py-2.5 bg-theme-paper-light border border-theme-ink rounded text-sm text-theme-ink focus:outline-none focus:border-theme-terracotta font-mono text-theme-ink-light"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-theme-ink-light uppercase tracking-wider">Lease Duration</label>
                        <select
                          value={bookingDuration}
                          onChange={(e) => setBookingDuration(e.target.value)}
                          className="w-full px-4 py-2.5 bg-theme-paper-light border border-theme-ink rounded text-sm text-theme-ink focus:outline-none focus:border-theme-terracotta font-serif font-bold text-theme-ink-light"
                        >
                          <option value="6">6 Month Cycle</option>
                          <option value="12">12 Month Cycle</option>
                          <option value="24">24 Month Cycle</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-theme-ink-light font-sans font-medium leading-relaxed">
                    By submitting, you place a hold on this node. A system administrator will contact you within 12 hours with structural lease documents and Hanko stamp signature instructions.
                  </p>

                  {/* Actions */}
                  <div className="flex gap-4 pt-2 font-serif text-xs font-black">
                    <button
                      type="button"
                      onClick={() => setSelectedRoom(null)}
                      className="flex-1 py-3 border border-theme-ink text-theme-ink uppercase tracking-wider rounded hover:bg-theme-ink/5 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-theme-terracotta text-theme-paper uppercase tracking-wider rounded border border-theme-ink shadow-[3px_3px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_var(--color-theme-ink)] transition-all cursor-pointer"
                    >
                      Reserve Node
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4 font-serif relative z-10"
                >
                  <div className="w-14 h-14 rounded-full bg-theme-sage/10 border-2 border-theme-sage flex items-center justify-center mx-auto text-theme-sage animate-bounce mb-2 -rotate-6">
                    <span className="font-serif font-black text-sm">登録</span>
                  </div>
                  <h3 className="text-lg font-black text-theme-ink uppercase tracking-wider">RESERVATION RECORDED</h3>
                  <p className="text-xs text-theme-ink-light max-w-sm mx-auto leading-relaxed font-sans font-medium">
                    Suite: <span className="text-theme-terracotta font-bold font-serif">{selectedRoom.id}</span> is on hold for <span className="text-theme-ink font-bold font-serif">{bookingName}</span>. Registry documents have been dispatched to <span className="text-theme-terracotta font-serif font-bold">{bookingEmail}</span>.
                  </p>
                  <p className="text-[10px] text-theme-sage font-bold animate-pulse pt-4">
                    Closing ledger window...
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
