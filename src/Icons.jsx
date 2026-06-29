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
  // Trash / hauling
  truck: (
    <>
      <rect x="2.5" y="6.5" width="11" height="9" rx="1" />
      <path d="M13.5 9.5h3.6l3.4 3.4v2.6h-7z" />
      <circle cx="6.5" cy="18" r="1.8" />
      <circle cx="17" cy="18" r="1.8" />
    </>
  ),
  // Who We Serve
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.6 19a5.4 5.4 0 0 1 10.8 0" />
      <path d="M16 5.6a3 3 0 0 1 0 5.6" />
      <path d="M16.6 13.8A5.4 5.4 0 0 1 20.4 19" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="14" r="4" />
      <path d="M10.8 11.2 20 2" />
      <path d="M16.5 5.5 19 8" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.2" />
      <rect x="13" y="4" width="7" height="7" rx="1.2" />
      <rect x="4" y="13" width="7" height="7" rx="1.2" />
      <rect x="13" y="13" width="7" height="7" rx="1.2" />
    </>
  ),
  store: (
    <>
      <path d="M4 10v10h16V10" />
      <path d="M3 6h18l-1.4 4H4.4z" />
      <path d="M9.5 20v-5h5v5" />
    </>
  ),
  warehouse: (
    <>
      <path d="M3 20V9l9-5 9 5v11z" />
      <path d="M7 20v-7h10v7" />
      <path d="M7 16.5h10" />
    </>
  ),
  home: (
    <>
      <path d="M4 11 12 4l8 7" />
      <path d="M6 9.6V20h12V9.6" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  landmark: (
    <>
      <path d="M4 9 12 4l8 5" />
      <path d="M5 9h14" />
      <path d="M7 9v8M11 9v8M13 9v8M17 9v8" />
      <path d="M4 20h16" />
    </>
  ),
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
