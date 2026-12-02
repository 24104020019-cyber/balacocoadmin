import Link from "next/link";

export function CoconutMark({ size = 42 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="ورقة المعاني"
      role="img"
    >
      <path
        d="M52 8C32 8 15 18 10 35c-3 11 5 21 16 20C43 53 55 33 52 8Z"
        fill="#78977C"
      />
      <path
        d="M14 51C24 40 35 27 48 13"
        stroke="#F4F8F1"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M27 39C26 32 21 27 16 25M35 30C34 23 37 18 42 14M22 45C17 43 14 40 12 36"
        stroke="#DCEBDD"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Brand({ compact = false, tagline = "Belajar Balaghah, Temukan Makna" }: { compact?: boolean; tagline?: string }) {
  return (
    <Link href="/" className={`brand ${compact ? "brand-compact" : ""}`} aria-label="ورقة المعاني">
      <CoconutMark size={compact ? 34 : 42} />
      <span className="brand-wordmark">
        <strong lang="ar" dir="rtl">ورقة المعاني</strong>
        {!compact && <small>{tagline}</small>}
      </span>
    </Link>
  );
}
