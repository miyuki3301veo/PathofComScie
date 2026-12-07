import { useState } from 'react';
import type { FormEvent } from 'react';
import emailLogo from '../assets/logo&iconimages/EmailLogo.webp';
import aisatLogo from '../assets/logo&iconimages/AISATlogo.jpg';
import locationLogo from '../assets/logo&iconimages/LocationLogo.jpg';

const contactEmail = 'joevpresjeanor10@gmail.com';

type ContactIconName = 'user' | 'mail' | 'edit' | 'message' | 'send';

function ContactIcon({ name }: { name: ContactIconName }) {
  const iconPaths = {
    user: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20v-1.2a7 7 0 0 1 14 0V20" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    edit: (
      <>
        <path d="m15 5 4 4" />
        <path d="M4 20l4.3-.9L19 8.4a2.1 2.1 0 0 0-3-3L5.3 16.1 4 20Z" />
      </>
    ),
    message: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
      </>
    ),
    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="contact-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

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

  return (
    <div className="contact-page">
      <div className="contact-parallax" aria-hidden="true">
        <span className="contact-parallax__grid" />
        <span className="contact-parallax__orb contact-parallax__orb--blue" />
        <span className="contact-parallax__orb contact-parallax__orb--violet" />
        <pre className="contact-parallax__code">{`<main>
  <section class="contact">
    <form>
      <label>Say hello</label>
    </form>
  </section>
</main>`}</pre>
        <svg className="contact-parallax__circuit" viewBox="0 0 720 560" fill="none">
          <path d="M720 80H530v90H380v88H230v82H80v120H0" />
          <path d="M720 190H610v86H470v72H330v104H190v108H0" />
          <path d="M720 390H600v72H500v98H360" />
          <circle cx="530" cy="80" r="5" />
          <circle cx="380" cy="170" r="5" />
          <circle cx="230" cy="258" r="5" />
          <circle cx="80" cy="340" r="5" />
          <circle cx="610" cy="190" r="5" />
          <circle cx="470" cy="276" r="5" />
          <circle cx="330" cy="348" r="5" />
          <circle cx="190" cy="452" r="5" />
          <circle cx="600" cy="390" r="5" />
          <circle cx="500" cy="462" r="5" />
        </svg>
      </div>

      <div className="contact-content">
        <header className="contact-header">
          <h1>Get in <span>Touch</span></h1>
          <p>Have a question, an opportunity, or just want to say hi? Drop me a message below.</p>
        </header>

        <div className="contact-grid">
          <section className="contact-card contact-card--info" aria-labelledby="contact-info-title">
            <h2 id="contact-info-title">Contact Information</h2>

            <div className="contact-info-list">
              <article className="contact-info">
                <div className="contact-info__icon">
                  <img src={emailLogo} alt="" />
                </div>
                <div className="contact-info__body">
                  <h3>Email</h3>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy ${contactEmail}`}
                    className="contact-info__email"
                  >
                    {contactEmail}
                  </button>
                  <p className="contact-status" aria-live="polite">
                    {copyStatus === 'copied' && 'Email copied to clipboard.'}
                    {copyStatus === 'error' && 'Could not copy. Please select and copy the address.'}
                  </p>
                  <a className="contact-info__action" href={`mailto:${contactEmail}`}>Email me <span aria-hidden="true">↗</span></a>
                </div>
              </article>

              <article className="contact-info">
                <div className="contact-info__icon contact-info__icon--school">
                  <img src={aisatLogo} alt="" />
                </div>
                <div className="contact-info__body">
                  <h3>AISAT</h3>
                  <p>BS Computer Science</p>
                </div>
              </article>

              <article className="contact-info">
                <div className="contact-info__icon contact-info__icon--location">
                  <img src={locationLogo} alt="" />
                </div>
                <div className="contact-info__body">
                  <h3>Imus, Cavite</h3>
                  <p>Philippines</p>
                </div>
              </article>
            </div>

            <div className="contact-socials">
              <h3>Find Me Online</h3>
              <div className="contact-socials__list">
                {[
                  { label: 'Facebook', href: 'https://facebook.com/joevpresjeanor.ordeniza.7', mark: 'f' },
                  { label: 'GitHub', href: 'https://github.com/miyuki3301veo', mark: 'GH' },
                  { label: 'Instagram', href: 'https://instagram.com/jo3v.orddn/', mark: '◎' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`contact-social contact-social--${social.label.toLowerCase()}`}
                  >
                    <span aria-hidden="true">{social.mark}</span>
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className="contact-card contact-card--form" aria-label="Send a message">
            {submitted ? (
              <div className="contact-success" role="status">
                <span className="contact-success__icon" aria-hidden="true">✓</span>
                <h2>Message Sent!</h2>
                <p>Thanks for reaching out. I&apos;ll get back to you as soon as I can.</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="contact-submit contact-submit--secondary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="contact-field">
                  <label htmlFor="name">Name</label>
                  <div className="contact-field__control-wrap">
                    <ContactIcon name="user" />
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your name"
                      className="contact-field__control"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                  </div>
                  {errors.name && <p className="contact-field__error" id="name-error">{errors.name}</p>}
                </div>

                <div className="contact-field">
                  <label htmlFor="email">Email</label>
                  <div className="contact-field__control-wrap">
                    <ContactIcon name="mail" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className="contact-field__control"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                  </div>
                  {errors.email && <p className="contact-field__error" id="email-error">{errors.email}</p>}
                </div>

                <div className="contact-field">
                  <label htmlFor="subject">Subject</label>
                  <div className="contact-field__control-wrap">
                    <ContactIcon name="edit" />
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="What&apos;s this about?"
                      className="contact-field__control"
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="message">Message</label>
                  <div className="contact-field__control-wrap contact-field__control-wrap--textarea">
                    <ContactIcon name="message" />
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Write your message here..."
                      className="contact-field__control contact-field__control--textarea"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    />
                  </div>
                  {errors.message && <p className="contact-field__error" id="message-error">{errors.message}</p>}
                </div>

                <button type="submit" className="contact-submit">
                  Send Message <ContactIcon name="send" />
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}