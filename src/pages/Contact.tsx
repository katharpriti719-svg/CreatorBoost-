import { motion } from 'motion/react';
import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');

    // Simulate API call
    setTimeout(() => {
      // For demo purposes, let's randomly succeed or fail occasionally, or just succeed
      if (Math.random() > 0.9) {
        setFormState('error');
      } else {
        setFormState('success');
      }
    }, 1500);
  };

  return (
    <div className="bg-brand-ivory min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 max-w-6xl mx-auto items-start">

          {/* Text/Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif text-brand-espresso mb-6">Let's Connect</h1>
            <div className="space-y-6 text-brand-gray text-lg leading-relaxed mb-12">
              <p>
                Whether you're looking to reserve a table for a special morning, inquire about private events, or just want to say hello—we'd love to hear from you.
              </p>
              <p>
                Please note that reservation requests are not confirmed until you receive a follow-up email from our team. We do our best to accommodate all requests, but walk-ins are always welcome.
              </p>
            </div>

            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800"
                alt="Coffee pouring"
                className="w-full h-64 object-cover rounded-sm grayscale contrast-125"
              />
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-brand-beige/20 p-8 md:p-12 rounded-sm"
          >
            {formState === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="text-brand-sage flex justify-center mb-6">
                  <CheckCircle2 size={64} strokeWidth={1.5} />
                </div>
                <h2 className="text-3xl font-serif text-brand-espresso mb-4">Request Received</h2>
                <p className="text-brand-gray mb-8">
                  Thank you! We've received your request and will get back to you shortly to confirm your table.
                </p>
                <button
                  onClick={() => setFormState('idle')}
                  className="bg-brand-espresso text-brand-ivory px-8 py-3 rounded-full text-sm tracking-wider uppercase hover:bg-brand-terracotta transition-colors"
                >
                  Make Another Request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-2xl font-serif text-brand-espresso mb-6 border-b border-brand-espresso/10 pb-4">Request a Table</h2>

                {formState === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-800 p-4 flex gap-3 items-start rounded-sm text-sm">
                    <AlertCircle size={20} className="shrink-0 mt-0.5" />
                    <p>Something went wrong submitting your request. Please try again or call us directly.</p>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm text-brand-espresso/80 uppercase tracking-widest">Name</label>
                    <input
                      type="text"
                      id="name"
                      required
                      disabled={formState === 'submitting'}
                      className="w-full bg-transparent border-b border-brand-espresso/30 py-2 focus:border-brand-terracotta focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm text-brand-espresso/80 uppercase tracking-widest">Email</label>
                    <input
                      type="email"
                      id="email"
                      required
                      disabled={formState === 'submitting'}
                      className="w-full bg-transparent border-b border-brand-espresso/30 py-2 focus:border-brand-terracotta focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm text-brand-espresso/80 uppercase tracking-widest">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      disabled={formState === 'submitting'}
                      className="w-full bg-transparent border-b border-brand-espresso/30 py-2 focus:border-brand-terracotta focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="guests" className="text-sm text-brand-espresso/80 uppercase tracking-widest">Guests</label>
                    <select
                      id="guests"
                      disabled={formState === 'submitting'}
                      className="w-full bg-transparent border-b border-brand-espresso/30 py-2 focus:border-brand-terracotta focus:outline-none transition-colors disabled:opacity-50"
                    >
                      {[1, 2, 3, 4, 5, 6, '7+'].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-sm text-brand-espresso/80 uppercase tracking-widest">Date</label>
                    <input
                      type="date"
                      id="date"
                      required
                      disabled={formState === 'submitting'}
                      className="w-full bg-transparent border-b border-brand-espresso/30 py-2 focus:border-brand-terracotta focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="time" className="text-sm text-brand-espresso/80 uppercase tracking-widest">Time</label>
                    <input
                      type="time"
                      id="time"
                      required
                      disabled={formState === 'submitting'}
                      className="w-full bg-transparent border-b border-brand-espresso/30 py-2 focus:border-brand-terracotta focus:outline-none transition-colors disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm text-brand-espresso/80 uppercase tracking-widest">Message (Optional)</label>
                  <textarea
                    id="message"
                    rows={3}
                    disabled={formState === 'submitting'}
                    className="w-full bg-transparent border-b border-brand-espresso/30 py-2 focus:border-brand-terracotta focus:outline-none transition-colors resize-none disabled:opacity-50"
                    placeholder="Dietary requirements, special occasions, etc."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full bg-brand-espresso text-brand-ivory py-4 rounded-full text-sm tracking-wider uppercase hover:bg-brand-terracotta transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formState === 'submitting' ? 'Submitting...' : 'Request Reservation'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
