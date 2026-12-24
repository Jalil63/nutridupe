'use client';

import { useState } from 'react';
import Link from 'next/link';

const SUPPORT_EMAIL = 'hello@nutridupe.com';

export default function ContactPage() {
  const [subject, setSubject] = useState('Label or pricing update');
  const [message, setMessage] = useState('');

  const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(message)}`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Contact NutriDupe
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Send a message directly to <span className="font-semibold text-slate-900">{SUPPORT_EMAIL}</span> using your email app.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = mailtoHref;
        }}
        className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 text-sm"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">To</label>
          <input
            type="text"
            readOnly
            value={SUPPORT_EMAIL}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-700"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-xs font-semibold text-slate-700 mb-1">
            Subject
          </label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-semibold text-slate-700 mb-1">
            Message (include brand, variant/size, and page URL for corrections)
          </label>
          <textarea
            id="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your note here..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition"
          >
            Open Email App
          </button>
          <a
            href={mailtoHref}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
          >
            Direct mailto link
          </a>
        </div>
      </form>

      <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 text-sm">
        <Link href="/disclosure" className="text-slate-600 hover:text-slate-900 underline underline-offset-4">
          Affiliate Disclosure
        </Link>
        <Link href="/glp-1" className="font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4">
          Back to GLP-1 Hub
        </Link>
      </div>
    </div>
  );
}
