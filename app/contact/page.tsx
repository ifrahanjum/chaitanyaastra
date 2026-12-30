'use client';

import React, { useState, useRef, useEffect } from 'react';
import { JOIN_LIMITS, validateJoinSubmission } from '@/lib/validation';

export default function JoinPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [idea, setIdea] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; idea?: string }>({});
  const [statusNotice, setStatusNotice] = useState<{ kind: 'success' | 'unconfigured'; text: string } | null>(null);
  const submittingRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    setError(null);
    setFieldErrors({});
    setStatusNotice(null);

    const check = validateJoinSubmission({ name, email, idea });
    if (!check.ok) {
      setError(check.error);
      setFieldErrors(check.fieldErrors);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check.data),
        signal: controller.signal,
      });

      const payload = (await res.json().catch(() => ({}))) as {
        error?: string;
        code?: string;
        fieldErrors?: { name?: string; email?: string; idea?: string };
      };

      if (res.ok) {
        setStatusNotice({
          kind: 'success',
          text: `Thank you, ${check.data.name}! Your message has been delivered to ASTRA.`,
        });
        setName('');
        setEmail('');
        setIdea('');
        return;
      }

      if (res.status === 503 && payload.code === 'WEBHOOK_UNCONFIGURED') {
        setStatusNotice({
          kind: 'unconfigured',
          text: 'Your form details passed validation, but server delivery (JOIN_WEBHOOK_URL) is not configured in this environment yet.',
        });
        return;
      }

      if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
      setError(payload.error || 'Unable to submit request right now. Please try again.');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError('Network error while contacting the server. Please check your connection and retry.');
    } finally {
      abortRef.current = null;
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-start justify-center bg-black">
      <div className="form-container w-full">
        <div className="glass-panel">
          <div className="font-mono text-[11px] uppercase tracking-[0.32em] text-white mb-3">
            CHAITANYA ASTRA · CBIT
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-[0.08em] text-white mb-4">
            Contact Us
          </h1>
          <p className="card-desc mb-7">
            Reach out to Chaitanya ASTRA for collaborations, sponsorships, events, or general queries. First-year recruitment via LAUNCHPAD is conducted through Google Forms.
          </p>

        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8"
          style={{ textTransform: 'none' }}
        >
          <a
            href="mailto:chaitanyaastra_cc@cbit.ac.in"
            className="border border-white bg-black p-4 text-left hover:bg-white hover:text-black transition-colors"
          >
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase mb-1">EMAIL</div>
            <div className="text-xs break-all">chaitanyaastra_cc@cbit.ac.in</div>
          </a>
          <a
            href="https://www.instagram.com/chaitanyaastra/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white bg-black p-4 text-left hover:bg-white hover:text-black transition-colors"
          >
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase mb-1">INSTAGRAM</div>
            <div className="text-xs">@chaitanyaastra</div>
          </a>
          <a
            href="https://in.linkedin.com/company/chaitanya-astra-cbit"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white bg-black p-4 text-left hover:bg-white hover:text-black transition-colors"
          >
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase mb-1">LINKEDIN</div>
            <div className="text-xs">Chaitanya ASTRA</div>
          </a>
        </div>

        <form id="ideas-form" onSubmit={handleSubmit} noValidate aria-busy={isSubmitting}>
          <div className="form-group">
            <label className="form-label" htmlFor="user-name">Full Name</label>
            <input
              className="form-input"
              type="text"
              id="user-name"
              name="name"
              required
              maxLength={JOIN_LIMITS.NAME_MAX}
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? 'error-name' : undefined}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {fieldErrors.name && (
              <p id="error-name" className="field-error" role="alert">{fieldErrors.name}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="user-email">Email Address</label>
            <input
              className="form-input"
              type="email"
              id="user-email"
              name="email"
              required
              maxLength={JOIN_LIMITS.EMAIL_MAX}
              autoComplete="email"
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'error-email' : undefined}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {fieldErrors.email && (
              <p id="error-email" className="field-error" role="alert">{fieldErrors.email}</p>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="user-idea">
              <span>Message (min {JOIN_LIMITS.IDEA_MIN} chars)</span>
              <span className="tabular-nums font-normal">{idea.length}/{JOIN_LIMITS.IDEA_MAX}</span>
            </label>
            <textarea
              className="form-textarea"
              id="user-idea"
              name="idea"
              required
              maxLength={JOIN_LIMITS.IDEA_MAX}
              placeholder="How can we help or collaborate?"
              aria-invalid={Boolean(fieldErrors.idea)}
              aria-describedby={fieldErrors.idea ? 'error-idea' : undefined}
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
            />
            {fieldErrors.idea && (
              <p id="error-idea" className="field-error" role="alert">{fieldErrors.idea}</p>
            )}
          </div>

          <button className="form-submit-btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        {statusNotice && (
          <div
            className={`feedback-message ${statusNotice.kind === 'success' ? 'feedback-success' : 'feedback-warning'}`}
            role="status"
            aria-live="polite"
          >
            <strong className="font-mono text-[11px] uppercase tracking-[0.16em] mr-2">
              {statusNotice.kind === 'success' ? 'SENT:' : 'NOTICE:'}
            </strong>
            {statusNotice.text}
          </div>
        )}

        {error && (
          <div className="feedback-message feedback-error" role="alert">
            <strong className="font-mono text-[11px] uppercase tracking-[0.16em] mr-2">
              ERROR:
            </strong>
            {error}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
