// The X emblem, drawn as inline SVG. Matches the client's stated geometry:
// "defined by the precision of its parallel lines and the interplay of
// intersecting forms". Two groups of 5 parallel strokes, one going \ and
// one going /, intersecting in the centre.
//
// Rendered in currentColor so it adopts whatever text colour its parent
// uses — black on light sections, chalk on dark sections, champagne when
// a parent overrides via text-champagne.

export function XEmblem({
  size = 200,
  strokeWidth = 1.2
}: {
  size?: number | string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden
      className="block"
    >
      <g
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        fill="none"
      >
        {/* Stripe A: upper-left → lower-right, 5 parallel lines */}
        {[-5, -2.5, 0, 2.5, 5].map((offset) => (
          <line
            key={`a${offset}`}
            x1={20 + offset}
            y1={20}
            x2={80 + offset}
            y2={80}
          />
        ))}
        {/* Stripe B: upper-right → lower-left, 5 parallel lines */}
        {[-5, -2.5, 0, 2.5, 5].map((offset) => (
          <line
            key={`b${offset}`}
            x1={80 + offset}
            y1={20}
            x2={20 + offset}
            y2={80}
          />
        ))}
      </g>
    </svg>
  );
}
