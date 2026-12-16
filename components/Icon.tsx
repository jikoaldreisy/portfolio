/**
 * Inline icon set. Deliberately not a CDN icon library: these are six paths,
 * and shipping them inline means they can never fail to load, never block
 * paint, and never pull a third-party host into the page.
 */

type Name =
  | "chip"
  | "download"
  | "arrow"
  | "menu"
  | "close"
  | "mail"
  | "signal"
  | "screen"
  | "chevron"
  | "sun"
  | "moon"
  | "prompt";

const PATHS: Record<Name, React.ReactNode> = {
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
    </>
  ),
  signal: <path d="M4 12h4l2-5 4 10 2-5h4" />,
  screen: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  download: <path d="M12 3v12M7 11l5 5 5-5M4 21h16" />,
  arrow: <path d="M7 7h10v10M7 17L17 7" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  mail: <path d="M3 6l9 7 9-7M3 6h18v12H3z" />,
  chevron: <path d="M9 6l6 6-6 6" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />,
  prompt: <path d="M4 17l6-6-6-6M12 19h8" />,
};

export default function Icon({
  name,
  size = 15,
  strokeWidth = 2,
}: {
  name: Name;
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
