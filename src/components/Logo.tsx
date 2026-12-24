export function LogoMark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="3" fill="#131713" />
      <path d="M8 9v14h11" stroke="#f5f2ea" strokeWidth="2.2" strokeLinecap="square" />
      <path d="M13 19c2.2-4.2 4.6-6.4 10-7.6" stroke="#a4712a" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15 23.5c4.6.4 8.2-.9 10-4" stroke="#f5f2ea" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}
