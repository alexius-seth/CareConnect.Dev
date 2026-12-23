interface NoticeBannerProps {
  notice: string | null;
}

export function NoticeBanner({ notice }: NoticeBannerProps) {
  if (!notice) return null;

  return (
    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-brand-navy">
      {notice}
    </div>
  );
}
