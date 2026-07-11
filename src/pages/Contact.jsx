import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Radio, Check, Server, Terminal } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
};

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('General');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && message) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => setIsSubmitted(false), 5000);
      }, 2000);
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 scrapbook-grid opacity-20 pointer-events-none" />

      {/* Decorative Background Postcard Sketch Card */}
      <div className="absolute top-36 right-8 w-44 p-1.5 bg-theme-paper-light border border-theme-ink shadow-md -rotate-6 opacity-75 hover:rotate-0 hover:scale-105 hover:z-20 transition-all duration-500 select-none pointer-events-none hidden xl:block z-0">
        <div className="border border-dashed border-theme-ink/30 p-1 flex flex-col items-center">
          <img src="/autumn_branch.jpg" alt="Autumn branch sketch" className="w-full object-contain mix-blend-multiply" />
          <span className="text-[7px] font-serif text-theme-ink-light tracking-widest uppercase mt-1">POSTAL CORRESPONDENCE</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-left space-y-4 max-w-2xl mb-16 border-b-2 border-theme-ink pb-6">
          <div className="inline-flex items-center space-x-2">
            <span className="hanko-stamp text-[10px] py-0.5 px-2">CHAPTER 04</span>
            <span className="font-serif text-xs font-bold text-theme-mustard uppercase tracking-widest">
              — Get in Touch
            </span>
          </div>
          <h1 className="text-4xl font-serif font-black text-theme-text-light leading-none">
            Post To The <span className="text-theme-terracotta underline decoration-wavy decoration-2 underline-offset-4"> Reception Desk</span>
          </h1>
          <p className="text-sm text-theme-mustard font-sans font-medium">
            Have structural lease queries or wish to take a tour?  Dispatch an inquiry directly into our Receptional Desk logs.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Info Column */}
          <motion.div 
            variants={itemVariants} 
            className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left"
          >
            <div className="space-y-6">
              <h2 className="text-lg font-serif font-black text-theme-text-light flex items-center">
                <Server className="w-5 h-5 mr-3 text-theme-terracotta" />
                Regional Coordinates
              </h2>
              
              <div className="space-y-6 pt-2 font-serif text-xs font-bold text-theme-ink-light">
                {[
                  {
                    title: 'Find Us',
                    desc: 'Royal Enclave, Near Main Bazaar, Bengaluru, India - 888889',
                    Icon: MapPin,
                  },
                  {
                    title: 'Desk Helpline Dial',
                    desc: '+91 93418554493',
                    Icon: Phone,
                  },
                  {
                    title: 'NOC Communications',
                    desc: 'champ-desk@homelike.tech',
                    Icon: Mail,
                  },
                  {
                    title: 'Office Open Hours',
                    desc: '09:00 - 18:00 IST   (Mon - Sat)',
                    Icon: Clock,
                  },
                ].map((item, idx) => {
                  const Icon = item.Icon;
                  return (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="w-9 h-9 rounded-full border border-theme-ink flex items-center justify-center shrink-0 mt-0.5 bg-theme-paper">
                        <Icon className="w-4.5 h-4.5 text-theme-terracotta" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-theme-text-light">{item.title}</h4>
                        <p className="text-xs text-theme-mustard/90 mt-1 leading-relaxed font-sans font-medium">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Status Notice */}
            <div className="hanko-stamp-green text-[10px] tracking-widest p-3 flex flex-col rotate-0 items-start space-y-1 relative">
              <span className="font-serif font-black flex items-center">
                <Check className="w-4.5 h-4.5 mr-1" />
                RECEPTION DESK ACTIVE
              </span>
              <p className="text-[10px] leading-relaxed font-sans font-medium text-theme-BLACK">
                Inquiries are verified by active administrators under 12 hours.
              </p>
            </div>
          </motion.div>

          {/* Right Postcard Form Column */}
          <motion.div 
            variants={itemVariants} 
            className="lg:col-span-7"
          >
            <div className="paper-sheet rounded-lg p-6 sm:p-8 text-left relative overflow-hidden">
              <div className="absolute inset-0 halftone-bg pointer-events-none" />

              {/* Postage Stamp Sticker motif (New Theme addition) */}
              <div className="absolute top-6 right-6 w-14 h-16 border border-theme-ink p-0.5 bg-theme-paper-light rotate-6 shadow-sm z-20 flex items-center justify-center select-none">
                <div className="border border-dashed border-theme-ink/65 w-full h-full overflow-hidden relative">
                  <img src="/daruma_pattern.png" alt="Daruma stamp" className="w-full h-full object-cover scale-110" />
                  <div className="absolute bottom-0.5 right-0.5 bg-theme-paper-light/95 border border-theme-ink/40 text-[7px] px-0.5 font-serif font-black scale-90">80￥</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between pb-4 border-b border-theme-ink mb-6 relative z-10 font-serif text-xs font-bold text-theme-ink-light">
                <h3 className="font-black text-theme-terracotta uppercase tracking-widest flex items-center">
                  <Terminal className="w-4.5 h-4.5 mr-2 animate-pulse" />
                  WE ARE HERE TO HELP!!
                </h3>
              </div>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10 font-serif text-xs font-bold text-theme-ink">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-theme-ink-light uppercase tracking-wider">Your Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter full name..."
                        className="w-full px-4 py-3 bg-theme-paper-light border border-theme-ink rounded text-sm text-theme-ink focus:outline-none focus:border-theme-terracotta font-mono placeholder-theme-ink-light/40"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-theme-ink-light uppercase tracking-wider">E-Mail Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email address..."
                        className="w-full px-4 py-3 bg-theme-paper-light border border-theme-ink rounded text-sm text-theme-ink focus:outline-none focus:border-theme-terracotta font-mono placeholder-theme-ink-light/40"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-theme-ink-light uppercase tracking-wider">Inquiry Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 bg-theme-paper-light border border-theme-ink rounded text-sm text-theme-ink-light focus:outline-none focus:border-theme-terracotta font-serif font-bold"
                    >
                      <option value="General">General Inquiry</option>
                      <option value="Booking">Suite Booking & Deposit</option>
                      <option value="Maintenance"> Room Maintenance</option>
                      <option value="Network">WiFi Network Desk Support</option>
                      <option value="Billing">Billing & Subscription</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-theme-ink-light uppercase tracking-wider">Your Message </label>
                    <textarea
                      required
                      rows="4"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write structural inquiry details..."
                      className="w-full px-4 py-3 bg-theme-paper-light border border-theme-ink rounded text-sm text-theme-ink focus:outline-none focus:border-theme-terracotta font-sans font-medium resize-none placeholder-theme-ink-light/40"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-theme-terracotta text-theme-paper font-serif font-black uppercase tracking-wider text-xs rounded border border-theme-ink shadow-[3px_3px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_var(--color-theme-ink)] transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>TRANSMITTING MESSAGE...</span>
                    ) : (
                      <span className="flex items-center justify-center">
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5 ml-2" />
                      </span>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4 font-serif text-xs font-bold text-theme-ink-light relative z-10"
                >
                  <div className="w-14 h-14 rounded-full bg-theme-sage/15 border-2 border-theme-sage flex items-center justify-center mx-auto text-theme-sage animate-bounce mb-2 -rotate-6">
                    <span className="font-serif font-black text-sm">投函</span>
                  </div>
                  <h3 className="text-sm font-black text-theme-ink uppercase tracking-wider">MESSAGE DISPATCHED SUCCESSFULLY</h3>
                  <div className="p-4 bg-theme-paper-light border border-theme-ink rounded text-left text-[11px] space-y-1 shadow-[2px_2px_0px_var(--color-theme-ink)]">
                    <p>&gt; return mail node: <span className="text-theme-ink">{email}</span></p>
                    <p>&gt; category registry: <span className="text-theme-ink">{category}</span></p>
                    <p>&gt; queue dispatch id: <span className="text-theme-terracotta">#HH-{Math.floor(1000 + Math.random() * 9000)}</span></p>
                    <p className="text-theme-sage">✔ Message submitted to Operations Council queue.</p>
                  </div>
                  <p className="text-[10px] pt-4 font-sans font-medium">
                    Our administrative node will review this message and contact you shortly.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
