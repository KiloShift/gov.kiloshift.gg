import Image from "next/image";

/**
 * Logo component for simd-governance
 * Based on dashboard Logo component with kiloshift branding
 */
export default function Logo({
  width = 180,
  height = 20,
  className = "",
}: {
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 180 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "block" }}
    >
      <defs>
        <clipPath id="clip0_435_1262">
          <rect width="180" height="20" fill="white" />
        </clipPath>
        <mask
          id="mask0_435_1262"
          type="luminance"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="180"
          height="20"
        >
          <path d="M180 0H0V20H180V0Z" fill="white" />
        </mask>
      </defs>
      <g clipPath="url(#clip0_435_1262)">
        <g mask="url(#mask0_435_1262)">
          {/* Logo glyph arrows - Original fast-forward design */}
          <path
            d="M4 4.00013H0V0.000131835H4V4.00013Z"
            fill="#00FFFF"
          />
          <path
            d="M15.9997 4H11.9997V0H15.9997V4Z"
            fill="#00FFFF"
          />
          <path
            d="M7.99987 8.00013H4V4.00013H7.99987V8.00013Z"
            fill="#00FFFF"
          />
          <path
            d="M19.9996 7.99987H15.9997V4H19.9997L19.9996 7.99987Z"
            fill="#00FFFF"
          />
          <path
            d="M11.9999 12H7.99987V8.00013H11.9999V12Z"
            fill="#00FFFF"
          />
          <path
            d="M23.9996 11.9999H19.9997L19.9996 7.99987H23.9996V11.9999Z"
            fill="#00FFFF"
          />
          <path
            d="M7.99987 16H4V12H7.99987V16Z"
            fill="#00FFFF"
          />
          <path
            d="M19.9997 15.9999H15.9997V11.9999H19.9997V15.9999Z"
            fill="#00FFFF"
          />
          <path
            d="M4 20H0V16H4V20Z"
            fill="#00FFFF"
          />
          <path
            d="M15.9997 19.9999H11.9997V15.9999H15.9997V19.9999Z"
            fill="#00FFFF"
          />
          
          {/* kiloshift text - aligned with arrow center */}
          <text
            x="42"
            y="10"
            fill="#EFF1F6"
            fontSize="19"
            fontFamily="ui-monospace, 'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', 'Fira Mono', 'Droid Sans Mono', 'Source Code Pro', monospace"
            fontWeight="500"
            letterSpacing="2px"
            textAnchor="start"
            dominantBaseline="central"
            style={{
              fontVariantLigatures: "none",
              fontFeatureSettings: '"liga" 0, "calt" 0',
              textRendering: "geometricPrecision",
            }}
          >
            kiloshift
          </text>
        </g>
      </g>
    </svg>
  );
}

