import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileText, Upload, X } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { Link } from '../../lib/router';

interface EnquiryTerminalSectionProps {
  initialService?: string;
  compactHeader?: boolean;
}

interface FormState {
  service: string;
  materialDescription: string;
  approximateLoad: string;
  projectLocation: string;
  siteAccess: string;
  expectedDate: string;
  additionalRequirements: string;
  name: string;
  companyName: string;
  phone: string;
  email: string;
  message: string;
  privacyConsent: boolean;
}

interface AttachedFile {
  id: string;
  name: string;
  sizeLabel: string;
  category: string;
}

export function EnquiryTerminalSection({
  initialService = '',
  compactHeader = false,
}: EnquiryTerminalSectionProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<AttachedFile[]>([]);
  const [uploadCategory, setUploadCategory] = useState<string>('Site photographs');

  const [form, setForm] = useState<FormState>({
    service: initialService || '',
    materialDescription: '',
    approximateLoad: '',
    projectLocation: '',
    siteAccess: '',
    expectedDate: '',
    additionalRequirements: '',
    name: '',
    companyName: '',
    phone: '',
    email: '',
    message: '',
    privacyConsent: false,
  });

  useEffect(() => {
    if (initialService) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (!selected || selected.length === 0) return;

    const added: AttachedFile[] = Array.from(selected).map((file, idx) => ({
      id: `${Date.now()}-${idx}`,
      name: file.name,
      sizeLabel:
        file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`,
      category: uploadCategory,
    }));

    setFiles((prev) => [...prev, ...added]);
    e.target.value = '';
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const validateStep = (targetStep: 1 | 2 | 3): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!form.service) {
        nextErrors.service = 'Please select the primary lifting service required for your project.';
      }
    }

    if (targetStep === 2) {
      if (!form.materialDescription.trim()) {
        nextErrors.materialDescription = 'Describe the material, structure, or machinery to be lifted.';
      }
      if (!form.projectLocation.trim()) {
        nextErrors.projectLocation = 'Enter the project city, facility, or site location.';
      }
    }

    if (targetStep === 3) {
      if (!form.name.trim()) {
        nextErrors.name = 'Please enter your full name.';
      }
      if (!form.phone.trim() || form.phone.trim().length < 7) {
        nextErrors.phone = 'Please provide a valid contact phone number.';
      }
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid work email address.';
      }
      if (!form.privacyConsent) {
        nextErrors.privacyConsent = 'Please confirm privacy consent to submit your enquiry.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep(1)) setStep(2);
    else if (step === 2 && validateStep(2)) setStep(3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    const code = `KVX-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const resetTerminal = () => {
    setSubmittedRef(null);
    setStep(1);
    setFiles([]);
    setErrors({});
    setForm({
      service: '',
      materialDescription: '',
      approximateLoad: '',
      projectLocation: '',
      siteAccess: '',
      expectedDate: '',
      additionalRequirements: '',
      name: '',
      companyName: '',
      phone: '',
      email: '',
      message: '',
      privacyConsent: false,
    });
  };

  const progressPercent = submittedRef ? 100 : step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <section
      id="enquiry-terminal"
      aria-labelledby="enquiry-terminal-heading"
      className="bg-black py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Header */}
        {!compactHeader && (
          <div className="grid grid-cols-1 items-end gap-6 border-b border-[#404040] pb-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[3px] w-10 bg-[#D6F1A7]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-[#D6F1A7]">
                  11 · INTERACTIVE PROJECT ENQUIRY TERMINAL
                </span>
              </div>
              <h2
                id="enquiry-terminal-heading"
                className="font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.025em] text-white sm:text-5xl lg:text-[54px]"
              >
                WHAT DOES YOUR NEXT PROJECT NEED TO MOVE?
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#A6A9A1]">
                Complete this structured 3-step project brief so our lifting coordinators can
                evaluate equipment requirements and respond accurately.
              </p>
            </div>
          </div>
        )}

        {/* Terminal Shell */}
        <div className={`${compactHeader ? '' : 'mt-10'} border border-[#404040] bg-[#0B0B0B]`}>
          {/* Progress Bar & Step Navigation Header */}
          <div className="border-b border-[#404040] p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6">
                {[
                  { num: 1 as const, label: '01 · Choose Your Service' },
                  { num: 2 as const, label: '02 · Project Information' },
                  { num: 3 as const, label: '03 · Contact & Uploads' },
                ].map((item) => {
                  const isCurrent = !submittedRef && step === item.num;
                  const isDone = Boolean(submittedRef) || step > item.num;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      disabled={Boolean(submittedRef) || item.num > step}
                      onClick={() => {
                        if (item.num < step) setStep(item.num);
                      }}
                      className={`font-mono text-xs tracking-wider transition-colors ${
                        isCurrent
                          ? 'font-semibold text-[#D6F1A7]'
                          : isDone
                            ? 'text-white hover:text-[#D6F1A7]'
                            : 'cursor-not-allowed text-[#404040]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-xs text-[#D6F1A7] tabular-nums">
                {progressPercent}% COMPLETE
              </span>
            </div>

            {/* Pale-Lime Segmented Progress Track */}
            <div className="mt-4 h-1.5 w-full bg-[#191919]">
              <div
                className="h-full bg-[#D6F1A7] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Submitted Confirmation State */}
          {submittedRef ? (
            <div className="p-8 sm:p-12">
              <div className="mx-auto max-w-2xl border border-[#D6F1A7] bg-[#202E07] p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center bg-[#D6F1A7] text-black">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs tracking-[0.14em] text-[#D6F1A7]">
                    ENQUIRY RECORDED · REF {submittedRef}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Your Project Lifting Brief Has Been Received.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EDF3E4] sm:text-base">
                  Thank you, {form.name}. Our coordination team has logged your requirement for{' '}
                  <strong className="text-[#D6F1A7]">{form.service}</strong> at{' '}
                  <strong className="text-white">{form.projectLocation}</strong> and will follow up
                  to review load geometry, site access, and equipment availability.
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-[#D6F1A7]/25 py-5 font-mono text-xs sm:grid-cols-2">
                  <div>
                    <dt className="text-[#A6A9A1]">SELECTED SERVICE</dt>
                    <dd className="mt-1 text-white">{form.service}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A6A9A1]">LOCATION</dt>
                    <dd className="mt-1 text-white">{form.projectLocation}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A6A9A1]">CONTACT EMAIL</dt>
                    <dd className="mt-1 text-white">{form.email}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A6A9A1]">ATTACHED DOCUMENTS</dt>
                    <dd className="mt-1 text-white tabular-nums">{files.length} file(s)</dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={resetTerminal}
                    className="inline-flex min-h-[46px] items-center gap-2 bg-[#D6F1A7] px-6 py-3 text-xs font-semibold text-black hover:bg-white"
                  >
                    Submit Another Project Brief
                  </button>
                  <Link
                    to="/services"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-white/50 px-6 py-3 text-xs font-semibold text-white hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-10">
              {/* STEP 01 – Choose Your Service */}
              {step === 1 && (
                <div>
                  <div className="mb-6">
                    <h3 className="font-display text-2xl font-bold text-white">
                      Step 01 — Choose Your Service
                    </h3>
                    <p className="mt-1 text-sm text-[#A6A9A1]">
                      Select the lifting or machinery movement discipline that best describes your
                      operation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {SERVICES.map((service) => {
                      const selected = form.service === service.enquiryLabel;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => updateField('service', service.enquiryLabel)}
                          aria-pressed={selected}
                          className={`flex min-h-[112px] flex-col justify-between border p-5 text-left transition-colors ${
                            selected
                              ? 'border-[#D6F1A7] bg-[#202E07] text-white'
                              : 'border-[#404040] bg-[#191919] text-[#E9EBE5] hover:border-[#D6F1A7]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`font-mono text-xs font-semibold tabular-nums ${
                                selected ? 'text-[#D6F1A7]' : 'text-[#A6A9A1]'
                              }`}
                            >
                              {service.number}
                            </span>
                            <span
                              className={`flex h-5 w-5 items-center justify-center border ${
                                selected
                                  ? 'border-[#D6F1A7] bg-[#D6F1A7] text-black'
                                  : 'border-[#404040]'
                              }`}
                            >
                              {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                            </span>
                          </div>
                          <span className="mt-4 font-display text-sm font-bold leading-snug">
                            {service.enquiryLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {errors.service && (
                    <p role="alert" className="mt-4 font-mono text-xs text-[#D6F1A7]">
                      Required: {errors.service}
                    </p>
                  )}

                  <div className="mt-8 flex justify-end border-t border-[#404040] pt-6">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#D6F1A7] px-7 py-3 text-sm font-semibold text-black transition-colors hover:bg-white"
                    >
                      <span>Continue to Project Information</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 02 – Project Information */}
              {step === 2 && (
                <div>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Step 02 — Project Information
                      </h3>
                      <p className="mt-1 text-sm text-[#A6A9A1]">
                        Provide available load, location, and access details so we can prepare a
                        practical assessment.
                      </p>
                    </div>
                    <span className="bg-[#202E07] px-3 py-1.5 font-mono text-xs text-[#D6F1A7]">
                      SERVICE: {form.service}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="md:col-span-2">
                      <label
                        htmlFor="eq-material"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        MATERIAL OR MACHINERY DESCRIPTION *
                      </label>
                      <textarea
                        id="eq-material"
                        rows={3}
                        value={form.materialDescription}
                        onChange={(e) => updateField('materialDescription', e.target.value)}
                        placeholder="e.g., Precast concrete wall panels, CNC machining centre, rooftop chiller unit, or structural steel girders..."
                        className="mt-2 w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black placeholder:text-[#404040]/70 focus:border-[#D6F1A7] focus:outline-none"
                      />
                      {errors.materialDescription && (
                        <p role="alert" className="mt-1.5 font-mono text-xs text-[#D6F1A7]">
                          {errors.materialDescription}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="eq-load"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        APPROXIMATE LOAD INFORMATION (WEIGHT / DIMENSIONS)
                      </label>
                      <input
                        id="eq-load"
                        type="text"
                        value={form.approximateLoad}
                        onChange={(e) => updateField('approximateLoad', e.target.value)}
                        placeholder="e.g., Approx. weight, length x width x height, or lift height"
                        className="mt-2 min-h-[46px] w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black placeholder:text-[#404040]/70 focus:border-[#D6F1A7] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="eq-location"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        PROJECT LOCATION *
                      </label>
                      <input
                        id="eq-location"
                        type="text"
                        value={form.projectLocation}
                        onChange={(e) => updateField('projectLocation', e.target.value)}
                        placeholder="Site address, industrial park, or city"
                        className="mt-2 min-h-[46px] w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black placeholder:text-[#404040]/70 focus:border-[#D6F1A7] focus:outline-none"
                      />
                      {errors.projectLocation && (
                        <p role="alert" className="mt-1.5 font-mono text-xs text-[#D6F1A7]">
                          {errors.projectLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="eq-access"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        SITE ACCESS DETAILS
                      </label>
                      <input
                        id="eq-access"
                        type="text"
                        value={form.siteAccess}
                        onChange={(e) => updateField('siteAccess', e.target.value)}
                        placeholder="Gate widths, indoor headroom, overhead wires, surface type"
                        className="mt-2 min-h-[46px] w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black placeholder:text-[#404040]/70 focus:border-[#D6F1A7] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="eq-date"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        EXPECTED PROJECT DATE
                      </label>
                      <input
                        id="eq-date"
                        type="date"
                        value={form.expectedDate}
                        onChange={(e) => updateField('expectedDate', e.target.value)}
                        className="mt-2 min-h-[46px] w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black focus:border-[#D6F1A7] focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="eq-requirements"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        ADDITIONAL PROJECT REQUIREMENTS
                      </label>
                      <textarea
                        id="eq-requirements"
                        rows={2}
                        value={form.additionalRequirements}
                        onChange={(e) => updateField('additionalRequirements', e.target.value)}
                        placeholder="Night/weekend window, spreader bar needed, multi-day scheduling, or site induction notes"
                        className="mt-2 w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black placeholder:text-[#404040]/70 focus:border-[#D6F1A7] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#404040] pt-6">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex min-h-[46px] items-center gap-2 border border-[#404040] px-5 py-3 text-xs font-semibold text-white hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back to Service Selection</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#D6F1A7] px-7 py-3 text-sm font-semibold text-black transition-colors hover:bg-white"
                    >
                      <span>Continue to Contact &amp; Uploads</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 03 – Contact Information & Optional Document Uploads */}
              {step === 3 && (
                <div>
                  <div className="mb-6">
                    <h3 className="font-display text-2xl font-bold text-white">
                      Step 03 — Contact Information &amp; Supporting Files
                    </h3>
                    <p className="mt-1 text-sm text-[#A6A9A1]">
                      Enter your contact details and optionally attach site photographs, machinery
                      photos, or engineering drawings.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="eq-name"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        FULL NAME *
                      </label>
                      <input
                        id="eq-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="Your name"
                        className="mt-2 min-h-[46px] w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black placeholder:text-[#404040]/70 focus:border-[#D6F1A7] focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 font-mono text-xs text-[#D6F1A7]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="eq-company"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        COMPANY NAME
                      </label>
                      <input
                        id="eq-company"
                        type="text"
                        value={form.companyName}
                        onChange={(e) => updateField('companyName', e.target.value)}
                        placeholder="Organisation or contractor name"
                        className="mt-2 min-h-[46px] w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black placeholder:text-[#404040]/70 focus:border-[#D6F1A7] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="eq-phone"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        PHONE NUMBER *
                      </label>
                      <input
                        id="eq-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+1 (000) 000-0000"
                        className="mt-2 min-h-[46px] w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black placeholder:text-[#404040]/70 focus:border-[#D6F1A7] focus:outline-none"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 font-mono text-xs text-[#D6F1A7]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="eq-email"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        EMAIL ADDRESS *
                      </label>
                      <input
                        id="eq-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@company.com"
                        className="mt-2 min-h-[46px] w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black placeholder:text-[#404040]/70 focus:border-[#D6F1A7] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 font-mono text-xs text-[#D6F1A7]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="eq-message"
                        className="block font-mono text-xs tracking-wider text-[#E9EBE5]"
                      >
                        ADDITIONAL MESSAGE
                      </label>
                      <textarea
                        id="eq-message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        placeholder="Preferred callback window, site contact name, or extra project notes..."
                        className="mt-2 w-full border border-[#404040] bg-white px-4 py-3 text-sm text-black placeholder:text-[#404040]/70 focus:border-[#D6F1A7] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Optional Document / Photo Upload Zone */}
                  <div className="mt-8 border border-[#404040] bg-[#141414] p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#D6F1A7]">
                          OPTIONAL PROJECT UPLOADS
                        </p>
                        <p className="mt-1 text-xs text-[#A6A9A1]">
                          Attach site photographs, machinery photographs, project drawings, or
                          supporting documents.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'Site photographs',
                          'Machinery photographs',
                          'Project drawings',
                          'Supporting documents',
                        ].map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setUploadCategory(cat)}
                            className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                              uploadCategory === cat
                                ? 'border-[#D6F1A7] bg-[#202E07] text-[#D6F1A7]'
                                : 'border-[#404040] bg-black text-[#A6A9A1] hover:text-white'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="mt-4 flex min-h-[84px] cursor-pointer flex-col items-center justify-center border border-dashed border-[#404040] bg-black px-4 py-5 text-center transition-colors hover:border-[#D6F1A7]">
                      <Upload className="h-5 w-5 text-[#D6F1A7]" aria-hidden="true" />
                      <span className="mt-2 text-xs font-medium text-white">
                        Select files to attach as <span className="text-[#D6F1A7]">{uploadCategory}</span>
                      </span>
                      <span className="mt-1 font-mono text-[10px] text-[#A6A9A1]">
                        JPG, PNG, PDF, DWG, or DOCX
                      </span>
                      <input
                        type="file"
                        multiple
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>

                    {files.length > 0 && (
                      <ul className="mt-4 divide-y divide-[#404040] border-t border-[#404040]">
                        {files.map((file) => (
                          <li
                            key={file.id}
                            className="flex items-center justify-between gap-3 py-2.5 text-xs"
                          >
                            <div className="flex items-center gap-2.5 truncate">
                              <FileText className="h-4 w-4 shrink-0 text-[#D6F1A7]" aria-hidden="true" />
                              <span className="truncate text-white">{file.name}</span>
                              <span className="shrink-0 font-mono text-[10px] text-[#A6A9A1]">
                                {file.category} · {file.sizeLabel}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(file.id)}
                              aria-label={`Remove ${file.name}`}
                              className="p-1 text-[#A6A9A1] hover:text-[#D6F1A7]"
                            >
                              <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Privacy Consent */}
                  <div className="mt-6">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={form.privacyConsent}
                        onChange={(e) => updateField('privacyConsent', e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#D6F1A7]"
                      />
                      <span className="text-xs leading-relaxed text-[#E9EBE5]">
                        I agree that the submitted project and contact details may be used to
                        evaluate my crane rental enquiry and coordinate a response, in accordance
                        with the{' '}
                        <Link to="/privacy-policy" className="text-[#D6F1A7] underline">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p role="alert" className="mt-2 font-mono text-xs text-[#D6F1A7]">
                        {errors.privacyConsent}
                      </p>
                    )}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#404040] pt-6">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex min-h-[46px] items-center gap-2 border border-[#404040] px-5 py-3 text-xs font-semibold text-white hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Back to Project Details</span>
                    </button>
                    <button
                      type="submit"
                      className="inline-flex min-h-[50px] items-center gap-2.5 bg-[#D6F1A7] px-8 py-3.5 text-sm font-bold text-black transition-colors hover:bg-white"
                    >
                      <span>Submit Project Enquiry</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
