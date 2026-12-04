import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { validateNewsletterEmail } from '../utils/discovery';

export function NewsletterSection() {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>();
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [feedback, setFeedback] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === 'success') {
      return;
    }

    const validation = validateNewsletterEmail(email);

    if (!validation.valid) {
      setStatus('error');
      setFeedback(validation.error ?? 'Please enter a valid email address.');
      return;
    }

    const cleanedEmail = email.trim();
    setSubscribedEmail(cleanedEmail);
    setStatus('success');
    setFeedback('Thank you for subscribing! Your next adventure starts here.');
    setEmail('');
  };

  const handleReset = () => {
    setSubscribedEmail(null);
    setStatus('idle');
    setFeedback('');
    setEmail('');
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
  };

  return (
    <section
      ref={sectionRef}
      id="newsletter"
      className={`mx-auto max-w-[1280px] scroll-mt-16 px-5 pb-20 pt-6 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] md:scroll-mt-[72px] md:px-8 md:pb-24 lg:px-16 lg:pb-28 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-95'
      }`}
    >
      <div className="relative overflow-hidden rounded-[20px] border border-[#A0B69D]/20 bg-[#173D32] px-6 py-12 text-[#FFFFFF] md:px-12 md:py-16 lg:px-16">
        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E98B55]">
              Seasonal Dispatch
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#FFFFFF] md:text-4xl">
              Your Next Adventure Starts Here.
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-[#A0B69D]">
              Get beautiful destinations, travel inspiration and fresh ideas
              delivered to your inbox.
            </p>
          </div>

          <div className="lg:col-span-6">
            {status === 'success' ? (
              <div
                aria-live="polite"
                className="animate-filter-fade rounded-[18px] border border-[#A0B69D]/30 bg-[#102C25]/70 p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#E98B55]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#FFFFFF]">
                      {feedback}
                    </p>
                    {subscribedEmail && (
                      <p className="mt-1 text-xs text-[#A0B69D]">
                        Preview confirmation for {subscribedEmail}.
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-3 text-xs font-semibold text-[#E98B55] underline underline-offset-4 hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B55]"
                    >
                      Try a different email
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <Mail
                      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A0B69D]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <input
                      ref={inputRef}
                      id="newsletter-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') {
                          setStatus('idle');
                          setFeedback('');
                        }
                      }}
                      placeholder="Enter your email address"
                      aria-invalid={status === 'error'}
                      aria-describedby="newsletter-feedback"
                      className="h-12 w-full rounded-full border border-[#A0B69D]/35 bg-[#102C25]/80 pl-11 pr-4 text-sm text-[#FFFFFF] placeholder:text-[#A0B69D]/80 transition-colors focus:border-[#E98B55] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E98B55]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#E98B55] px-7 py-3 text-sm font-semibold text-[#102C25] transition-all duration-150 hover:bg-[#f19b68] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                  >
                    Subscribe
                  </button>
                </div>

                {/* Validation & Feedback Area */}
                <div id="newsletter-feedback" aria-live="polite" className="min-h-[22px]">
                  {status === 'error' ? (
                    <p className="text-xs font-medium text-[#ffb48f]" role="alert">
                      {feedback}
                    </p>
                  ) : (
                    <p className="text-xs text-[#A0B69D]/85">
                      Twice a month. Curated destinations only—never spam,
                      interactive preview.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
