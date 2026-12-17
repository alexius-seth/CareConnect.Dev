// components/operator-panel/WaitingCallersCard.tsx
import Link from 'next/link';

interface WaitingCallersCardProps {
  count?: number;
}

export function WaitingCallersCard({ count = 0 }: WaitingCallersCardProps) {
  return (
    <section className="flex h-36 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-2 flex shrink-0 items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-[#1E3A5F]">Waiting callers</h2>
        <Link
          href="/dashboard/contact-center"
          className="rounded-lg bg-[#9EE0B8] px-3 py-1.5 text-xs font-semibold text-[#1E3A5F] transition hover:bg-[#8AD6A8]"
        >
          Contact center
        </Link>
      </div>

      <div className="flex flex-1 items-center justify-center text-xs font-medium text-slate-400">
        {count === 0 ? 'No callers waiting' : `${count} callers waiting`}
      </div>
    </section>
  );
}