import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { CLOSING_STATEMENT, PROFILE } from '../data/portfolioData';

type PreferredChannel = 'Email' | 'WhatsApp' | 'Portfolio Contact Form';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Collaboration Opportunity');
  const [channel, setChannel] = useState<PreferredChannel>('Email');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (text: string, fieldId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldId);
      window.setTimeout(() => {
        setCopiedField((current) => (current === fieldId ? null : current));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${inquiryType} — ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${senderEmail}\nPreferred Reply Channel: ${channel}\nInquiry Type: ${inquiryType}\n\n${message}`
  )}`;

  const handleReset = () => {
    setName('');
    setSenderEmail('');
    setMessage('');
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <section id="contact" className="py-20 sm:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Closing statement + direct contact details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-teal-800">
                05. Contact & Closing Statement
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                Let us collaborate on meaningful healthcare & digital work.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {CLOSING_STATEMENT.lead}
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                {CLOSING_STATEMENT.goal}
              </p>
              <p className="font-serif italic text-lg text-slate-900 pt-1">
                “{CLOSING_STATEMENT.motto}”
              </p>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-0.5 min-w-0">
                  <span className="text-xs font-medium text-slate-500">Email</span>
                  <div className="flex items-center gap-2 text-sm sm:text-base font-medium text-slate-900">
                    <Mail className="w-4 h-4 text-teal-800 shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-teal-800 underline underline-offset-4 decoration-slate-300 truncate"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-800" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-0.5">
                <span className="text-xs font-medium text-slate-500">Location</span>
                <div className="flex items-center gap-2 text-sm sm:text-base font-medium text-slate-900">
                  <MapPin className="w-4 h-4 text-teal-800 shrink-0" aria-hidden="true" />
                  <a
                    href={PROFILE.locationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-teal-800 underline underline-offset-4 decoration-slate-300 inline-flex items-center gap-1"
                  >
                    <span>{PROFILE.location}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70">
                  <span className="block text-xs text-slate-500 mb-1">LinkedIn</span>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-slate-900 hover:text-teal-800 underline underline-offset-4 decoration-slate-300 truncate"
                    >
                      <span className="truncate">{PROFILE.linkedinHandle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-teal-800" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE.linkedinHandle, 'linkedin')}
                      aria-label="Copy LinkedIn name"
                      className="text-xs text-slate-600 hover:text-teal-800 hover:underline shrink-0"
                    >
                      {copiedField === 'linkedin' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70">
                  <span className="block text-xs text-slate-500 mb-1">GitHub</span>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-mono font-medium text-slate-900 hover:text-teal-800 underline underline-offset-4 decoration-slate-300 truncate"
                    >
                      <span className="truncate">{PROFILE.githubHandle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-teal-800" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE.githubHandle, 'github')}
                      aria-label="Copy GitHub username"
                      className="text-xs text-slate-600 hover:text-teal-800 hover:underline shrink-0"
                    >
                      {copiedField === 'github' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500 pt-1">
                Preferred channels: {PROFILE.preferredContacts.join(' · ')}.{' '}
                {PROFILE.availabilityNote}
              </p>
            </div>
          </div>

          {/* Right column: Portfolio Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50/60">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-slate-900">
                  Send a Portfolio Inquiry
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Share details about a project, internship, volunteering initiative, or collaboration.
                </p>
              </div>

              {submitted ? (
                <div className="py-6 space-y-5">
                  <div className="p-5 rounded-xl border border-teal-200 bg-teal-50/70 space-y-2">
                    <div className="flex items-center gap-2 text-teal-900 font-semibold text-base">
                      <Check className="w-5 h-5 text-teal-800" aria-hidden="true" />
                      <span>Inquiry Ready to Send</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Thank you, <span className="font-medium text-slate-900">{name}</span>. Your message has been prepared for{' '}
                      <span className="font-medium text-slate-900">{PROFILE.email}</span> (preferred follow-up: {channel}).
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-teal-800 hover:bg-teal-900 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-300 bg-white hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name or organization"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="inquiry-type" className="block text-sm font-medium text-slate-800">
                        Inquiry Topic
                      </label>
                      <select
                        id="inquiry-type"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
                      >
                        <option value="Collaboration Opportunity">Collaboration Opportunity</option>
                        <option value="Mobile App Development">Mobile App Development</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="Healthcare & Public Health Project">Healthcare & Public Health Project</option>
                        <option value="Internship / Volunteering">Internship / Volunteering</option>
                        <option value="Research & Shared Learning">Research & Shared Learning</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-sm font-medium text-slate-800">
                        Preferred Response Method
                      </span>
                      <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                        {PROFILE.preferredContacts.map((method) => {
                          const typedMethod = method as PreferredChannel;
                          const isActive = channel === typedMethod;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setChannel(typedMethod)}
                              className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate ${
                                isActive
                                  ? 'bg-white text-slate-900 shadow-xs'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              {method === 'Portfolio Contact Form' ? 'Form' : method}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, organization, or how we might work together..."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-sm text-rose-700 font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-teal-800 hover:bg-teal-900 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Prepare Inquiry</span>
                    </button>

                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-xs font-medium text-slate-600 hover:text-teal-800 underline underline-offset-4"
                    >
                      Or email directly at {PROFILE.email}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
