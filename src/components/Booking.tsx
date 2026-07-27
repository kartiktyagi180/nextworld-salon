import { useState } from 'react';
import { motion } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { Check, Loader2 } from 'lucide-react';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const serviceOptions = [
  'Haircut', 'Hair Coloring', 'Hair Spa', 'Keratin Treatment', 'Smoothening',
  'Botox Hair Treatment', 'Hair Extensions', 'Bridal Makeup', 'Party Makeup',
  'HD Makeup', 'Airbrush Makeup', 'Facial', 'Hydra Facial', 'Skin Treatment',
  'Cleanup', 'Waxing', 'Threading', 'Manicure', 'Pedicure', 'Nail Extensions',
  'Gel Polish', "Men's Grooming", 'Beard Styling', 'Luxury Shaving',
  'Hair Treatment', "Kids Haircut", 'Luxury Package',
];

export default function Booking() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: '', date: '', time: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const { error } = await supabase.from('bookings').insert({
        name: form.name,
        phone: form.phone,
        email: form.email,
        service: form.service,
        preferred_date: form.date,
        preferred_time: form.time,
        message: form.message,
      });
      if (error) throw error;
      setStatus('success');
      setForm({ name: '', phone: '', email: '', service: '', date: '', time: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="booking" className="relative py-32 lg:py-48 px-6 lg:px-12 bg-[#0B0B0B] overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#C9A96E]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1100px] mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="luxury-divider" />
            <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-[0.625rem] font-body font-medium">
              Book Appointment
            </span>
            <div className="luxury-divider" />
          </div>
          <h2 className="font-display text-[#F5F4EF] italic leading-[1.05]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Reserve Your <span className="gold-text">Experience</span>
          </h2>
          <p className="mt-6 text-[#F5F4EF]/50 font-body font-light max-w-lg mx-auto">
            Share your preferences and our concierge team will confirm your appointment.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-[#161616] gold-border rounded-sm p-8 lg:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[#C9A96E] tracking-[0.2em] uppercase text-[0.55rem] font-body mb-3">Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required className="luxury-input w-full px-4 py-3.5 rounded-sm text-sm" placeholder="Your full name" />
            </div>
            <div>
              <label className="block text-[#C9A96E] tracking-[0.2em] uppercase text-[0.55rem] font-body mb-3">Phone</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} required className="luxury-input w-full px-4 py-3.5 rounded-sm text-sm" placeholder="+91 98XXX XXXXX" />
            </div>
            <div>
              <label className="block text-[#C9A96E] tracking-[0.2em] uppercase text-[0.55rem] font-body mb-3">Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="luxury-input w-full px-4 py-3.5 rounded-sm text-sm" placeholder="you@email.com" />
            </div>
            <div>
              <label className="block text-[#C9A96E] tracking-[0.2em] uppercase text-[0.55rem] font-body mb-3">Preferred Service</label>
              <select name="service" value={form.service} onChange={handleChange} required className="luxury-input w-full px-4 py-3.5 rounded-sm text-sm appearance-none cursor-pointer">
                <option value="">Select a service</option>
                {serviceOptions.map((s) => (
                  <option key={s} value={s} className="bg-[#161616]">{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[#C9A96E] tracking-[0.2em] uppercase text-[0.55rem] font-body mb-3">Preferred Date</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} required className="luxury-input w-full px-4 py-3.5 rounded-sm text-sm" />
            </div>
            <div>
              <label className="block text-[#C9A96E] tracking-[0.2em] uppercase text-[0.55rem] font-body mb-3">Preferred Time</label>
              <input type="time" name="time" value={form.time} onChange={handleChange} required className="luxury-input w-full px-4 py-3.5 rounded-sm text-sm" />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-[#C9A96E] tracking-[0.2em] uppercase text-[0.55rem] font-body mb-3">Message</label>
            <textarea name="message" value={form.message} onChange={handleChange} rows={4} className="luxury-input w-full px-4 py-3.5 rounded-sm text-sm resize-none" placeholder="Any special requests or notes..." />
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <button type="submit" disabled={status === 'loading'} className="btn-gold px-12 py-4 rounded-sm w-full sm:w-auto disabled:opacity-60">
              <span className="flex items-center justify-center gap-2">
                {status === 'loading' ? (
                  <><Loader2 size={16} className="animate-spin" /> Submitting</>
                ) : status === 'success' ? (
                  <><Check size={16} /> Appointment Requested</>
                ) : (
                  'Request Appointment'
                )}
              </span>
            </button>

            {status === 'success' && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#C9A96E] text-sm font-body text-center">
                Thank you. Our team will contact you shortly to confirm your appointment.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-sm font-body text-center">
                Something went wrong. Please call us directly to book your appointment.
              </motion.p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
