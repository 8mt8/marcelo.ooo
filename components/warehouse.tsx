function Line({
  d,
  delay = "0s",
  className = "",
}: {
  d: string;
  delay?: string;
  className?: string;
}) {
  return (
    <path
      d={d}
      pathLength={1}
      className={`draw ${className}`}
      style={{ animationDelay: delay }}
    />
  );
}

function Window({
  x,
  y,
  delay,
  lit = false,
  glowDelay = "0s",
}: {
  x: number;
  y: number;
  delay: string;
  lit?: boolean;
  glowDelay?: string;
}) {
  if (lit) {
    return (
      <rect
        x={x}
        y={y}
        width="18"
        height="16"
        className="glow"
        style={{ animationDelay: glowDelay }}
      />
    );
  }

  return (
    <rect
      x={x}
      y={y}
      width="18"
      height="16"
      pathLength={1}
      className="draw"
      style={{ animationDelay: delay }}
    />
  );
}

function Door({ x, delay }: { x: number; delay: string }) {
  const top = 276;
  const bottom = 324;
  const width = 46;
  const slats = [0.28, 0.48, 0.68, 0.84].map((t) => {
    const y = top + (bottom - top) * t;
    return `M${x + 5} ${y} H${x + width - 5}`;
  });

  return (
    <g>
      <Line d={`M${x - 6} ${top - 8} H${x + width + 6}`} delay={delay} />
      <Line d={`M${x} ${bottom} V${top} H${x + width} V${bottom}`} delay={delay} />
      {slats.map((d) => (
        <Line key={d} d={d} delay={delay} className="plot-faint" />
      ))}
    </g>
  );
}

export function Warehouse() {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 960 430"
        className="h-auto w-full"
        role="img"
        aria-label="Dibujo de una elevación de naves industriales, sin escala."
      >
        <defs>
          <pattern id="plot-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M28 0 H0 V28"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              className="text-paper/25"
            />
          </pattern>
          <clipPath id="sheet">
            <rect x="16" y="18" width="928" height="386" />
          </clipPath>
        </defs>

        <rect
          x="16"
          y="18"
          width="928"
          height="386"
          className="fill-paper/[0.025] stroke-paper/20"
          style={{ strokeWidth: 1, vectorEffect: "non-scaling-stroke" }}
        />
        <rect
          x="16"
          y="18"
          width="928"
          height="386"
          fill="url(#plot-grid)"
          clipPath="url(#sheet)"
        />

        <g className="plot">
          <Line d="M40 316 V332 M40 324 H920 M920 316 V332" delay="0.05s" className="plot-copper" />
          <path
            d="M40 348 H920"
            className="plot plot-faint"
            strokeDasharray="7 16"
          />

          <Line d="M40 324 V238 H204 V324" delay="0.18s" />
          <Line
            d="M40 238 L81 182 L122 238 L163 182 L204 238"
            delay="0.38s"
          />
          <Window x={70} y={252} delay="0.55s" lit glowDelay="1.1s" />
          <Window x={154} y={252} delay="0.55s" />

          <Line d="M236 324 V150 H384 V324" delay="0.32s" />
          <Line d="M292 150 V112 H346 V150" delay="0.5s" />
          <Line d="M300 324 V284 H332 V324" delay="0.62s" />
          <Window x={252} y={168} delay="0.7s" />
          <Window x={308} y={168} delay="0.7s" lit glowDelay="1.6s" />
          <Window x={252} y={202} delay="0.74s" lit glowDelay="2.4s" />
          <Window x={308} y={202} delay="0.74s" />
          <Window x={252} y={236} delay="0.78s" />
          <Window x={308} y={236} delay="0.78s" lit glowDelay="0.4s" />
          <Window x={360} y={168} delay="0.7s" lit glowDelay="3.1s" />
          <Window x={360} y={202} delay="0.74s" />
          <Window x={360} y={236} delay="0.78s" lit glowDelay="2s" />

          <Line d="M408 244 H492 V300 H408 Z" delay="0.58s" />
          <Line d="M492 268 H526 V300 H492 Z" delay="0.66s" />
          <Line d="M506 276 H520 V292 H506 Z" delay="0.78s" />
          <circle cx="434" cy="313" r="11" pathLength={1} className="draw" style={{ animationDelay: "0.8s" }} />
          <circle cx="472" cy="313" r="11" pathLength={1} className="draw" style={{ animationDelay: "0.86s" }} />
          <circle cx="508" cy="313" r="11" pathLength={1} className="draw" style={{ animationDelay: "0.92s" }} />

          <Line d="M548 324 V220 H900 V324" delay="0.42s" />
          <Line
            d="M548 220 L592 160 L636 220 L680 160 L724 220 L768 160 L812 220 L856 160 L900 220"
            delay="0.68s"
          />
          <Line d="M636 220 V324" delay="0.8s" className="plot-faint" />
          <Line d="M724 220 V324" delay="0.86s" className="plot-faint" />
          <Line d="M812 220 V324" delay="0.92s" className="plot-faint" />
          <Door x={570} delay="0.95s" />
          <Door x={658} delay="1.05s" />
          <Door x={746} delay="1.15s" />
          <Window x={834} y={236} delay="1s" lit glowDelay="1.3s" />
          <Window x={862} y={236} delay="1s" />

          <Line d="M912 324 V96 H876" delay="1.15s" />
          <rect
            x="858"
            y="102"
            width="18"
            height="12"
            className="glow"
            style={{ animationDelay: "0.2s" }}
          />
        </g>
      </svg>
      <p className="mt-2 text-right font-mono text-[10px] tracking-[0.18em] text-muted uppercase sm:text-[11px]">
        Monterrey · elevación · sin escala
      </p>
    </div>
  );
}
