"use client";

import { useState } from "react";
import { Shield } from "lucide-react";
import {
  ASK_WARRANTY, CUSTOM_DURATION, NO_WARRANTY, WARRANTY_PRESETS,
  WARRANTY_TYPES, WARRANTY_UNITS, durationLabel, type getWarranty,
} from "@/lib/product-warranty";

const control = "mt-1.5 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15 disabled:bg-slate-50 disabled:text-slate-500";

export function ProductWarrantyFields({ initial }: { initial?: ReturnType<typeof getWarranty> }) {
  const [type, setType] = useState(initial?.type ?? "");
  const [choice, setChoice] = useState(
    initial?.duration && !WARRANTY_PRESETS.some(d => d === initial.duration)
      ? CUSTOM_DURATION : initial?.duration ?? ""
  );
  const [amount, setAmount] = useState(initial?.amount ?? "");
  const [unit, setUnit] = useState(initial?.unit || "Day");
  const hasDuration = type !== "" && type !== NO_WARRANTY;
  const custom = hasDuration && choice === CUSTOM_DURATION;
  const duration = custom ? durationLabel(amount, unit) : choice;
  const preview = !hasDuration ? type || ASK_WARRANTY
    : duration ? duration + " " + type : "Select a duration to complete the warranty.";

  return (
    <fieldset className="mt-5 min-w-0 rounded-xl border border-slate-200 bg-slate-50/60 px-4 pb-4 pt-2">
      <legend className="px-1 text-sm font-bold text-brand-deep">
        <Shield className="mr-1.5 inline h-4 w-4 text-brand" aria-hidden="true" />
        Warranty <span className="font-normal text-slate-500">(optional)</span>
      </legend>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="min-w-0 text-xs font-semibold text-slate-700">
          Warranty Type
          <select name="warrantyType" className={control} value={type} onChange={event => {
            const next = event.target.value;
            setType(next);
            if (!next || next === NO_WARRANTY) {
              setChoice("");
              setAmount("");
              setUnit("Day");
            }
          }}>
            <option value="">Not confirmed</option>
            {WARRANTY_TYPES.map(t => <option key={t}>{t}</option>)}
            <option>{NO_WARRANTY}</option>
          </select>
        </label>
        <label className="min-w-0 text-xs font-semibold text-slate-700">
          Warranty Duration
          <select name="warrantyDuration" className={control} value={choice}
            disabled={!hasDuration} required={hasDuration} onChange={e => setChoice(e.target.value)}>
            <option value="">{hasDuration ? "Select duration" : "Not applicable"}</option>
            {WARRANTY_PRESETS.map(d => <option key={d}>{d}</option>)}
            <option>{CUSTOM_DURATION}</option>
          </select>
        </label>
        {custom && (
          <>
            <label className="min-w-0 text-xs font-semibold text-slate-700">
              Custom duration
              <input name="warrantyAmount" className={control} type="number" required
                min="1" max="9999" step="1" inputMode="numeric" placeholder="e.g. 45"
                value={amount} onChange={e => setAmount(e.target.value)} />
            </label>
            <label className="min-w-0 text-xs font-semibold text-slate-700">
              Unit
              <select name="warrantyUnit" className={control} value={unit} onChange={e => setUnit(e.target.value)}>
                {WARRANTY_UNITS.map(u => <option key={u} value={u}>{u}s</option>)}
              </select>
            </label>
          </>
        )}
      </div>
      <p aria-live="polite" className="mt-3 text-sm font-semibold text-brand-deep">{preview}</p>
      <p className="mt-1 text-xs leading-5 text-slate-600">
        This appears below stock availability. The faulty product return policy is separate.
      </p>
    </fieldset>
  );
}
