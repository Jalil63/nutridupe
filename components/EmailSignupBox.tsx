'use client';

import { useState, FormEvent } from 'react';

interface EmailSignupBoxProps {
  source?: string;
  heading?: string;
  subtext?: string;
}

export default function EmailSignupBox({
  source = 'website',
  heading = 'Get Free Supplement Label Audits',
  subtext = 'Join readers getting new price-per-serving comparisons and label-match cheat sheets (free, no paywall).',
}: EmailSignupBoxProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Something went wrong.');
      } else {
        setStatus('success');
        setFeedback(data.message || "You're subscribed!");
        setEmail('');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  }

  return (
    <section className="my-10 rounded-xl border border-border bg-secondary/40 p-6 sm:p-8">
      <div className="mx-auto max-w-xl text-center">
        <h3 className="text-xl font-bold tracking-tight text-foreground">{heading}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{subtext}</p>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            disabled={status === 'loading'}
            className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
          >
            {status === 'loading' ? 'Joining...' : 'Get Free Audits'}
          </button>
        </form>

        {feedback && (
          <p
            className={`mt-3 text-sm font-medium ${
              status === 'error' ? 'text-red-500' : 'text-emerald-600'
            }`}
          >
            {feedback}
          </p>
        )}
      </div>
    </section>
  );
}
