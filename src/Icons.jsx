/*
 * Thin gold line-icons (stroke = currentColor) used across the homepage.
 * Color is applied via CSS (the .icon-chip / .step-icon set color: gold).
 */

const PATHS = {
  // Value bar
  vetted: (
    <>
      <path d="M12 3l7 3v5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4.2" />
    </>
  ),
  coordination: (
    <>
      <circle cx="12" cy="12" r="2.3" />
      <circle cx="5" cy="5" r="1.5" />
      <circle cx="19" cy="5" r="1.5" />
      <circle cx="5" cy="19" r="1.5" />
      <circle cx="19" cy="19" r="1.5" />
      <path d="M10.4 10.4 6.1 6.1M13.6 10.4 17.9 6.1M10.4 13.6 6.1 17.9M13.6 13.6 17.9 17.9" />
    </>
  ),
  proof: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M8.2 7l1.6-2.6h4.4L19.8 7" />
      <circle cx="12" cy="13.4" r="3.1" />
    </>
  ),
  commercial: (
    <>
      <rect x="6" y="3.5" width="12" height="17" rx="1.2" />
      <path d="M3.5 20.5h17" />
      <path d="M9 7.5h2M13 7.5h2M9 11h2M13 11h2M9 14.5h2M13 14.5h2" />
    </>
  ),
  // Services
  leaf: (
    <>
      <path d="M5 19c0-7.2 6.2-13 14-14 .2 8-6 14-14 14z" />
      <path d="M9 15c2-3.2 5-5.3 8.2-6.2" />
    </>
  ),
  parking: (
    <>
      <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
      <path d="M9.2 17V8h3.6a2.6 2.6 0 0 1 0 5.2H9.2" />
    </>
  ),
  droplet: (
    <>
      <path d="M12 3.2s6 6.4 6 10.4A6 6 0 0 1 6 13.6C6 9.6 12 3.2 12 3.2z" />
      <path d="M9.8 13.6a2.2 2.2 0 0 0 2.2 2.2" />
    </>
  ),
  sparkles: (
    <>
      <path d="M11 3.5l1.7 3.9 3.9 1.7-3.9 1.7L11 14.7 9.3 10.8 5.4 9.1l3.9-1.7z" />
      <path d="M17.5 14l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a3.6 3.6 0 0 0-4.9 4.4l-5.2 5.2a1.6 1.6 0 0 0 2.3 2.3l5.2-5.2a3.6 3.6 0 0 0 4.4-4.9l-2.2 2.2-1.7-.4-.4-1.7z" />
  ),
  // Steps
  request: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <rect x="9" y="2.6" width="6" height="3" rx="1" />
      <path d="M8.5 11h7M8.5 14.5h5" />
    </>
  ),
  scope: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M19.5 19.5 16 16" />
    </>
  ),
  execute: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.2 5.2l1.8 1.8M17 17l1.8 1.8M18.8 5.2 17 7M7 17l-1.8 1.8" />
    </>
  ),
  closeout: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <rect x="9" y="2.6" width="6" height="3" rx="1" />
      <path d="M8.5 13l2 2 4.2-4.2" />
    </>
  ),
  check: <path d="M5 12.5l4 4L19 6.5" />,
}

export function Icon({ name, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name] || null}
    </svg>
  )
}
