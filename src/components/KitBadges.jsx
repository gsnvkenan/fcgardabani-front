export function JerseyIcon({ color = '#D62828', label }) {
  return (
    <svg
      className="player-kit-svg player-kit-svg--jersey"
      viewBox="0 0 24 24"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path
        d="M8.5 4L5 6.2L2.5 9.8L5.6 11.8L7.2 9.4V20H16.8V9.4L18.4 11.8L21.5 9.8L19 6.2L15.5 4C14.7 5.2 13.4 5.9 12 5.9C10.6 5.9 9.3 5.2 8.5 4Z"
        fill={color}
        stroke="#1B1F24"
        strokeOpacity="0.45"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ShortsIcon({ color = '#FFFFFF', label }) {
  return (
    <svg
      className="player-kit-svg player-kit-svg--shorts"
      viewBox="0 0 24 24"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path
        d="M5.5 5H18.5L20 18.5L14 19L12 12L10 19L4 18.5L5.5 5Z"
        fill={color}
        stroke="#1B1F24"
        strokeOpacity="0.45"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function KitBadges({ jerseyColor, jerseyHex, shortsColor, shortsHex, jerseyLabel, shortsLabel }) {
  if (!jerseyColor && !shortsColor) return null

  return (
    <div className="player-kit-side" title={`${jerseyLabel}: ${jerseyColor || ''} · ${shortsLabel}: ${shortsColor || ''}`}>
      {jerseyColor && (
        <JerseyIcon
          color={jerseyHex || '#D62828'}
          label={`${jerseyLabel}: ${jerseyColor}`}
        />
      )}
      {shortsColor && (
        <ShortsIcon
          color={shortsHex || '#FFFFFF'}
          label={`${shortsLabel}: ${shortsColor}`}
        />
      )}
    </div>
  )
}
