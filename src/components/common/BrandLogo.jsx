export function BrandLogo({ compact = false }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sonora-accent to-sonora-coral p-[1px] shadow-lg shadow-sonora-accent/20">
        <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-sonora-panel">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            aria-hidden="true"
          >
            <rect x="3" y="9" width="2.6" height="6" rx="1.3" fill="#A78BFA" />
            <rect x="7.5" y="5" width="2.6" height="14" rx="1.3" fill="#C4B5FD" />
            <rect x="12" y="3" width="2.6" height="18" rx="1.3" fill="#F8FAFC" />
            <rect x="16.5" y="6.5" width="2.6" height="11" rx="1.3" fill="#FB7185" />
          </svg>
        </div>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-base font-extrabold tracking-wider text-white">
            SONORA
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">
            Studio Audio
          </span>
        </div>
      )}
    </div>
  );
}
