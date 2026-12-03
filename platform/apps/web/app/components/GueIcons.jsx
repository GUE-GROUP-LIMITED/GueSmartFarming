const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

function Svg({ className = "i", children, viewBox = "0 0 24 24" }) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true" {...strokeProps}>
      {children}
    </svg>
  );
}

export function IconLeaf({ className = "i" }) {
  return (
    <svg className={className} viewBox="0 0 28 28" aria-hidden="true" style={{ fill: "var(--green)", stroke: "none" }}>
      <path d="M14 25c0-7 1.5-13 11-17 .5 9-3 15-11 17z" />
      <path d="M14 25C14 17 12 11 3 8c0 8 5 14 11 17z" opacity=".8" />
    </svg>
  );
}

export function IconArrow({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Svg>
  );
}

export function IconArrowLeft({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </Svg>
  );
}

export function IconCart({ className = "i" }) {
  return (
    <Svg className={className}>
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </Svg>
  );
}

export function IconMenu({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function IconSearch({ className = "i" }) {
  return (
    <Svg className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </Svg>
  );
}

export function IconLeafBig({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </Svg>
  );
}

export function IconBook({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="m15 11-1 9M19 11l-4-7M2 11h20M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4M4.5 15.5h15M5 11l4-7M9 11l1 9" />
    </Svg>
  );
}

export function IconSparkle({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </Svg>
  );
}

export function IconHeart({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </Svg>
  );
}

export function IconChat({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.2-5.3A8.5 8.5 0 1 1 21 11.5z" />
    </Svg>
  );
}

export function IconFish({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="M3 12c3-4.5 7-6.5 11.5-6.5 3 0 5.5 2 7.5 6.5-2 4.5-4.5 6.5-7.5 6.5C10 18.5 6 16.5 3 12z" />
      <path d="M18.5 12H22" />
      <path d="m22 9.5 1.5 2.5-1.5 2.5" />
      <circle cx="8.5" cy="11" r="0.4" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconPig({ className = "i" }) {
  return (
    <Svg className={className}>
      <ellipse cx="12" cy="14" rx="8" ry="6" />
      <path d="M9 9.5c0-2 1.5-3.5 3-3.5s3 1.5 3 3.5" />
      <circle cx="8" cy="12" r="0.4" fill="currentColor" stroke="none" />
      <circle cx="16" cy="12" r="0.4" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="15.5" rx="2.6" ry="2" />
      <circle cx="11" cy="15.5" r="0.4" fill="currentColor" stroke="none" />
      <circle cx="13" cy="15.5" r="0.4" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconUser({ className = "i" }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </Svg>
  );
}

export function IconPhone({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </Svg>
  );
}

export function IconMail({ className = "i" }) {
  return (
    <Svg className={className}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 5L2 7" />
    </Svg>
  );
}

export function IconPin({ className = "i" }) {
  return (
    <Svg className={className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </Svg>
  );
}
