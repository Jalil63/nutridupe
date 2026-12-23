'use client';

import React, { useState, FormEvent } from 'react';

export function ProteinCalculator() {
  const [unit, setUnit] = useState<'lbs' | 'kg'>('lbs');
  const [weight, setWeight] = useState<string>('175');
  const [intake, setIntake] = useState<string>('55');

  const [email, setEmail] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');

  const numericWeight = Number(weight) || 0;
  const weightKg = unit === 'lbs' ? numericWeight * 0.453592 : numericWeight;

  // Conservative daily range for reduced-appetite nutrition (1.2 to 1.6 g/kg)
  const minProteinG = Math.round(weightKg * 1.2);
  const maxProteinG = Math.round(weightKg * 1.6);
  const currentIntakeG = Math.max(0, Number(intake) || 0);
  const gapMinG = Math.max(0, minProteinG - currentIntakeG);
  const gapMaxG = Math.max(0, maxProteinG - currentIntakeG);
  const caloriesFromMin = minProteinG * 4;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: 'glp1-calculator',
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Something went wrong.');
      } else {
        setStatus('success');
        setFeedback(
          data.message ||
            "Saved. We'll send updated protein-per-100-kcal tables as new SKUs are verified."
        );
        setEmail('');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again.');
    }
  }

  return (
    <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
            Interactive Tool
          </span>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Daily Protein Target Calculator
          </h2>
          <p className="text-xs text-slate-500">
            Estimate a baseline daily protein range while appetite is reduced.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs font-medium">
          <button
            type="button"
            onClick={() => setUnit('lbs')}
            className={`px-3 py-1 rounded-md transition ${
              unit === 'lbs' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            lbs
          </button>
          <button
            type="button"
            onClick={() => setUnit('kg')}
            className={`px-3 py-1 rounded-md transition ${
              unit === 'kg' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            kg
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Body weight ({unit})
          </label>
          <input
            type="number"
            min="0"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Current daily protein intake (g)
          </label>
          <input
            type="number"
            min="0"
            value={intake}
            onChange={(e) => setIntake(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
          <span className="block text-[11px] font-medium text-slate-500">
            Estimated daily target
          </span>
          <span className="text-lg font-extrabold text-slate-900">
            {minProteinG}–{maxProteinG} g
          </span>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
          <span className="block text-[11px] font-medium text-slate-500">
            Calories from baseline
          </span>
          <span className="text-lg font-extrabold text-slate-900">
            ~{caloriesFromMin} kcal
          </span>
        </div>
        <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 p-3.5">
          <span className="block text-[11px] font-medium text-emerald-800">
            Daily gap to close
          </span>
          <span className="text-lg font-extrabold text-emerald-700">
            {gapMinG}–{gapMaxG} g
          </span>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
        General reference range only (1.2 to 1.6 g/kg). Talk to your prescriber or registered dietitian before making significant dietary changes.
      </p>

      {/* Email capture wired to /api/subscribe with source: glp1-calculator */}
      <form
        onSubmit={handleSubmit}
        className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2"
      >
        <input
          type="email"
          required
          placeholder="Email me this target + the protein comparison table"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === 'loading'}
          className="flex-grow rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition shrink-0 disabled:opacity-60"
        >
          {status === 'loading' ? 'Sending...' : 'Send Table'}
        </button>
      </form>

      {feedback && (
        <p
          className={`mt-2 text-xs font-medium ${
            status === 'error' ? 'text-red-500' : 'text-emerald-700'
          }`}
        >
          {feedback}
        </p>
      )}
    </div>
  );
}
