import { useState } from 'react';
import type { FormEvent } from 'react';
import emailLogo from '../assets/Images/EmailLogo.webp';
import aisatLogo from '../assets/Images/AISATlogo.jpg';
import locationLogo from '../assets/Images/LocationLogo.jpg';

const contactEmail = 'joevpresjeanor10@gmail.com';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopyEmail = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyStatus('error');
      return;
    }

    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Simulate submission (replace with real endpoint / EmailJS / Formspree)
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const inputClasses =
    'w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-DEFAULT focus:border-transparent transition';

  return (
    <div className="relative">
      <div className="contact-parallax" aria-hidden="true">
        <span className="contact-parallax__grid" />
        <span className="contact-parallax__orb contact-parallax__orb--blue" />
        <span className="contact-parallax__orb contact-parallax__orb--violet" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white">
          Get in <span className="text-brand-DEFAULT">Touch</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Have a question, an opportunity, or just want to say hi? Drop me a message below.
        </p>
        </section>

        <div className="grid gap-8 md:grid-cols-2">
        {/* Contact Info */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 h-fit">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
            Contact Information
          </h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-2">
                <img src={emailLogo} alt="Email logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-100">Email</p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy ${contactEmail}`}
                  className="text-left text-slate-600 dark:text-slate-400 hover:text-brand-DEFAULT dark:hover:text-brand-light transition-colors"
                >
                  {contactEmail}
                </button>
                <p className="text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
                  {copyStatus === 'copied' && 'Email copied to clipboard.'}
                  {copyStatus === 'error' && 'Could not copy. Please select and copy the address.'}
                </p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-1 inline-block text-sm text-brand-DEFAULT hover:underline dark:text-brand-light"
                >
                  Email me
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                <img src={aisatLogo} alt="AISAT logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-100">AISAT</p>
                <p className="text-slate-600 dark:text-slate-400">BS Computer Science</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-2">
                <img src={locationLogo} alt="Location logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-100">Imus, Cavite</p>
                <p className="text-slate-600 dark:text-slate-400">Philippines</p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-8 mb-4">
            Find Me Online
          </h3>
          <div className="flex flex-wrap gap-3">
            {[
              { label: 'Facebook', href: 'https://facebook.com/joevpresjeanor.ordeniza.7' },
              { label: 'Github', href: 'https://github.com/miyuki3301veo' },
              { label: 'Instagram', href: 'https://instagram.com/jo3v.orddn/' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-brand-light/50 dark:hover:bg-brand-DEFAULT/20 hover:text-brand-DEFAULT dark:hover:text-brand-light transition-colors"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-800">
          {submitted ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
                Message Sent!
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Thanks for reaching out. I'll get back to you as soon as I can.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-brand-DEFAULT hover:bg-brand-dark text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Your name"
                  className={inputClasses}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@example.com"
                  className={inputClasses}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="What's this about?"
                  className={inputClasses}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Write your message here..."
                  className={`${inputClasses} resize-none`}
                />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full bg-brand-DEFAULT hover:bg-brand-dark text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}