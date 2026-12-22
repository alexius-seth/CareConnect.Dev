'use client';

import { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';
import {
  EMERGENCY_CODE_DEFINITIONS,
  EMERGENCY_CODE_MAP,
} from '@/data/emergencyCodes';
import { EmergencyCodeKey } from '@/types/emergency';

interface CodeCallGridProps {
  onCallCode: (codeKey: EmergencyCodeKey, location: string, department: string) => void;
}

export function CodeCallGrid({ onCallCode }: CodeCallGridProps) {
  const [selectedCode, setSelectedCode] = useState<EmergencyCodeKey | null>(null);
  const [location, setLocation] = useState('');
  const [department, setDepartment] = useState('Emergency Room');

  const activeDef = selectedCode ? EMERGENCY_CODE_MAP[selectedCode] : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCode || !location.trim()) return;
    onCallCode(selectedCode, location.trim(), department.trim());
    setSelectedCode(null);
    setLocation('');
  };

  return (
    <>
      <section
        aria-labelledby="call-code-heading"
        className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs sm:p-5"
      >
        <h2
          id="call-code-heading"
          className="mb-4 text-sm font-bold text-brand-navy"
        >
          Call a code
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {EMERGENCY_CODE_DEFINITIONS.map((code) => (
            <button
              key={code.key}
              type="button"
              onClick={() => setSelectedCode(code.key)}
              className={`group flex min-h-[88px] flex-col items-start justify-start rounded-xl p-3.5 text-left transition focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 active:scale-[0.99] ${code.cardBg} ${code.cardBorder ?? ''}`}
            >
              <span className={`text-[14px] font-bold ${code.cardText}`}>
                {code.label}
              </span>
              <span
                className={`mt-1 text-[12px] leading-snug font-medium ${code.cardSubtext}`}
              >
                {code.description}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Accessible Broadcast Confirmation Modal */}
      {activeDef && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="broadcast-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600">
                  <AlertTriangle className="h-5 w-5" />
                </span>
                <div>
                  <h3
                    id="broadcast-modal-title"
                    className="text-base font-bold text-brand-navy"
                  >
                    Broadcast {activeDef.label}
                  </h3>
                  <p className="text-xs text-slate-600">{activeDef.description}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCode(null)}
                aria-label="Close modal"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="code-location"
                  className="mb-1 block text-xs font-semibold text-brand-navy"
                >
                  Exact Location / Room
                </label>
                <input
                  id="code-location"
                  type="text"
                  required
                  autoFocus
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Room 402 or Main Lobby"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                />
              </div>

              <div>
                <label
                  htmlFor="code-department"
                  className="mb-1 block text-xs font-semibold text-brand-navy"
                >
                  Department / Ward
                </label>
                <select
                  id="code-department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
                >
                  <option value="Emergency Room">Emergency Room</option>
                  <option value="Intensive Care Unit">Intensive Care Unit</option>
                  <option value="Medical Ward">Medical Ward</option>
                  <option value="Surgical Ward">Surgical Ward</option>
                  <option value="Pediatrics Ward">Pediatrics Ward</option>
                  <option value="Engineering & IT">Engineering & IT</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedCode(null)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-alert px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-alert-hover"
                >
                  Trigger Broadcast
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}