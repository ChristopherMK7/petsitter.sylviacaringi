import type { ReactNode } from "react";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.29-.15-1.7-.84-1.97-.93-.26-.1-.46-.15-.65.14-.19.29-.75.93-.92 1.12-.17.19-.34.22-.63.07-.29-.15-1.22-.45-2.32-1.43-.86-.76-1.44-1.71-1.6-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.65-1.57-.89-2.15-.24-.57-.48-.49-.65-.5h-.56c-.19 0-.5.07-.77.36-.26.29-1 1-1 2.43 0 1.43 1.03 2.82 1.18 3.01.14.19 2.04 3.11 4.94 4.36.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.11.55-.08 1.7-.7 1.94-1.37.24-.68.24-1.26.17-1.37-.07-.12-.26-.19-.55-.34z" />
      <path d="M12.04 2C6.58 2 2.14 6.43 2.14 11.88c0 1.84.5 3.55 1.36 5.03L2 22l5.24-1.47a9.9 9.9 0 0 0 4.8 1.23h.01c5.46 0 9.9-4.43 9.9-9.88C21.95 6.43 17.5 2 12.04 2zm0 17.9h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.11.87.83-3.03-.2-.31a8.14 8.14 0 0 1-1.26-4.36c0-4.53 3.69-8.22 8.24-8.22 2.2 0 4.27.86 5.83 2.41a8.16 8.16 0 0 1 2.41 5.82c0 4.53-3.69 8.15-8.24 8.15z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Signature mark: a simple paw print — the site's recurring motif. */
export function PawGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <circle cx="11" cy="10" r="3" />
      <circle cx="21" cy="10" r="3" />
      <circle cx="6" cy="17" r="2.6" />
      <circle cx="26" cy="17" r="2.6" />
      <path d="M16 15.5c-5.2 0-9 3.7-9 8 0 3 2.4 4.3 4.9 4.3 2.1 0 3.1-1.6 4.1-1.6s2 1.6 4.1 1.6c2.5 0 4.9-1.3 4.9-4.3 0-4.3-3.8-8-9-8Z" />
    </svg>
  );
}

function LineIcon({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function HouseVisitIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M5 15 16 6l11 9" />
      <path d="M8 13.5V26h16V13.5" />
      <circle cx="13.5" cy="20.5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="18.5" cy="20.5" r="1.6" fill="currentColor" stroke="none" />
      <path d="M12 24.2c0-1.6 1.8-2.4 4-2.4s4 .8 4 2.4" fill="currentColor" stroke="none" />
    </LineIcon>
  );
}

export function WalkIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M6 24c3-2 3-5 1-7s-1.5-5 1-6.5S12 9 14 11" />
      <circle cx="22" cy="8" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="26" cy="15" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="19" cy="15" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="22" cy="20" r="1.7" fill="currentColor" stroke="none" />
    </LineIcon>
  );
}

export function ReportIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <rect x="4" y="9" width="24" height="17" rx="3" />
      <path d="M11 9 13 5h6l2 4" />
      <circle cx="16" cy="17.5" r="5" />
    </LineIcon>
  );
}

export function MedicineIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <rect x="6" y="14" width="20" height="9" rx="4.5" transform="rotate(-30 16 18.5)" />
      <path d="M12.5 21.3 19.5 11.7" />
    </LineIcon>
  );
}

export function ComfortIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M6 23v-5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5" />
      <path d="M6 23h20v2.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1Z" />
      <path d="M9 15v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" />
      <path d="M19 15v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" />
    </LineIcon>
  );
}

export function AttentionIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M16 26s-10-6.1-10-13.2C6 8.7 9 6 12.3 6c1.8 0 3.2.9 3.7 2.2C16.5 6.9 17.9 6 19.7 6 23 6 26 8.7 26 12.8 26 19.9 16 26 16 26Z" />
    </LineIcon>
  );
}

export function RoutineIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <circle cx="16" cy="17" r="10" />
      <path d="M16 11v6l4.5 2.6" />
      <path d="M12 4h8" />
    </LineIcon>
  );
}

export function SecurityIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M16 4 6 8v7c0 7 4.5 10.8 10 13 5.5-2.2 10-6 10-13V8Z" />
      <path d="M12 16.3 15 19.3 20.5 13" />
    </LineIcon>
  );
}
