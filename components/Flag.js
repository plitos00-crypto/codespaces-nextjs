const stars = [];
for (let row = 0; row < 9; row++) {
  const even = row % 2 === 0;
  const count = even ? 6 : 5;
  for (let i = 0; i < count; i++) {
    stars.push([(even ? 2 * i + 1 : 2 * i + 2) * 5, (row + 1) * 5.385]);
  }
}

function FR() {
  return (
    <>
      <rect width="50" height="100" fill="#0055A4" />
      <rect x="50" width="50" height="100" fill="#ffffff" />
      <rect x="100" width="50" height="100" fill="#EF4135" />
    </>
  );
}

function ES() {
  return (
    <>
      <rect width="150" height="100" fill="#AA151B" />
      <rect y="25" width="150" height="50" fill="#F1BF00" />
    </>
  );
}

function US() {
  const h = 100 / 13;
  return (
    <>
      <rect width="150" height="100" fill="#ffffff" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} y={i * 2 * h} width="150" height={h} fill="#B22234" />
      ))}
      <rect width="60" height={7 * h} fill="#3C3B6E" />
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.9" fill="#ffffff" />
      ))}
    </>
  );
}

export default function Flag({ code, className = "" }) {
  return (
    <span
      className={`inline-flex h-4 w-6 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-ink/15 ${className}`}
    >
      <svg viewBox="0 0 150 100" className="block h-full w-full" aria-hidden="true" focusable="false">
        {code === "fr" ? <FR /> : code === "es" ? <ES /> : <US />}
      </svg>
    </span>
  );
}
