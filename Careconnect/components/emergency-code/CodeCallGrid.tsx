import { EMERGENCY_CODE_DEFINITIONS } from '@/data/emergencyCodes';

export function CodeCallGrid() {
  return (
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
        {/* TODO: add the click action once the call-a-code UI is designed */}
        {EMERGENCY_CODE_DEFINITIONS.map((code) => (
          <button
            key={code.key}
            type="button"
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
  );
}