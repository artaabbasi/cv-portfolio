export default function BorderFrame() {
  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1980 1080"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible' }}
      >
        <path
          d="M 30 10 L 520 10 L 560 50 L 1950 50 Q 1970 50 1970 70 L 1970 1010 Q 1970 1030 1950 1030 L 1460 1030 L 1420 1070 L 30 1070 Q 10 1070 10 1050 L 10 30 Q 10 10 30 10"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
