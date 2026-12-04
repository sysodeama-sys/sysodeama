import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { contactDetails, formOptions } from '../data/contactData';
import SectionHeader from './ui/SectionHeader';
import SurfaceCard from './ui/SurfaceCard';
import Button from './ui/Button';

const INPUT_CLASS =
  'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-blue-500 focus:bg-white/[0.05] focus:outline-none transition-colors duration-200';

const SELECT_CLASS =
  'w-full appearance-none rounded-xl border border-white/10 bg-[#0B0B0F] px-4 py-3 text-sm text-zinc-200 focus:border-blue-500 focus:outline-none transition-colors duration-200';

const LABEL_CLASS = 'block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-2';

const INFO_ITEMS = [
  {
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    label: 'Email',
    value: 'sysodeama@gmail.com',
    href: 'mailto:sysodeama@gmail.com',
  },
  {
    icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
    label: 'WhatsApp / Phone',
    value: '+91 9234324140',
    href: 'https://wa.me/919234324140',
  },
  {
    icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
    label: 'Location',
    value: 'Lucknow, Uttar Pradesh, India',
    href: null,
  },
  {
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    label: 'Response Time',
    value: 'Within 24 hours',
    href: null,
  },
];

export default function Contact({ selectedPlan }) {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isPersonalQuery = searchParams.get('ref') === 'personal';
  const planFromQuery = searchParams.get('plan');
  const activeSelectedPlan = selectedPlan || planFromQuery;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: isPersonalQuery ? 'Personal Project' : 'General Enquiry',
    budget: isPersonalQuery && activeSelectedPlan ? activeSelectedPlan : 'None',
    message: '',
  });

  const [submitState, setSubmitState] = useState('idle'); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const api = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const wakeServer = async () => {
      try {
        await fetch(api);
      } catch {
        /* silent wake */
      }
    };
    wakeServer();
  }, [api]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitState === 'sending') return;

    setSubmitState('sending');
    setErrorMessage('');

    try {
      const response = await fetch(`${api}/send-transmission`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitState('success');
        setFormData({
          name: '',
          email: '',
          service: isPersonalQuery ? 'Personal Project' : 'General Enquiry',
          budget: isPersonalQuery && activeSelectedPlan ? activeSelectedPlan : 'None',
          message: '',
        });
      } else {
        setSubmitState('error');
        setErrorMessage('Message failed to send. Please try emailing us directly at sysodeama@gmail.com.');
      }
    } catch {
      setSubmitState('error');
      setErrorMessage('Network error while connecting to server. Please try again shortly.');
    }
  };

  return (
    <div className="w-full pt-32 sm:pt-36 pb-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="mb-14">
        <SectionHeader
          eyebrow="Get in Touch"
          title={isPersonalQuery ? "Let's talk about" : "Let's build"}
          accentWord={isPersonalQuery ? 'your project.' : 'something remarkable.'}
          subtitle={contactDetails.intro}
          align="left"
          as="h1"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {INFO_ITEMS.map((item) => {
              const content = (
                <SurfaceCard className="p-5 flex items-start gap-4 h-full">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d={item.icon} />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                      {item.label}
                    </div>
                    <div className="text-sm font-medium text-white break-all">{item.value}</div>
                  </div>
                </SurfaceCard>
              );

              return item.href ? (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="block">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SurfaceCard className="p-6 sm:p-8" hover={false}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className={LABEL_CLASS}>
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Rivera"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={LABEL_CLASS}>
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="service" className={LABEL_CLASS}>
                    Enquiry Type
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={SELECT_CLASS}
                  >
                    {formOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className={LABEL_CLASS}>
                    Estimated Scope
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={SELECT_CLASS}
                  >
                    <option value="None">Flexible / Not decided</option>
                    <option value="Lite (₹15k)">Lite (₹15k)</option>
                    <option value="Medium (₹30k)">Pro (₹30k)</option>
                    <option value="Scale (₹60k)">Scale (₹60k)</option>
                    <option value="Custom / Enterprise">Custom / Enterprise</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className={LABEL_CLASS}>
                  Project Brief
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you are building, your timeline, and key goals..."
                  className={INPUT_CLASS}
                />
              </div>

              {submitState === 'success' && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-300">
                  Message received. Our team will review your brief and respond within 24 hours.
                </div>
              )}

              {submitState === 'error' && (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-sm text-rose-300">
                  {errorMessage}
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" className="w-full" disabled={submitState === 'sending'}>
                {submitState === 'sending' ? 'Sending Message...' : 'Send Message'}
              </Button>
            </form>
          </SurfaceCard>
        </motion.div>
      </div>
    </div>
  );
}
