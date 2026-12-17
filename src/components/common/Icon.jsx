const iconPaths = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></>,
  user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
  heart: <path d="M20.5 8.5c0 4-8.5 9.5-8.5 9.5S3.5 12.5 3.5 8.5a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2Z" />,
  bag: <><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
  arrow: <><path d="M4 12h15M14 7l5 5-5 5" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  down: <path d="m7 10 5 5 5-5" />,
  up: <path d="m7 14 5-5 5 5" />,
  shield: <><path d="m12 3 8 3v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  truck: <><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
  support: <><path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13h3v5H5a1 1 0 0 1-1-1v-4ZM20 13h-3v5h2a1 1 0 0 0 1-1v-4ZM17 19c-1 1-2 1-4 1" /></>,
  pill: <><path d="M5 19a5 5 0 0 1 0-7l7-7a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7 0Z" /><path d="m8.5 8.5 7 7" /></>,
  pills: <><path d="M5 19a5 5 0 0 1 0-7l7-7a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7 0Z" /><path d="m8.5 8.5 7 7" /></>,
  equipment: <><path d="M8 3v6a4 4 0 0 0 8 0V3M6 3h4M14 3h4M12 13v2a4 4 0 0 0 8 0v-1" /><circle cx="20" cy="12" r="2" /></>,
  hygiene: <><path d="M8 9h8l1 11H7L8 9ZM9 9V6h6v3M10 6V4h6M16 4h2" /><path d="M10 14h4M12 12v4" /></>,
  skincare: <><path d="M8 8h8l1 12H7L8 8ZM9 8V5h6v3M10 5V3h4v2" /><path d="M10 14h4" /></>,
  leaf: <><path d="M20 4C10 4 5 8 5 14a5 5 0 0 0 5 5c6 0 10-5 10-15Z" /><path d="M4 21c3-5 6-8 11-11" /></>,
  file: <><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6M9 17h6" /></>,
  building: <><path d="M4 21V5l8-2 8 2v16M2 21h20M9 21v-5h6v5M8 8h2M14 8h2M8 12h2M14 12h2" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  checkmark: <path d="m5 12 4 4L19 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
  briefcase: <><rect x="2" y="6" width="20" height="14" rx="2" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 10h20" /></>,
  handshake: <><path d="M15 9l.01-.001" /><path d="m16 5-3.5 5h-5L2 5h8l5-2 1 2ZM2 5c0 2 1 4 2 5m14 0c1-1 2-3 2-5" /></>,
  star: <><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></>,
  store: <><path d="M3 9l1.65 11.14A2 2 0 0 0 6.63 21h10.74a2 2 0 0 0 1.98-1.86L21 9M3 9h18M3 9l.35-2h17.3M6 9v8M12 9v8M18 9v8" /></>,
  'shopping-bag': <><path d="M6 9h12l1 11H5L6 9Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 1 0-7.07-7.07l-1.72 1.71M9 11L6.46 8.46a5 5 0 0 1 7.07-7.07l3 3a5 5 0 0 1-7.07 7.07l-1.71 1.71" /></>,
}

function Icon({ name, size = 20, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>
}

export default Icon
