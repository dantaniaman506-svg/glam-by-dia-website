type IconProps = { className?: string; strokeWidth?: number };

export function FaceWavesIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 44c1-6-1.5-8-1.5-13C12.5 22 17 15 24 15s11.5 7 11.5 16c0 5-2.5 7-1.5 13" />
      <path d="M17 15c2-3 4.5-4 7-4s5 1 7 4" />
      <path d="M20 28c1.5 1.2 4.5 1.2 6 0" />
      <path d="M21.5 22.5h.01M27.5 22.5h.01" strokeWidth="2.2" />
      <path d="M14 20c-2 1.5-3 4-2.6 6.5M34 20c2 1.5 3 4 2.6 6.5" />
    </svg>
  );
}

export function BunUpdoIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="10" r="5" />
      <path d="M24 15v4" />
      <path d="M13 44c1-5-1-6.5-1-10 0-6 5.5-11 12-11s12 5 12 11c0 3.5-2 5-1 10" />
      <path d="M20.5 30c1.4 1 5.6 1 7 0" />
      <path d="M21.5 25.5h.01M27.5 25.5h.01" strokeWidth="2.2" />
      <circle cx="24" cy="21" r="2" />
    </svg>
  );
}

export function BrushIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 38c-1.5 1.5-1.5 3 0 3 1 0 2-1 3-2" />
      <path d="m13 39 22-22c2-2 3-4 1.5-5.5S33 12 31 14L9 36" />
      <path d="M9 36c-2 2-2 5 .5 5.5S13 41 13 39" />
      <path d="m33 14 2 2" />
    </svg>
  );
}

export function HairDryerIcon({ className = "h-8 w-8", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg
      data-icon="hair-dryer"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6H14a5 5 0 0 1 0 10H5.5A2.5 2.5 0 0 1 3 13.5v-5Z" />
      <path d="M8 16 6.5 21h3l2-5" />
      <path d="M18 8.5 21 7m-2 4h2.5M18 14l3 1.5" />
      <path d="M8 9v4m3-4v4" />
    </svg>
  );
}

export function SideProfileIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 44c-1-5 1.5-7-1-12 4 1 9-1 10-4 1.5 2 4 3 6 2 0 5-3 9-2 14" />
      <path d="M14 22c0-8 4.5-14 11-14s10 5 10 11c0 4-2 8-5 10" />
      <path d="M23 26c1 .8 3 .8 4 0" />
      <path d="M24.5 21.5h.01M29 21h.01" strokeWidth="2.2" />
      <path d="M14 22c-1.5 2-1 5 .5 6.5" />
    </svg>
  );
}

export function CarIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 30v-4l4-10c.7-1.6 2-2.5 4-2.5h16c2 0 3.3.9 4 2.5l4 10v4" />
      <path d="M8 30h32v5a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-1H14v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-5Z" />
      <path d="M12 22h24" />
      <circle cx="16" cy="34.5" r="1.2" />
      <circle cx="32" cy="34.5" r="1.2" />
    </svg>
  );
}

export function PinIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M38 20c0 11-14 22-14 22S10 31 10 20a14 14 0 0 1 28 0Z" />
      <circle cx="24" cy="20" r="5" />
    </svg>
  );
}

export function ShieldIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 6 10 11v10c0 9 6 15.5 14 19 8-3.5 14-10 14-19V11L24 6Z" />
      <path d="m18.5 23.5 4 4 7-7.5" />
    </svg>
  );
}

export function HeartIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 40s-14-8.6-17.4-16.8A9.3 9.3 0 0 1 24 12.4a9.3 9.3 0 0 1 17.4 10.8C38 31.4 24 40 24 40Z" />
    </svg>
  );
}

export function SparkleIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 6c1.6 7.4 5 11.9 12 14-7 2.1-10.4 6.6-12 14-1.6-7.4-5-11.9-12-14 7-2.1 10.4-6.6 12-14Z" />
      <path d="M38 32c.8 3.6 2.4 5.8 5.8 7-3.4 1.2-5 3.4-5.8 7-.8-3.6-2.4-5.8-5.8-7 3.4-1.2 5-3.4 5.8-7Z" />
      <path d="M9 4c.6 2.7 1.8 4.3 4.4 5.2-2.6.9-3.8 2.5-4.4 5.2-.6-2.7-1.8-4.3-4.4-5.2C7.2 8.3 8.4 6.7 9 4Z" />
    </svg>
  );
}

export function UsersIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="16" r="7" />
      <path d="M6 40c0-7 5.4-12 12-12s12 5 12 12" />
      <path d="M30 10.5a7 7 0 0 1 0 11" />
      <path d="M33 28.6c5 .9 9 5.2 9 11.4" />
    </svg>
  );
}

export function HennaHandIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 44V26l-3.5-8c-.8-2 2.2-3.4 3.2-1.5l3.3 6V10a2 2 0 0 1 4 0v12V7a2 2 0 0 1 4 0v15V9a2 2 0 0 1 4 0v13V12a2 2 0 0 1 4 0v18c0 8-3 10.5-3 14" />
      <path d="M15 32c-2-1.5-3.5-3.8-3-6" />
      <circle cx="24" cy="27" r="3.2" />
      <path d="M24 21.5v-2M24 34.5v-1.3M29.5 27h1.5M17 27h3.3M28 24.5l1.5-1.5M20 29.5l-1.5 1.5" />
    </svg>
  );
}

export function GraduationIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4 19 20-8 20 8-20 8-20-8Z" />
      <path d="M12 22.5V33c0 2.8 5.4 6 12 6s12-3.2 12-6v-10.5" />
      <path d="M40 21v10" />
    </svg>
  );
}

export function ArrowRight({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ChevronLeft({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 6-6 6 6 6" />
    </svg>
  );
}

export function ChevronRight({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
