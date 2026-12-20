import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, AlertCircle } from 'lucide-react';
import { COMPANY } from '../data/kcnData';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  projectLocation: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  projectType: '',
  projectLocation: '',
  description: '',
};

const PROJECT_TYPES = [
  'Commercial Concrete Slab / Warehouse',
  'Industrial Hardstand / Car Park',
  'Waffle Pod Slab / Footings / Basement',
  'Formwork / Steel Fixing / Screeding',
  'Exposed Aggregate / Driveway / Paving',
  'Kerb & Channel / Crossovers / Stairs & Ramps',
  'Other Concrete Works',
];

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSubmission, setValidatedSubmission] = useState(false);
  const [copied, setCopied] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter a contact phone number.';
    } else if (form.phone.replace(/[^\d]/g, '').length < 8) {
      next.phone = 'Please enter a valid Australian phone number.';
    }
    if (!form.projectType) next.projectType = 'Please select a project type.';
    if (!form.projectLocation.trim()) {
      next.projectLocation = 'Please enter the suburb or project location.';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      next.description = 'Please provide a brief description of your concrete scope.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setValidatedSubmission(true);
    }
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (validatedSubmission) {
      setValidatedSubmission(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Quote Inquiry — ${form.projectType} (${form.projectLocation})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.fullName}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone}`,
        `Project Type: ${form.projectType}`,
        `Project Location: ${form.projectLocation}`,
        '',
        'Project Description:',
        form.description,
      ].join('\n')
    );
    return `${COMPANY.primaryContact.emailHref}?subject=${subject}&body=${body}`;
  };

  const handleCopySummary = async () => {
    const summary = [
      `To: ${COMPANY.primaryContact.email}`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Project Type: ${form.projectType}`,
      `Project Location: ${form.projectLocation}`,
      `Description: ${form.description}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  const focusForm = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="contact"
      className="relative bg-[#202326] text-white py-14 sm:py-24 md:py-32 lg:py-36 border-t border-white/10 bg-architectural-grid overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-12">
          {/* Left: Direct Contact & Strong Typography */}
          <div className="reveal-in-left lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="inline-block h-2 w-2 bg-[#1D70B6]" />
                <span className="section-label text-white/80">CONTACT &amp; QUOTES</span>
              </div>

              <h2 className="font-display text-[1.75rem] leading-[1.08] font-bold tracking-[-0.035em] text-white sm:text-5xl sm:leading-[0.98] xl:text-[3.75rem]">
                LET&apos;S BUILD
                <span className="block text-[#3BA1F2]">SOMETHING SOLID.</span>
              </h2>

              <p className="mt-4 sm:mt-6 max-w-md text-sm sm:text-base leading-relaxed text-white/75">
                Have a commercial or domestic concrete project in mind? Get in touch with KCN
                Concrete Group to discuss your requirements.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <button
                  type="button"
                  onClick={focusForm}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-b from-[#2580CC] to-[#165A94] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_18px_rgba(29,112,182,0.28)] transition-all hover:from-[#2C8CE0] hover:to-[#1D70B6] cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href={COMPANY.primaryContact.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 border border-white/25 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white/5"
                >
                  <Phone className="h-4 w-4 text-[#3BA1F2]" />
                  <span>Call {COMPANY.primaryContact.name}</span>
                </a>
              </div>
            </div>

            {/* Direct Contact Directory */}
            <div className="border-t border-white/12 pt-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777C80]">
                    Primary Contact — {COMPANY.primaryContact.name}
                  </span>
                  <a
                    href={COMPANY.primaryContact.phoneHref}
                    className="mt-1.5 flex items-center gap-2 font-display text-xl font-semibold text-white transition-colors hover:text-[#3BA1F2]"
                  >
                    <Phone className="h-4 w-4 text-[#3BA1F2]" />
                    <span>{COMPANY.primaryContact.phoneDisplay}</span>
                  </a>
                </div>

                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777C80]">
                    Additional Contact — {COMPANY.additionalContact.name}
                  </span>
                  <a
                    href={COMPANY.additionalContact.phoneHref}
                    className="mt-1.5 flex items-center gap-2 font-display text-xl font-semibold text-white transition-colors hover:text-[#3BA1F2]"
                  >
                    <Phone className="h-4 w-4 text-[#3BA1F2]" />
                    <span>{COMPANY.additionalContact.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777C80]">
                  Email Direct
                </span>
                <a
                  href={COMPANY.primaryContact.emailHref}
                  className="mt-1.5 flex items-center gap-2.5 font-display text-lg font-medium text-white transition-colors hover:text-[#3BA1F2] break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#3BA1F2]" />
                  <span>{COMPANY.primaryContact.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Structured Project Inquiry Form */}
          <div className="reveal-in-right lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-white/12 bg-[#353A3E]/45 p-5 sm:p-10 backdrop-blur-sm"
            >
              <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <span className="section-label text-[#3BA1F2]">Project Inquiry</span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    Request a Project Quote
                  </h3>
                </div>
                <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.16em] text-[#777C80]">
                  Melbourne, VIC
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80"
                  >
                    Full Name <span className="text-[#3BA1F2]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-white/15 bg-[#202326] px-4 py-3.5 text-sm text-white placeholder-[#777C80] transition-colors focus:border-[#1D70B6] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#3BA1F2]">{errors.fullName}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80"
                  >
                    Email Address <span className="text-[#3BA1F2]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="you@company.com.au"
                    className="w-full border border-white/15 bg-[#202326] px-4 py-3.5 text-sm text-white placeholder-[#777C80] transition-colors focus:border-[#1D70B6] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#3BA1F2]">{errors.email}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80"
                  >
                    Phone Number <span className="text-[#3BA1F2]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="0400 000 000"
                    className="w-full border border-white/15 bg-[#202326] px-4 py-3.5 text-sm text-white placeholder-[#777C80] transition-colors focus:border-[#1D70B6] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#3BA1F2]">{errors.phone}</p>
                  )}
                </div>

                {/* Project Location */}
                <div>
                  <label
                    htmlFor="projectLocation"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80"
                  >
                    Project Location <span className="text-[#3BA1F2]">*</span>
                  </label>
                  <input
                    id="projectLocation"
                    name="projectLocation"
                    type="text"
                    value={form.projectLocation}
                    onChange={(e) => handleFieldChange('projectLocation', e.target.value)}
                    placeholder="e.g. Dandenong, Hampton Park, Sorrento"
                    className="w-full border border-white/15 bg-[#202326] px-4 py-3.5 text-sm text-white placeholder-[#777C80] transition-colors focus:border-[#1D70B6] focus:outline-none"
                  />
                  {errors.projectLocation && (
                    <p className="mt-1.5 text-xs text-[#3BA1F2]">{errors.projectLocation}</p>
                  )}
                </div>

                {/* Project Type */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="projectType"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80"
                  >
                    Project Type <span className="text-[#3BA1F2]">*</span>
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={(e) => handleFieldChange('projectType', e.target.value)}
                    className="w-full border border-white/15 bg-[#202326] px-4 py-3.5 text-sm text-white transition-colors focus:border-[#1D70B6] focus:outline-none"
                  >
                    <option value="">Select concrete scope...</option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-1.5 text-xs text-[#3BA1F2]">{errors.projectType}</p>
                  )}
                </div>

                {/* Brief Project Description */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="description"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80"
                  >
                    Brief Project Description <span className="text-[#3BA1F2]">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    value={form.description}
                    onChange={(e) => handleFieldChange('description', e.target.value)}
                    placeholder="Outline approximate area, finish preference, or site access details..."
                    className="w-full resize-none border border-white/15 bg-[#202326] px-4 py-3.5 text-sm text-white placeholder-[#777C80] transition-colors focus:border-[#1D70B6] focus:outline-none"
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-[#3BA1F2]">{errors.description}</p>
                  )}
                </div>
              </div>

              {/* Honest Backend Integration Notice & Actionable Fallback */}
              {validatedSubmission && (
                <div
                  role="status"
                  className="mt-6 border border-[#1D70B6]/60 bg-[#202326] p-5 text-sm"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#3BA1F2]" />
                    <div className="space-y-3">
                      <p className="font-semibold text-white">
                        Inquiry details validated — backend form service required for automated
                        delivery.
                      </p>
                      <p className="text-xs leading-relaxed text-white/75">
                        This static website concept does not have a live backend form endpoint
                        connected yet. You can send your pre-filled inquiry directly via your email
                        client or copy the summary below.
                      </p>
                      <div className="flex flex-wrap gap-3 pt-1">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#1D70B6] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#165A94]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Send via Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#3BA1F2]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Inquiry</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#777C80]">
                  Or call Jake directly on{' '}
                  <a
                    href={COMPANY.primaryContact.phoneHref}
                    className="text-white underline decoration-[#1D70B6] underline-offset-4 hover:text-[#3BA1F2]"
                  >
                    {COMPANY.primaryContact.phoneDisplay}
                  </a>
                  .
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#2580CC] to-[#165A94] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_6px_18px_rgba(29,112,182,0.28)] transition-all hover:from-[#2C8CE0] hover:to-[#1D70B6] cursor-pointer"
                >
                  <span>Submit Inquiry</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
