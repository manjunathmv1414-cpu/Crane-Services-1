import React, { useState } from 'react';
import { ArrowRight, Check, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../data/media';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';

export function ContactPage() {
  usePageSEO({
    title: 'Contact Us | Kronvex Crane Rental & Heavy Lifting',
    description:
      'Speak directly with our crane rental coordination team to discuss construction lifting, machinery movement, and industrial equipment positioning.',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Crane Rental Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, valid email address, phone number, and project message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <main>
      <section className="bg-black py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                DIRECT COORDINATION &amp; ENQUIRIES
              </span>
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.02] text-white sm:text-6xl">
              TALK TO OUR LIFTING TEAM.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A6A9A1]">
              Reach our coordination desk directly by phone, email, or message to discuss project
              schedules, site access reviews, and equipment requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-black lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Direct Contact Details */}
            <div className="space-y-8 lg:col-span-5">
              <div className="divide-y divide-[#E9EBE5] border-y border-black">
                <div className="flex items-start gap-4 py-6">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#202E07]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#202E07]">PHONE DISPATCH</p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="mt-1 block font-display text-2xl font-extrabold text-black tabular-nums hover:text-[#202E07]"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <p className="mt-1 text-xs text-[#404040]">
                      Tap or click to call directly from mobile or desktop telephony.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-6">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#202E07]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#202E07]">EMAIL ENQUIRIES</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-1 block text-base font-semibold text-black hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-6">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#202E07]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#202E07]">OPERATIONS BASE</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#404040]">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-6">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#202E07]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#202E07]">COORDINATION HOURS</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#404040]">
                      {COMPANY_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-[#202E07] bg-[#202E07] p-6 text-white">
                <p className="font-mono text-xs tracking-wider text-[#D6F1A7]">
                  NEED TO ATTACH SITE PHOTOS OR DRAWINGS?
                </p>
                <p className="mt-2 text-sm text-[#EDF3E4]">
                  Use our structured 3-step Project Enquiry Terminal for detailed load specs and
                  file uploads.
                </p>
                <Link
                  to="/quote"
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 bg-[#D6F1A7] px-5 py-2.5 text-xs font-semibold text-black hover:bg-white"
                >
                  <span>Open Quote Terminal</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Direct Contact Form */}
            <div className="border border-black bg-[#F8F9F6] p-6 sm:p-10 lg:col-span-7">
              {sent ? (
                <div className="border border-[#202E07] bg-[#202E07] p-8 text-white">
                  <span className="inline-flex h-9 w-9 items-center justify-center bg-[#D6F1A7] text-black">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-extrabold text-white">
                    Message Received.
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#EDF3E4]">
                    Thank you, {name}. Our coordination desk has logged your enquiry and will reply
                    via {email} or {phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="mt-6 bg-[#D6F1A7] px-5 py-3 text-xs font-semibold text-black hover:bg-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#202E07]">
                      DIRECT MESSAGE
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-extrabold text-black">
                      Send Our Coordination Team a Message
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="block font-mono text-xs text-black">
                        YOUR NAME *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 min-h-[46px] w-full border border-[#404040]/40 bg-white px-4 py-3 text-sm text-black focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="block font-mono text-xs text-black">
                        PHONE NUMBER *
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-2 min-h-[46px] w-full border border-[#404040]/40 bg-white px-4 py-3 text-sm text-black focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-email" className="block font-mono text-xs text-black">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-2 min-h-[46px] w-full border border-[#404040]/40 bg-white px-4 py-3 text-sm text-black focus:border-black focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="block font-mono text-xs text-black">
                        ENQUIRY TOPIC
                      </label>
                      <select
                        id="c-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="mt-2 min-h-[46px] w-full border border-[#404040]/40 bg-white px-4 py-3 text-sm text-black focus:border-black focus:outline-none"
                      >
                        <option>General Crane Rental Enquiry</option>
                        <option>Site &amp; Access Assessment Request</option>
                        <option>Industrial Machinery Movement</option>
                        <option>Fleet Specifications &amp; Availability</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block font-mono text-xs text-black">
                      PROJECT MESSAGE *
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your project location, lifting needs, and expected timing..."
                      className="mt-2 w-full border border-[#404040]/40 bg-white px-4 py-3 text-sm text-black focus:border-black focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="font-mono text-xs font-semibold text-[#202E07]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#202E07] px-7 py-3.5 text-sm font-semibold text-[#D6F1A7] transition-colors hover:bg-black hover:text-white"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
