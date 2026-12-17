import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const PROPERTY_TYPES = [
  'Apartment / Penthouse',
  'Private Residence / Villa',
  'Commercial Office',
  'Hospitality / Retail Space',
  'New Architectural Build',
];

const TARGET_SPACES = [
  'Full Property',
  'Living Room',
  'Bedroom(s)',
  'Kitchen',
  'Bathroom(s)',
  'Executive / Home Office',
  'Commercial Reception / Lounge',
];

const BUDGET_RANGES = [
  '$25,000 – $60,000 (Single Space / Advisory)',
  '$60,000 – $150,000 (Multi-Room Design)',
  '$150,000 – $350,000 (Full Residence / Renovation)',
  '$350,000+ (Comprehensive Architecture & Turnkey)',
];

const CONSULTATION_METHODS = [
  {
    id: 'In-Studio Meeting',
    desc: 'Meet at our Jackson Street studio to review material samples & plans.',
  },
  {
    id: 'On-Site Walkthrough',
    desc: 'Our principal designer visits your property to assess light & structure.',
  },
  {
    id: 'Video Consultation',
    desc: 'Private 45-minute Zoom / Google Meet session for remote or initial briefs.',
  },
];

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  propertyType: string;
  spaces: string[];
  budget: string;
  location: string;
  consultationMethod: string;
  requirements: string;
}

