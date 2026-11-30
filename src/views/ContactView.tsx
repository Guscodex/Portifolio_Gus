import React, { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'motion/react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  LogOut,
  Mail,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CONTACT_CONFIG, isEmailJsConfigured } from '../config/contactConfig';
import { PROFILE } from '../data/portfolioData';
import { getLocalizedServices } from '../data/localizedContent';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHero, StatusText, type NavigateFn } from '../components/SharedUI';
import { GoogleSignInButton } from '../components/GoogleSignInButton';
import { EDITORIAL_EASE, RevealBlock } from '../components/MotionPrimitives';
import {
  getGmailAccessToken,
  initGmailAuth,
  sendContactEmailViaGmail,
  signInWithGoogleForGmail,
  signOutGmail,
} from '../services/gmailService';

const STORAGE_DRAFT_KEY = 'gvs:v2:contactDraft';
const STORAGE_LAST_SENT_KEY = 'gvs:v2:contactLastSent';

type FormState = 'idle' | 'validating' | 'sending' | 'success' | 'error';

interface PendingGmailDispatch {
  subject: string;
  body: string;
  replyTo: string;
  mailto: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactView({
  prefillServiceId,
  onNavigate,
}: {
  prefillServiceId?: string | null;
  onNavigate: NavigateFn;
}) {
  const { lang, dict } = useLanguage();
  const services = getLocalizedServices(lang);
  const contactTypes = dict.contact.types;
  const emailJsReady = isEmailJsConfigured();

  // Google / Gmail OAuth state (token kept strictly in memory)
  const [gmailUser, setGmailUser] = useState<User | null>(null);
  const [gmailToken, setGmailToken] = useState<string | null>(() => getGmailAccessToken());
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [pendingGmailSend, setPendingGmailSend] = useState<PendingGmailDispatch | null>(null);

  const isGmailConnected = Boolean(gmailUser && gmailToken);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [contactTypeIdx, setContactTypeIdx] = useState(0);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  // Anti-spam honeypot (invisible to humans)
  const [honeypot, setHoneypot] = useState('');

  const [formState, setFormState] = useState<FormState>('idle');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const [fallbackMailto, setFallbackMailto] = useState<{
    subject: string;
    body: string;
    mailto: string;
  } | null>(null);

  // Initialize Firebase Auth listener for Gmail OAuth state
  useEffect(() => {
    const unsubscribe = initGmailAuth(
      (user, token) => {
        setGmailUser(user);
        setGmailToken(token);
      },
      () => {
        setGmailUser(null);
        setGmailToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  // Close confirmation modal on Escape when not actively sending
  useEffect(() => {
    if (!pendingGmailSend || formState === 'sending') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPendingGmailSend(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingGmailSend, formState]);

  // Restore draft or prefill from clicked service/UX-UI CTA
  useEffect(() => {
    if (prefillServiceId) {
      if (prefillServiceId === 'ux-ui-design') {
        setContactTypeIdx(1); // UX/UI Design
        setSubject(
          lang === 'en' ? 'UX/UI Design & Product Strategy' : 'UX/UI Design e Estratégia de Produto'
        );
        return;
      }
      const svc = services.find((s) => s.id === prefillServiceId);
      if (svc) {
        if (svc.id === 'funding-strategy') setContactTypeIdx(3);
        else if (svc.id === 'cpsi-advisory' || svc.id === 'public-innovation') setContactTypeIdx(4);
        else if (svc.id === 'business-development' || svc.id === 'market-intelligence')
          setContactTypeIdx(5);
        else if (svc.id === 'project-structuring' || svc.id === 'portfolio-management')
          setContactTypeIdx(2);
        else setContactTypeIdx(0);
        setSubject(svc.title);
        return;
      }
    }

    try {
      const raw = localStorage.getItem(STORAGE_DRAFT_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d.name) setName(d.name);
      if (d.email) setEmail(d.email);
      if (d.org) setOrg(d.org);
      if (typeof d.contactTypeIdx === 'number') setContactTypeIdx(d.contactTypeIdx);
      if (d.subject) setSubject(d.subject);
      if (d.message) setMessage(d.message);
    } catch {
      // ignore storage errors
    }
  }, [prefillServiceId, lang]);

  // Persist local draft
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_DRAFT_KEY,
        JSON.stringify({ name, email, org, contactTypeIdx, subject, message })
      );
    } catch {
      // ignore
    }
  }, [name, email, org, contactTypeIdx, subject, message]);

  const handleGoogleSignIn = async () => {
    setIsLoggingIn(true);
    setAuthError(null);
    try {
      const result = await signInWithGoogleForGmail();
      setGmailUser(result.user);
      setGmailToken(result.accessToken);
      if (!name.trim() && result.user.displayName) {
        setName(result.user.displayName);
      }
      if (!email.trim() && result.user.email) {
        setEmail(result.user.email);
      }
      setFallbackMailto(null);
    } catch {
      setAuthError(dict.contact.gmailAuthError);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleSignOut = async () => {
    await signOutGmail();
    setGmailUser(null);
    setGmailToken(null);
    setPendingGmailSend(null);
  };

  const copyDirectEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.DESTINATION_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // noop
    }
  };

  const buildMailtoPackage = () => {
    const selectedType = contactTypes[contactTypeIdx] || contactTypes[0];
    const fullSubject = `[${selectedType}] ${subject.trim()}`;
    const sentAt = new Date().toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR');
    const lines = [
      message.trim(),
      '',
      '---',
      `${dict.contact.fieldName}: ${name.trim()}`,
      `${dict.contact.fieldEmail}: ${email.trim()}`,
      org.trim() ? `${dict.contact.fieldOrg}: ${org.trim()}` : null,
      `${dict.contact.fieldType}: ${selectedType}`,
      `Data: ${sentAt}`,
    ].filter(Boolean);
    const fullBody = lines.join('\n');
    const mailto = `mailto:${CONTACT_CONFIG.DESTINATION_EMAIL}?subject=${encodeURIComponent(
      fullSubject
    )}&body=${encodeURIComponent(fullBody)}`;
    return { subject: fullSubject, body: fullBody, mailto, selectedType, sentAt };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('validating');
    setStatusFeedback(null);
    setFallbackMailto(null);
    setAuthError(null);

    // 1. Honeypot spam protection
    if (honeypot.trim().length > 0) {
      setFormState('error');
      setStatusFeedback(dict.contact.validation.spamBlocked);
      return;
    }

    // 2. Client-side field validation
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = dict.contact.validation.nameRequired;
    if (!EMAIL_RE.test(email.trim())) errs.email = dict.contact.validation.emailRequired;
    if (subject.trim().length < 2) errs.subject = dict.contact.validation.subjectRequired;
    if (message.trim().length < 15) errs.message = dict.contact.validation.messageRequired;

    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setFormState('error');
      return;
    }

    // 3. Client-side rate limit check (enforced for live Gmail or EmailJS dispatch)
    if (isGmailConnected || emailJsReady) {
      try {
        const lastRaw = localStorage.getItem(STORAGE_LAST_SENT_KEY);
        if (lastRaw) {
          const elapsed = Date.now() - Number(lastRaw);
          if (elapsed < CONTACT_CONFIG.RATE_LIMIT_MS) {
            setFormState('error');
            setStatusFeedback(dict.contact.validation.rateLimit);
            return;
          }
        }
      } catch {
        // ignore
      }
    }

    const pkg = buildMailtoPackage();

    // 4. Direct Gmail API flow — ALWAYS require explicit user confirmation dialog before sending!
    if (isGmailConnected) {
      setFormState('idle');
      setPendingGmailSend({
        subject: pkg.subject,
        body: pkg.body,
        replyTo: email.trim(),
        mailto: pkg.mailto,
      });
      return;
    }

    // 5. Honest fallback when neither Gmail OAuth nor EmailJS keys are active
    if (!emailJsReady) {
      setFallbackMailto({
        subject: pkg.subject,
        body: pkg.body,
        mailto: pkg.mailto,
      });
      setFormState('idle');
      return;
    }

    // 6. Optional EmailJS delivery when configured
    setFormState('sending');
    try {
      await emailjs.send(
        CONTACT_CONFIG.EMAILJS_SERVICE_ID,
        CONTACT_CONFIG.EMAILJS_TEMPLATE_ID,
        {
          from_name: name.trim(),
          from_email: email.trim(),
          reply_to: email.trim(),
          organization: org.trim() || '—',
          contact_type: pkg.selectedType,
          subject: subject.trim(),
          message: message.trim(),
          sent_at: pkg.sentAt,
          to_email: CONTACT_CONFIG.DESTINATION_EMAIL,
        },
        { publicKey: CONTACT_CONFIG.EMAILJS_PUBLIC_KEY }
      );

      try {
        localStorage.setItem(STORAGE_LAST_SENT_KEY, String(Date.now()));
        localStorage.removeItem(STORAGE_DRAFT_KEY);
      } catch {
        // ignore
      }

      setFormState('success');
      setStatusFeedback(dict.contact.successMessage);
      setName('');
      setEmail('');
      setOrg('');
      setSubject('');
      setMessage('');
    } catch {
      setFormState('error');
      setStatusFeedback(dict.contact.errorMessage);
      setFallbackMailto({
        subject: pkg.subject,
        body: pkg.body,
        mailto: pkg.mailto,
      });
    }
  };

  // Executes only after explicit user confirmation in the Gmail confirmation dialog
  const handleConfirmGmailSend = async () => {
    if (!pendingGmailSend) return;
    const token = gmailToken || getGmailAccessToken();

    if (!token) {
      setPendingGmailSend(null);
      setGmailUser(null);
      setGmailToken(null);
      setFormState('error');
      setStatusFeedback(dict.contact.gmailSessionExpired);
      return;
    }

    setFormState('sending');
    try {
      await sendContactEmailViaGmail(
        {
          to: CONTACT_CONFIG.DESTINATION_EMAIL,
          replyTo: pendingGmailSend.replyTo,
          subject: pendingGmailSend.subject,
          body: pendingGmailSend.body,
        },
        token
      );

      try {
        localStorage.setItem(STORAGE_LAST_SENT_KEY, String(Date.now()));
        localStorage.removeItem(STORAGE_DRAFT_KEY);
      } catch {
        // ignore
      }

      setPendingGmailSend(null);
      setFormState('success');
      setStatusFeedback(dict.contact.gmailSuccessMessage);
      setSubject('');
      setMessage('');
      setOrg('');
    } catch (err) {
      const isAuthExpired = err instanceof Error && err.message === 'GMAIL_AUTH_EXPIRED';
      if (isAuthExpired) {
        setGmailUser(null);
        setGmailToken(null);
      }
      const fallback = {
        subject: pendingGmailSend.subject,
        body: pendingGmailSend.body,
        mailto: pendingGmailSend.mailto,
      };
      setPendingGmailSend(null);
      setFormState('error');
      setStatusFeedback(
        isAuthExpired ? dict.contact.gmailSessionExpired : dict.contact.errorMessage
      );
      setFallbackMailto(fallback);
    }
  };

  const copyPrepared = async () => {
    if (!fallbackMailto) return;
    try {
      await navigator.clipboard.writeText(
        `${dict.contact.fieldSubject}: ${fallbackMailto.subject}\n\n${fallbackMailto.body}`
      );
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      // noop
    }
  };

  const stateTone: Record<FormState, 'idle' | 'info' | 'warn' | 'ok' | 'risk'> = {
    idle: 'idle',
    validating: 'info',
    sending: 'warn',
    success: 'ok',
    error: 'risk',
  };

  const deliveryModeLabel = isGmailConnected
    ? dict.contact.gmailModeActive
    : emailJsReady
      ? dict.contact.modeDirect
      : dict.contact.modeFallback;

  const deliveryModeTone = isGmailConnected || emailJsReady ? 'ok' : 'info';

  const formLeadCopy = isGmailConnected
    ? dict.contact.gmailLeadConnected
    : emailJsReady
      ? dict.contact.formLeadConfigured
      : dict.contact.formLeadFallback;

  return (
    <div>
      <PageHero
        trail={[
          { label: dict.nav.home, onClick: () => onNavigate({ section: 'home' }) },
          { label: dict.nav.contact },
        ]}
        kicker={dict.contact.kicker}
        title={dict.contact.title}
        lead={dict.contact.lead}
      />

      <section className="max-w-[1180px] mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Channels & Gmail Connection Card */}
          <RevealBlock mode="mount" y={14} className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                {dict.contact.directTitle}
              </p>
              <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl divide-y divide-[var(--line)]">
                <div className="p-5 space-y-2">
                  <p className="font-mono-tech text-xs text-[var(--muted)]">
                    {dict.contact.emailLabel}
                  </p>
                  <p className="font-mono-tech text-sm text-[var(--ink)] select-all break-all">
                    {CONTACT_CONFIG.DESTINATION_EMAIL}
                  </p>
                  <button
                    type="button"
                    onClick={copyDirectEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[var(--line-strong)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--ok)]" />{' '}
                        {dict.contact.emailCopied}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> {dict.contact.copyEmail}
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 flex items-center justify-between hover:bg-[var(--surface-2)]/50 transition-colors"
                >
                  <div>
                    <p className="font-mono-tech text-xs text-[var(--muted)]">LinkedIn</p>
                    <p className="text-sm font-medium text-[var(--ink)] mt-0.5">
                      linkedin.com/in/gustavovsantos
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                </a>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 flex items-center justify-between hover:bg-[var(--surface-2)]/50 transition-colors"
                >
                  <div>
                    <p className="font-mono-tech text-xs text-[var(--muted)]">GitHub</p>
                    <p className="text-sm font-medium text-[var(--ink)] mt-0.5">
                      github.com/Guscodex
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                </a>

                <a
                  href={PROFILE.links.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 flex items-center justify-between hover:bg-[var(--surface-2)]/50 transition-colors"
                >
                  <div>
                    <p className="font-mono-tech text-xs text-[var(--muted)]">
                      {dict.contact.cvLabel}
                    </p>
                    <p className="text-sm font-medium text-[var(--ink)] mt-0.5">
                      CV_Gustavo_Vilela.pdf
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                </a>
              </div>
            </div>

            {/* Gmail Connection Panel */}
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-tech text-xs text-[var(--muted)]">
                  {dict.contact.gmailTitle}
                </p>
                <StatusText tone={deliveryModeTone} label={deliveryModeLabel} />
              </div>

              {isGmailConnected && gmailUser ? (
                <div className="pt-1 space-y-3">
                  <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-[var(--paper)] border border-[var(--line)]">
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[11px] text-[var(--muted)]">
                        {dict.contact.gmailConnectedAs}
                      </p>
                      <p className="text-sm font-medium text-[var(--ink)] truncate">
                        {gmailUser.email || gmailUser.displayName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleGoogleSignOut}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[var(--line-strong)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors shrink-0 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      {dict.contact.gmailSignOutBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 pt-1">
                  <p className="text-xs text-[var(--ink-2)] leading-relaxed">
                    {dict.contact.gmailDisconnected}
                  </p>
                  <GoogleSignInButton
                    onClick={handleGoogleSignIn}
                    loading={isLoggingIn}
                    label={dict.contact.gmailSignInBtn}
                  />
                </div>
              )}

              {authError && (
                <p role="alert" className="text-xs text-[var(--risk)] leading-relaxed">
                  {authError}
                </p>
              )}

              <p className="text-xs text-[var(--muted)] leading-relaxed pt-2 border-t border-[var(--line)]">
                {dict.contact.locationNote}
              </p>
            </div>
          </RevealBlock>

          {/* Contact Form with Direct Gmail Delivery + Confirmation Modal + Mailto Fallback */}
          <RevealBlock mode="mount" delay={0.08} y={16} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="font-display text-xl font-semibold text-[var(--ink)]">
                    {dict.contact.formTitle}
                  </h2>
                  <p className="text-sm text-[var(--ink-2)] leading-relaxed max-w-[56ch]">
                    {formLeadCopy}
                  </p>
                </div>
                <div className="font-mono-tech text-xs flex items-center gap-1.5">
                  <span className="text-[var(--muted)]">{dict.contact.stateLabel}:</span>
                  <StatusText tone={stateTone[formState]} label={dict.contact.states[formState]} />
                </div>
              </div>

              {/* Inline Google Sign-In Banner when Gmail isn't connected yet */}
              {!isGmailConnected && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-[var(--paper)] border border-[var(--line)]">
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-[var(--ink)]">
                      {dict.contact.gmailTitle}
                    </p>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {dict.contact.gmailDisconnected}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <GoogleSignInButton
                      onClick={handleGoogleSignIn}
                      loading={isLoggingIn}
                      label={dict.contact.gmailSignInBtn}
                    />
                  </div>
                </div>
              )}

              {/* Honeypot field hidden from screen readers and sighted users */}
              <div aria-hidden="true" className="hidden">
                <label htmlFor="c-website">Company Website</label>
                <input
                  id="c-website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="c-name" className="text-sm font-medium text-[var(--ink)]">
                    {dict.contact.fieldName} *
                  </label>
                  <input
                    id="c-name"
                    name="from_name"
                    type="text"
                    required
                    autoComplete="name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'err-name' : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
                    }}
                    placeholder={dict.contact.fieldNamePh}
                    className="w-full h-11 px-3 text-sm rounded-lg bg-[var(--paper)] border border-[var(--line-strong)] text-[var(--ink)] placeholder:text-[var(--muted)]"
                  />
                  {fieldErrors.name && (
                    <p id="err-name" className="text-xs text-[var(--risk)]">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="c-email" className="text-sm font-medium text-[var(--ink)]">
                    {dict.contact.fieldEmail} *
                  </label>
                  <input
                    id="c-email"
                    name="from_email"
                    type="email"
                    required
                    autoComplete="email"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'err-email' : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                    }}
                    placeholder={dict.contact.fieldEmailPh}
                    className="w-full h-11 px-3 text-sm rounded-lg bg-[var(--paper)] border border-[var(--line-strong)] text-[var(--ink)] placeholder:text-[var(--muted)]"
                  />
                  {fieldErrors.email && (
                    <p id="err-email" className="text-xs text-[var(--risk)]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="c-org" className="text-sm font-medium text-[var(--ink)]">
                    {dict.contact.fieldOrg}{' '}
                    <span className="text-[var(--muted)] font-normal">{dict.contact.optional}</span>
                  </label>
                  <input
                    id="c-org"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder={dict.contact.fieldOrgPh}
                    className="w-full h-11 px-3 text-sm rounded-lg bg-[var(--paper)] border border-[var(--line-strong)] text-[var(--ink)] placeholder:text-[var(--muted)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="c-type" className="text-sm font-medium text-[var(--ink)]">
                    {dict.contact.fieldType}
                  </label>
                  <select
                    id="c-type"
                    name="contact_type"
                    value={contactTypeIdx}
                    onChange={(e) => setContactTypeIdx(Number(e.target.value))}
                    className="w-full h-11 px-3 text-sm rounded-lg bg-[var(--paper)] border border-[var(--line-strong)] text-[var(--ink)]"
                  >
                    {contactTypes.map((label, idx) => (
                      <option key={label} value={idx}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="c-subject" className="text-sm font-medium text-[var(--ink)]">
                  {dict.contact.fieldSubject} *
                </label>
                <input
                  id="c-subject"
                  name="subject"
                  type="text"
                  required
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'err-subject' : undefined}
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (fieldErrors.subject) setFieldErrors((p) => ({ ...p, subject: '' }));
                  }}
                  placeholder={dict.contact.fieldSubjectPh}
                  className="w-full h-11 px-3 text-sm rounded-lg bg-[var(--paper)] border border-[var(--line-strong)] text-[var(--ink)] placeholder:text-[var(--muted)]"
                />
                {fieldErrors.subject && (
                  <p id="err-subject" className="text-xs text-[var(--risk)]">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="c-message" className="text-sm font-medium text-[var(--ink)]">
                  {dict.contact.fieldMessage} *
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  required
                  rows={5}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'err-message' : undefined}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: '' }));
                  }}
                  placeholder={dict.contact.fieldMessagePh}
                  className="w-full p-3 text-sm rounded-lg bg-[var(--paper)] border border-[var(--line-strong)] text-[var(--ink)] placeholder:text-[var(--muted)] resize-y"
                />
                {fieldErrors.message && (
                  <p id="err-message" className="text-xs text-[var(--risk)]">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={formState === 'sending' || formState === 'validating'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] disabled:opacity-60 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {formState === 'sending' || formState === 'validating' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isGmailConnected || emailJsReady ? (
                    <Send className="w-4 h-4" />
                  ) : (
                    <Mail className="w-4 h-4" />
                  )}
                  {formState === 'validating'
                    ? dict.contact.submitValidating
                    : formState === 'sending'
                      ? dict.contact.submitSending
                      : isGmailConnected
                        ? dict.contact.gmailSendBtn
                        : emailJsReady
                          ? dict.contact.submitIdle
                          : dict.contact.submitFallback}
                </button>
                <p className="font-mono-tech text-[11px] text-[var(--muted)]">
                  {dict.contact.draftSaved}
                </p>
              </div>

              {/* Success Feedback */}
              {formState === 'success' && statusFeedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-lg border border-[var(--ok)]/40 bg-[var(--ok-soft)] text-[var(--ok)] flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <p className="font-medium leading-relaxed">{statusFeedback}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFormState('idle');
                      setStatusFeedback(null);
                    }}
                    className="text-xs font-medium underline shrink-0 cursor-pointer"
                  >
                    {dict.contact.sendAnother}
                  </button>
                </div>
              )}

              {/* Error Feedback */}
              {formState === 'error' && statusFeedback && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="p-4 rounded-lg border border-[var(--risk)]/40 bg-[var(--risk-soft)] text-[var(--risk)] flex items-start gap-2.5 text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="font-medium leading-relaxed">{statusFeedback}</p>
                </div>
              )}

              {/* Honest Mailto Fallback Panel */}
              {fallbackMailto && (
                <div
                  aria-live="polite"
                  className="mt-4 pt-5 border-t border-[var(--line)] space-y-4"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[var(--ink)]">
                      {dict.contact.fallbackNoticeTitle}
                    </p>
                    <p className="text-xs text-[var(--ink-2)] leading-relaxed">
                      {dict.contact.fallbackNoticeBody}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={fallbackMailto.mailto}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--ink)] text-[var(--paper)] hover:opacity-90 text-xs font-medium transition-opacity"
                    >
                      {dict.contact.openMailto} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={copyPrepared}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[var(--line-strong)] text-xs font-medium text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--ok)]" />{' '}
                          {dict.contact.messageCopied}
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> {dict.contact.copyMessage}
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="p-4 rounded-lg bg-[var(--surface-2)] border border-[var(--line)] font-mono-tech text-xs text-[var(--ink-2)] whitespace-pre-wrap overflow-x-auto">
                    {`${dict.contact.fieldSubject}: ${fallbackMailto.subject}\n\n${fallbackMailto.body}`}
                  </pre>
                </div>
              )}
            </form>
          </RevealBlock>
        </div>
      </section>

      {/* Explicit User Confirmation Modal before Sending Email via Gmail API */}
      <AnimatePresence>
        {pendingGmailSend && (
          <motion.div
            key="gmail-confirm-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gmail-confirm-title"
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
            onClick={() => {
              if (formState !== 'sending') setPendingGmailSend(null);
            }}
          >
            <motion.div
              key="gmail-confirm-panel"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-[var(--surface)] border border-[var(--line-strong)] rounded-xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-[var(--line)] flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[var(--accent)]/12 text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3
                      id="gmail-confirm-title"
                      className="font-display text-lg font-semibold text-[var(--ink)]"
                    >
                      {dict.contact.confirmModalTitle}
                    </h3>
                    <p className="text-xs text-[var(--ink-2)] leading-relaxed">
                      {dict.contact.confirmModalSubtitle}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={formState === 'sending'}
                  onClick={() => setPendingGmailSend(null)}
                  aria-label={dict.shared.close}
                  className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[var(--paper)] border border-[var(--line)] rounded-lg p-4">
                  <div className="space-y-0.5">
                    <dt className="font-mono-tech text-[11px] text-[var(--muted)]">
                      {dict.contact.confirmFrom}
                    </dt>
                    <dd className="font-medium text-[var(--ink)] break-all">
                      {gmailUser?.email || gmailUser?.displayName}
                    </dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="font-mono-tech text-[11px] text-[var(--muted)]">
                      {dict.contact.confirmTo}
                    </dt>
                    <dd className="font-medium text-[var(--ink)] break-all">
                      {CONTACT_CONFIG.DESTINATION_EMAIL}
                    </dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="font-mono-tech text-[11px] text-[var(--muted)]">
                      {dict.contact.confirmReplyTo}
                    </dt>
                    <dd className="text-[var(--ink-2)] break-all">{pendingGmailSend.replyTo}</dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="font-mono-tech text-[11px] text-[var(--muted)]">
                      {dict.contact.fieldSubject}
                    </dt>
                    <dd className="font-medium text-[var(--ink)]">{pendingGmailSend.subject}</dd>
                  </div>
                </dl>

                <div className="space-y-1.5">
                  <p className="font-mono-tech text-[11px] text-[var(--muted)]">
                    {dict.contact.fieldMessage}
                  </p>
                  <pre className="p-4 rounded-lg bg-[var(--paper)] border border-[var(--line)] font-sans text-xs text-[var(--ink-2)] whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                    {pendingGmailSend.body}
                  </pre>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[var(--line)] bg-[var(--surface-2)]/50 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={formState === 'sending'}
                  onClick={() => setPendingGmailSend(null)}
                  className="px-4 py-2 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {dict.contact.confirmCancel}
                </button>
                <button
                  type="button"
                  disabled={formState === 'sending'}
                  onClick={handleConfirmGmailSend}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] disabled:opacity-60 text-xs font-medium transition-colors cursor-pointer"
                >
                  {formState === 'sending' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  {formState === 'sending' ? dict.contact.submitSending : dict.contact.confirmSend}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
