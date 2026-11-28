const ITEMS = [
  "27 años",
  "03 frentes",
  "02 nombres",
  "Terrenos",
  "Parques",
  "Naves",
  "Performance",
  "Software con IA",
  "$NU",
  "$MELI",
  "Largo plazo",
];

function Row() {
  return (
    <ul className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-4 whitespace-nowrap">{item}</span>
          <span
            className="inline-block size-1 bg-copper/80"
            aria-hidden="true"
          />
        </li>
      ))}
    </ul>
  );
}

export function Ticker() {
  return (
    <div className="ticker overflow-hidden border-y border-paper/15 py-3" aria-hidden="true">
      <div className="ticker-track font-mono text-xs tracking-wide text-paper/80">
        <Row />
        <Row />
      </div>
    </div>
  );
}
