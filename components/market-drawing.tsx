const NU =
  "M16 186 C84 182, 118 140, 168 146 C228 154, 250 102, 312 92 C372 82, 398 128, 458 90 C526 46, 572 58, 632 34 C676 16, 700 22, 704 20";

const MELI =
  "M16 174 C104 170, 156 158, 224 146 C304 132, 348 140, 420 116 C498 90, 552 96, 624 80 C668 70, 690 66, 704 62";

export function MarketDrawing() {
  return (
    <figure>
      <div className="flex flex-col border border-paper/15 bg-panel px-4 py-5 sm:px-8 sm:py-7">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 font-mono text-xs">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <p>
              <span className="text-copper">$NU</span>{" "}
              <span className="text-muted">Nu Holdings</span>
            </p>
            <p>
              <span className="text-tide">$MELI</span>{" "}
              <span className="text-muted">Mercado Libre</span>
            </p>
          </div>
          <p className="text-muted">Ilustración</p>
        </div>
        <svg
          viewBox="0 0 720 220"
          className="mt-4 h-auto w-full"
          aria-hidden="true"
          focusable="false"
        >
          <g className="plot plot-faint">
            <path d="M16 28 H704" />
            <path d="M16 76 H704" />
            <path d="M16 124 H704" />
            <path d="M16 176 H704" />
            <path d="M16 200 H704" />
          </g>
          <path d={NU} className="chart-line chart-nu" />
          <path d={MELI} className="chart-line chart-meli" />
          <circle cx="704" cy="20" r="3.5" className="chart-dot chart-dot-nu" />
          <circle cx="704" cy="62" r="3.5" className="chart-dot chart-dot-meli" />
        </svg>
      </div>
      <figcaption className="sr-only">
        Dibujo de dos curvas, una para Nu Holdings y otra para Mercado Libre. No
        representa precios, rendimiento ni una recomendación.
      </figcaption>
    </figure>
  );
}