export const ConsultationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    propertyType: PROPERTY_TYPES[0],
    spaces: ['Living Room'],
    budget: BUDGET_RANGES[1],
    location: '',
    consultationMethod: CONSULTATION_METHODS[1].id,
    requirements: preselectedService
      ? `Interested in ${preselectedService}. `
      : '',
  });

  const [error, setError] = useState<string>('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleSpace = (space: string) => {
    setForm((prev) => {
      const exists = prev.spaces.includes(space);
      const next = exists ? prev.spaces.filter((s) => s !== space) : [...prev.spaces, space];
      return { ...prev, spaces: next };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.location.trim()) {
      setError('Please provide your full name, email address, and project location.');
      return;
    }
    if (form.spaces.length === 0) {
      setError('Please select at least one space or room to be designed.');
      return;
    }
    setError('');
    const code = `DD-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyBriefSummary = async () => {
    const text = [
      `Dream Drafter Consultation Brief (${submittedRef})`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}${form.phone ? ` | Phone: ${form.phone}` : ''}`,
      `Property Type: ${form.propertyType}`,
      `Target Spaces: ${form.spaces.join(', ')}`,
      `Approximate Budget: ${form.budget}`,
      `Location: ${form.location}`,
      `Consultation Method: ${form.consultationMethod}`,
      `Requirements: ${form.requirements || 'Not specified'}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#F6F3ED] min-h-screen drafting-grid-bg">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Studio Concierge Info */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              index="INQUIRY"
              eyebrow="Book a Consultation"
              title="Begin your project with a private studio dialogue."
              description="Share your space, investment range, and architectural aspirations. Our principal designer personally reviews every brief prior to our introductory call."
            />

            <div className="p-7 bg-[#FCFBF8] border border-[#191815]/12 space-y-5">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#C4912C]">
                What Happens Next
              </div>
              <ol className="space-y-4 text-sm text-[#5D5952]">
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[#191815] font-semibold">01</span>
                  <span>
                    We review your property brief and location within 24 business hours.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[#191815] font-semibold">02</span>
                  <span>
                    We confirm your preferred consultation format (in-studio, on-site, or video).
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[#191815] font-semibold">03</span>
                  <span>
                    You receive a tailored scope proposal, timeline, and fee structure.
                  </span>
                </li>
              </ol>
            </div>

            <div className="p-7 bg-[#161513] text-[#F6F3ED] space-y-4">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#D6A542]">
                Direct Studio Desk
              </div>
              <div className="space-y-3 text-sm text-[#D8D2C7]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D6A542] shrink-0 mt-0.5" />
                  <span>480 Jackson Street, Suite 300, San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D6A542] shrink-0" />
                  <span>studio@dreamdrafter.com</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#D6A542] shrink-0" />
                  <span>+1 (415) 890-4310</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#D6A542] shrink-0" />
                  <span>Monday – Friday · 9:00 AM – 6:00 PM PST</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Concierge Form or Confirmation */}
          <div className="lg:col-span-7">
            {submittedRef ? (
              <div className="p-8 sm:p-11 bg-[#FCFBF8] border border-[#191815]/15 space-y-6">
                <div className="flex items-center gap-3 text-[#C4912C]">
                  <CheckCircle2 className="w-7 h-7" />
                  <span className="font-mono text-xs tracking-[0.2em] uppercase">
                    Brief Logged &middot; Ref {submittedRef}
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#191815]">
                  Thank you, {form.fullName}. Your consultation brief has been received.
                </h2>
                <p className="text-sm sm:text-base text-[#5D5952] leading-relaxed">
                  Our senior studio coordinator has prepared your dossier for review and will
                  contact you at <strong className="text-[#191815]">{form.email}</strong> within
                  one business day to finalize your{' '}
                  <strong className="text-[#191815]">{form.consultationMethod}</strong>.
                </p>

                <div className="p-6 bg-[#F6F3ED] border border-[#191815]/10 space-y-3 text-sm">
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#5D5952]">
                    Submitted Project Summary
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <span className="text-[#5D5952] block text-xs">Property Type</span>
                      <span className="font-medium text-[#191815]">{form.propertyType}</span>
                    </div>
                    <div>
                      <span className="text-[#5D5952] block text-xs">Location</span>
                      <span className="font-medium text-[#191815]">{form.location}</span>
                    </div>
                    <div>
                      <span className="text-[#5D5952] block text-xs">Target Spaces</span>
                      <span className="font-medium text-[#191815]">{form.spaces.join(', ')}</span>
                    </div>
                    <div>
                      <span className="text-[#5D5952] block text-xs">Approximate Budget</span>
                      <span className="font-medium text-[#191815]">{form.budget}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={copyBriefSummary}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#191815] text-xs font-medium tracking-[0.15em] uppercase hover:bg-[#191815] hover:text-[#F6F3ED] transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copied ? 'Brief Copied' : 'Copy Brief Summary'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="text-xs font-medium tracking-[0.14em] uppercase text-[#5D5952] hover:text-[#191815] transition-colors"
                  >
                    Edit or Submit Another Brief
                  </button>
                  <Link
                    to="/portfolio"
                    className="ml-auto text-xs font-semibold tracking-[0.15em] uppercase text-[#C4912C] hover:text-[#191815] transition-colors"
                  >
                    Explore Portfolio &rarr;
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-7 sm:p-10 bg-[#FCFBF8] border border-[#191815]/15 space-y-8"
              >
                <div className="flex items-center justify-between pb-5 border-b border-[#191815]/10">
                  <span className="font-serif text-2xl text-[#191815]">
                    Project Consultation Brief
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#C4912C]">
                    <Sparkles className="w-3.5 h-3.5" />
                    Complimentary Review
                  </span>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-4 bg-[#C4912C]/15 border border-[#C4912C] text-sm text-[#191815]"
                  >
                    {error}
                  </div>
                )}

                {/* 1. Contact Info */}
                <div className="space-y-4">
                  <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#5D5952]">
                    01 · Contact Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5 sm:col-span-2">
                      <span className="text-xs font-medium text-[#191815]">Full Name *</span>
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g., Claire Vance"
                        className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#191815]/15 text-sm text-[#191815] focus:outline-none focus:border-[#C4912C]"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-[#191815]">Email Address *</span>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="claire@example.com"
                        className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#191815]/15 text-sm text-[#191815] focus:outline-none focus:border-[#C4912C]"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-[#191815]">
                        Phone Number (Optional)
                      </span>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (415) 000-0000"
                        className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#191815]/15 text-sm text-[#191815] focus:outline-none focus:border-[#C4912C]"
                      />
                    </label>
                  </div>
                </div>

                {/* 2. Property & Location */}
                <div className="space-y-4">
                  <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#5D5952]">
                    02 · Property Type &amp; Location
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-[#191815]">Type of Property</span>
                      <select
                        value={form.propertyType}
                        onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#191815]/15 text-sm text-[#191815] focus:outline-none focus:border-[#C4912C]"
                      >
                        {PROPERTY_TYPES.map((pt) => (
                          <option key={pt} value={pt}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-[#191815]">
                        Property Location *
                      </span>
                      <input
                        type="text"
                        required
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        placeholder="City & Neighborhood"
                        className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#191815]/15 text-sm text-[#191815] focus:outline-none focus:border-[#C4912C]"
                      />
                    </label>
                  </div>
                </div>

                {/* 3. Spaces to Design */}
                <div className="space-y-3">
                  <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#5D5952]">
                    03 · Space or Room to Be Designed *
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {TARGET_SPACES.map((space) => {
                      const selected = form.spaces.includes(space);
                      return (
                        <button
                          key={space}
                          type="button"
                          onClick={() => toggleSpace(space)}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs border transition-colors ${
                            selected
                              ? 'bg-[#191815] text-[#F6F3ED] border-[#191815]'
                              : 'bg-[#F6F3ED] text-[#5D5952] border-[#191815]/15 hover:border-[#C4912C] hover:text-[#191815]'
                          }`}
                        >
                          {selected && <Check className="w-3.5 h-3.5 text-[#D6A542]" />}
                          <span>{space}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Approximate Budget */}
                <div className="space-y-3">
                  <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#5D5952]">
                    04 · Approximate Project Budget
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {BUDGET_RANGES.map((range) => {
                      const selected = form.budget === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setForm({ ...form, budget: range })}
                          className={`p-3.5 text-left text-xs border transition-colors ${
                            selected
                              ? 'bg-[#191815] text-[#F6F3ED] border-[#191815]'
                              : 'bg-[#F6F3ED] text-[#191815] border-[#191815]/15 hover:border-[#C4912C]'
                          }`}
                        >
                          {range}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Preferred Consultation Method */}
                <div className="space-y-3">
                  <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#5D5952]">
                    05 · Preferred Consultation Method
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {CONSULTATION_METHODS.map((method) => {
                      const selected = form.consultationMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setForm({ ...form, consultationMethod: method.id })}
                          className={`p-4 text-left border transition-colors ${
                            selected
                              ? 'bg-[#191815] text-[#F6F3ED] border-[#C4912C]'
                              : 'bg-[#F6F3ED] text-[#191815] border-[#191815]/15 hover:border-[#C4912C]'
                          }`}
                        >
                          <div className="text-xs font-semibold">{method.id}</div>
                          <div
                            className={`text-[11px] mt-1 leading-relaxed ${
                              selected ? 'text-[#B8B2A6]' : 'text-[#5D5952]'
                            }`}
                          >
                            {method.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 6. Project Requirements */}
                <div className="space-y-2">
                  <label className="block space-y-1.5">
                    <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#5D5952]">
                      06 · Project Requirements &amp; Timeline
                    </span>
                    <textarea
                      rows={4}
                      value={form.requirements}
                      onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                      placeholder="Tell us about your architectural goals, target completion window, square footage, or any inspiration..."
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#191815]/15 text-sm text-[#191815] focus:outline-none focus:border-[#C4912C]"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-8 bg-[#191815] text-[#F6F3ED] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#C4912C] hover:text-[#161513] transition-colors duration-300"
                >
                  Submit Consultation Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
