import { useId } from "react";

/** R monogram drawn in two strokes: an upright and a blue sweep. Colours come from CSS. */
export function Logo({ size }: { size: number }) {
  const sweep = useId();
  return (
    <svg className="logo" aria-hidden="true" viewBox="6 3 34 42" width={size * 34 / 42} height={size} fill="none" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={sweep} gradientUnits="userSpaceOnUse" x1="20" y1="6" x2="36" y2="42">
          <stop className="logo-light" />
          <stop className="logo-deep" offset="1" />
        </linearGradient>
      </defs>
      <path className="logo-upright" pathLength="1" d="M11 41V7.5" />
      <path pathLength="1" stroke={`url(#${sweep})`} d="M22 7.5h5.5a9 9 0 0 1 0 18H22L36 41" />
    </svg>
  );
}
