import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, Clock, MapPin, Send, HelpCircle, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import Card from '../components/ui/Card';
import TextField from '../components/ui/TextField';
import Button from '../components/ui/Button';
import toast from '../components/ui/Toast';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const navigate = useNavigate();

  // Contact form input states
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  // UI state indicators
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});

  const liveRef = useRef<HTMLDivElement>(null);

  // ─── Input Validation ────────────────────────────────────────────────────────

  const validateField = (fieldName: string, value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      const labels: Record<string, string> = {
        name: 'Name',
        email: 'Email address',
        subject: 'Subject',
        message: 'Message',
      };
      return `${labels[fieldName]} is required.`;
    }
    if (fieldName === 'email' && !EMAIL_REGEX.test(trimmed)) {
      return 'Enter a valid email address.';
    }
    return '';
  };

  const handleBlur = (fieldName: string, value: string) => {
    const errorMsg = validateField(fieldName, value);
    setErrors(prev => ({ ...prev, [fieldName]: errorMsg || undefined }));
  };

  // ─── Simulated Submit Logic ──────────────────────────────────────────────────

  const onSubmitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Validate all fields
    const currentErrors: FormErrors = {};
    const nameErr = validateField('name', name);
    if (nameErr) currentErrors.name = nameErr;
    const emailErr = validateField('email', email);
    if (emailErr) currentErrors.email = emailErr;
    const subjectErr = validateField('subject', subject);
    if (subjectErr) currentErrors.subject = subjectErr;
    const messageErr = validateField('message', message);
    if (messageErr) currentErrors.message = messageErr;

    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      if (liveRef.current) {
        liveRef.current.textContent = `Submission blocked. Fix errors: ${Object.values(currentErrors).join(' ')}`;
      }
      return;
    }

    setSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError('');
    setErrors({});

    if (liveRef.current) {
      liveRef.current.textContent = 'Sending message... Please wait.';
    }

    try {
      // -------------------------------------------------------------------------
      // Simulated submission delay.
      // TODO: Replace this simulated promise with a real Axios call
      //       to /api/contact or support endpoint when built.
      // -------------------------------------------------------------------------
      await new Promise(resolve => setTimeout(resolve, 1500));

      setSubmitSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      toast.success('Inquiry submitted successfully.');
      if (liveRef.current) {
        liveRef.current.textContent = 'Inquiry submitted successfully. We will get back to you soon.';
      }
    } catch (error: any) {
      console.error('Contact submission error:', error);
      const errMsg = error.message || 'Failed to submit inquiry. Please try again.';
      setSubmitError(errMsg);
      toast.error(errMsg);
      if (liveRef.current) {
        liveRef.current.textContent = `Error: ${errMsg}`;
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="py-8 flex flex-col gap-12" aria-labelledby="contact-heading">
      {/* Screen reader live updates announcer */}
      <div ref={liveRef} role="status" aria-live="polite" className="sr-only" />

      {/* ─── Hero Section ────────────────────────────────────────────── */}
      <section className="text-center flex flex-col items-center gap-4 py-6 border-b border-base-ink/10" aria-label="Support Introduction">
        <SectionHeader
          id="contact-heading"
          title="Contact Us"
          aligned="center"
          showDivider={false}
        />
        <p className="font-sans text-sm md:text-base text-muted-ink max-w-2xl leading-relaxed">
          Have questions regarding order status, global shipping, sizing, or capsule collections? Get in touch with our team.
        </p>
      </section>

      {/* ─── Split Core Layout (2-Column Desktop, 1-Column Mobile) ────── */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16">
        
        {/* Left Column: Contact details & FAQ */}
        <aside className="md:col-span-5 flex flex-col gap-8" aria-label="Contact information and FAQs">
          
          {/* Business Details Panel */}
          <Card padding="sm" className="border border-base-ink/10 flex flex-col gap-4">
            <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">
              Support Details
            </h3>
            
            <div className="flex flex-col gap-4 text-xs font-sans">
              {/* Email Address */}
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-focal-accent shrink-0 stroke-[1.5] mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-base-ink uppercase tracking-wider text-[9px]">Email</span>
                  <span className="text-muted-ink">support@buyora.com</span>
                  <span className="text-[9px] text-muted-ink/50 italic">(Demo placeholder)</span>
                </div>
              </div>

              {/* Phone Number */}
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-focal-accent shrink-0 stroke-[1.5] mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-base-ink uppercase tracking-wider text-[9px]">Phone</span>
                  <span className="text-muted-ink">+1 (800) 555-0199</span>
                  <span className="text-[9px] text-muted-ink/50 italic">(Demo placeholder)</span>
                </div>
              </div>

              {/* Office Hours */}
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-focal-accent shrink-0 stroke-[1.5] mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-base-ink uppercase tracking-wider text-[9px]">Business Hours</span>
                  <span className="text-muted-ink">Mon – Fri: 9:00 AM – 6:00 PM EST</span>
                </div>
              </div>

              {/* Office Location */}
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-focal-accent shrink-0 stroke-[1.5] mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-base-ink uppercase tracking-wider text-[9px]">Location</span>
                  <span className="text-muted-ink leading-relaxed">
                    100 Editorial Way, Suite 400<br />
                    New York, NY 10001
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick FAQ Accordion */}
          <Card padding="sm" className="border border-base-ink/10 flex flex-col gap-4">
            <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">
              Common Questions
            </h3>
            
            <div className="flex flex-col gap-3 font-sans text-xs">
              
              <details className="group border-b border-base-ink/5 pb-2.5 outline-none cursor-pointer">
                <summary className="font-semibold text-base-ink flex items-center justify-between list-none focus-visible:ring-2 focus-visible:ring-focal-accent rounded pr-1">
                  <span>How long does shipping take?</span>
                  <span className="text-muted-ink font-mono text-[10px] tracking-widest group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-ink mt-2 leading-relaxed text-[11px] pr-2">
                  All catalog orders are dispatched via standard delivery to arrive within 3–5 business days. Transit details are emailed instantly.
                </p>
              </details>

              <details className="group border-b border-base-ink/5 pb-2.5 outline-none cursor-pointer">
                <summary className="font-semibold text-base-ink flex items-center justify-between list-none focus-visible:ring-2 focus-visible:ring-focal-accent rounded pr-1">
                  <span>What is your return policy?</span>
                  <span className="text-muted-ink font-mono text-[10px] tracking-widest group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-ink mt-2 leading-relaxed text-[11px] pr-2">
                  We accept returns on all unused wardrobe pieces within 30 days of purchase. Pre-paid shipping return labels are provided automatically.
                </p>
              </details>

              <details className="group outline-none cursor-pointer">
                <summary className="font-semibold text-base-ink flex items-center justify-between list-none focus-visible:ring-2 focus-visible:ring-focal-accent rounded pr-1">
                  <span>Are payments SSL secure?</span>
                  <span className="text-muted-ink font-mono text-[10px] tracking-widest group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-muted-ink mt-2 leading-relaxed text-[11px] pr-2">
                  Yes. All checkout routes are secured using industry-standard 256-bit SSL encryption. Payment runs via Stripe or Razorpay.
                </p>
              </details>

            </div>
          </Card>
        </aside>

        {/* Right Column: Inquiry Form Card */}
        <section className="md:col-span-7" aria-label="Inquiry submission form">
          <Card padding="md" className="border border-base-ink/10 shadow-sm flex flex-col gap-5">
            <h3 className="font-sans text-[10px] font-bold uppercase tracking-widest text-base-ink">
              Send us a Message
            </h3>

            {/* Inline success feedback */}
            {submitSuccess && (
              <div className="flex items-start gap-2.5 p-3 bg-green-50 border border-green-200 rounded-sm text-green-700 font-sans text-xs">
                <CheckCircle className="h-4 w-4 shrink-0 mt-0.5 text-green-600" />
                <span>Thank you! Your inquiry was sent successfully. We will respond within 24 business hours.</span>
              </div>
            )}

            {/* Inline error feedback */}
            {submitError && (
              <div className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-sm text-red-700 font-sans text-xs">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={onSubmitHandler} className="flex flex-col gap-4.5" noValidate>
              
              {/* Name */}
              <TextField
                label="Full Name"
                name="name"
                value={name}
                onChange={e => {
                  setName(e.target.value);
                  setErrors(prev => ({ ...prev, name: undefined }));
                }}
                onBlur={() => handleBlur('name', name)}
                error={errors.name}
                disabled={submitting}
                autoComplete="name"
                required
              />

              {/* Email */}
              <TextField
                label="Email Address"
                name="email"
                type="email"
                value={email}
                onChange={e => {
                  setEmail(e.target.value);
                  setErrors(prev => ({ ...prev, email: undefined }));
                }}
                onBlur={() => handleBlur('email', email)}
                error={errors.email}
                disabled={submitting}
                autoComplete="email"
                required
              />

              {/* Subject */}
              <TextField
                label="Subject"
                name="subject"
                value={subject}
                onChange={e => {
                  setSubject(e.target.value);
                  setErrors(prev => ({ ...prev, subject: undefined }));
                }}
                onBlur={() => handleBlur('subject', subject)}
                error={errors.subject}
                disabled={submitting}
                required
              />

              {/* Message Textarea */}
              <div className="flex flex-col gap-1.5 w-full">
                <label
                  htmlFor="inquiry-message"
                  className="font-sans text-xs font-semibold uppercase tracking-wider text-base-ink"
                >
                  Message
                </label>
                
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={e => {
                    setMessage(e.target.value);
                    setErrors(prev => ({ ...prev, message: undefined }));
                  }}
                  onBlur={() => handleBlur('message', message)}
                  disabled={submitting}
                  className={`w-full font-sans text-sm px-4 py-2.5 bg-surface-light border ${
                    errors.message ? 'border-red-500 focus-visible:ring-red-500' : 'border-base-ink/10 focus-visible:ring-focal-accent'
                  } text-base-ink transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] placeholder:text-muted-ink rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                  placeholder="Describe your inquiry details..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  required
                />
                
                {errors.message && (
                  <p
                    id="message-error"
                    className="font-sans text-[11px] text-red-600 leading-normal font-medium"
                    role="alert"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit CTA */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={submitting}
                isLoading={submitting}
                rightIcon={<Send className="h-4 w-4 stroke-[1.8]" />}
                className="w-full mt-2 font-semibold"
              >
                Send Message
              </Button>

            </form>
          </Card>
        </section>
      </div>

      {/* ─── Footer CTA Box ─────────────────────────────────────────── */}
      <section className="text-center py-8 flex flex-col items-center gap-4 border-t border-base-ink/10" aria-label="Browse clothing catalog">
        <h3 className="font-display text-lg font-semibold text-base-ink uppercase tracking-wide">
          Continue Your Shopping
        </h3>
        <p className="font-sans text-xs text-muted-ink max-w-md leading-relaxed mb-2">
          Return to our curated capsule listings and add structural wardrobe separates to your drawer today.
        </p>
        
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate('/collection')}
          rightIcon={<ArrowRight className="h-4 w-4 stroke-[1.8]" />}
          className="font-semibold px-8"
        >
          Browse Collections
        </Button>
      </section>

    </main>
  );
}
