export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="none" stroke="url(#lg)" strokeWidth="1.5" />
      <polygon points="16,7 24,11.5 24,20.5 16,25 8,20.5 8,11.5" fill="url(#lgfill)" opacity="0.15" />
      <text x="11" y="21" fontSize="12" fontWeight="800" fill="url(#lg)" fontFamily="Outfit,sans-serif">V</text>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id="lgfill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>
    </svg>
  )
}