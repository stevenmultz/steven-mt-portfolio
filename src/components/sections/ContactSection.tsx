"use client";

import { useRef, useState, useEffect } from 'react';
import { CONTACT_INFO } from '@/constants/data';
import SectionLabel from '@/components/ui/SectionLabel';
import { SECTION_IDS, STUDIO_NAME } from '@/constants/site';
import { useAppearanceEffect } from '@/hooks/useAppearanceEffect';
import { SplitWords } from '@/components/ui/SplitWords';

const CURRENCIES = ['IDR', 'MYR', 'SGD', 'USD'] as const;

export default function ContactSection() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<string>('MYR');

  useEffect(() => {
    if (!currencyOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) {
        setCurrencyOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCurrencyOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [currencyOpen]);

  useAppearanceEffect(ctaRef, { targetClass: '.split-word' });
  useAppearanceEffect(formRef, { type: 'flicker', targetClass: '.form-flicker', stagger: 0.1 });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const brand = formData.get('brand');
    const social = formData.get('social');
    const clientEmail = formData.get('clientEmail');
    const currency = formData.get('currency');
    const budget = formData.get('budget');
    const details = formData.get('details');

    const subject = encodeURIComponent(`New Inquiry from ${brand}`);

    let summary = `Hello ${STUDIO_NAME} team,\n\n`;
    summary += `My name is ${brand}`;
    if (social) summary += ` from ${social}`;
    summary += `.\n\n`;

    if (budget) {
      summary += `I have a project in mind and my estimated budget is ${currency} ${budget}.\n\n`;
    }

    summary += `Here are the details of my inquiry:\n${details}\n\n`;
    summary += `You can reach me back at this email: ${clientEmail}\n\n`;
    summary += `Best regards,\n${brand}`;

    const body = encodeURIComponent(summary);

    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    'w-full bg-transparent border-b border-[var(--color-white)]/30 py-2 text-[var(--color-white)] outline-none focus:border-[var(--color-white)] transition-colors placeholder:text-[var(--color-white)]/30 text-label font-switzer tracking-widest';
  const labelClass =
    'text-label font-heading uppercase tracking-widest text-[var(--color-white)] opacity-90 mb-1';

  return (
    <section
      id={SECTION_IDS.CONTACT}
      className="section-spacing w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container section-rows">
        {/* Section Label */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-4 lg:col-span-4 flex flex-col items-start">
            <SectionLabel label="CONTACT" />
          </div>
        </div>

        <div className="grid-12 gap-y-16 md:gap-y-0 items-start">
          {/* Left Column: CTA */}
          <div
            ref={ctaRef}
            className="col-span-12 md:col-span-4 lg:col-span-4 flex flex-col items-start text-left gap-8"
          >
            <div className="text-[length:var(--text-heading-2)] text-[var(--color-white)] leading-tight tracking-tight">
              <SplitWords>
                Turn Your Vision
                <br />
                Into Something
                <br />
                The World Can See.
              </SplitWords>
            </div>
          </div>

          {/* Right Column: Form */}
          <div ref={formRef} className="col-span-12 md:col-span-8 lg:col-span-8 w-full md:pl-8 lg:pl-16">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
                <div className="flex flex-col form-flicker">
                  <label htmlFor="contact-brand" className={labelClass}>
                    Name (Required)
                  </label>
                  <input
                    id="contact-brand"
                    type="text"
                    name="brand"
                    required
                    placeholder="Name"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col form-flicker">
                  <label htmlFor="contact-social" className={labelClass}>
                    Company / Website (Optional)
                  </label>
                  <input
                    id="contact-social"
                    type="text"
                    name="social"
                    placeholder="Company / Website"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
                <div className="flex flex-col form-flicker">
                  <label htmlFor="contact-email" className={labelClass}>
                    Email (Required)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="clientEmail"
                    required
                    placeholder="Email"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col form-flicker">
                  <label htmlFor="contact-budget" className={labelClass}>
                    Budget (Optional)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-[100px_1fr] gap-4 mt-1">
                    <div ref={currencyRef} className="relative">
                      <input type="hidden" name="currency" value={selectedCurrency} />
                      <div
                        className={`${inputClass} flex justify-between items-center cursor-pointer`}
                        onClick={() => setCurrencyOpen(!currencyOpen)}
                        role="button"
                        tabIndex={0}
                        aria-label="Select currency"
                        aria-haspopup="listbox"
                        aria-expanded={currencyOpen}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setCurrencyOpen(!currencyOpen);
                          } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                            e.preventDefault();
                            const idx = CURRENCIES.indexOf(selectedCurrency as (typeof CURRENCIES)[number]);
                            const nextIdx =
                              e.key === 'ArrowDown'
                                ? (idx + 1) % CURRENCIES.length
                                : (idx - 1 + CURRENCIES.length) % CURRENCIES.length;
                            setSelectedCurrency(CURRENCIES[nextIdx]);
                          }
                        }}
                      >
                        <span>{selectedCurrency}</span>
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={`transition-transform duration-300 opacity-50 ${currencyOpen ? 'rotate-180' : ''}`}
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </div>

                      {/* Dropdown Menu */}
                      <div
                        role="listbox"
                        className={`absolute top-full left-0 mt-2 w-[120px] bg-[var(--color-bg)] border border-white/20 shadow-2xl transition-all duration-300 origin-top z-50 ${
                          currencyOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
                        }`}
                      >
                        {CURRENCIES.map((curr) => (
                          <div
                            key={curr}
                            role="option"
                            aria-selected={selectedCurrency === curr}
                            onClick={() => {
                              setSelectedCurrency(curr);
                              setCurrencyOpen(false);
                            }}
                            className="px-4 py-3 text-label font-switzer uppercase cursor-pointer hover:bg-[var(--color-white)]/10 hover:text-[var(--color-text)] text-[var(--color-white)]/60 transition-colors border-b border-white/5 last:border-b-0"
                          >
                            {curr}
                          </div>
                        ))}
                      </div>
                    </div>
                    <input
                      id="contact-budget"
                      type="text"
                      name="budget"
                      placeholder="Budget"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col form-flicker">
                <label htmlFor="contact-details" className={labelClass}>
                  Message (Required)
                </label>
                <textarea
                  id="contact-details"
                  name="details"
                  required
                  rows={4}
                  placeholder="Message"
                  className={`${inputClass} resize-none mt-1`}
                />
              </div>

              <div className="form-flicker mt-4 self-start">
                <button
                  type="submit"
                  className="btn-link-hover font-heading uppercase tracking-widest text-label text-[var(--color-white)] cursor-pointer"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
