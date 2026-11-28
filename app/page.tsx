import { MarketDrawing } from "@/components/market-drawing";
import { Ticker } from "@/components/ticker";
import { Warehouse } from "@/components/warehouse";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-copper/40 underline-offset-4 hover:decoration-copper"
    >
      {children}
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}

export default function HomePage() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <main id="contenido">
        <section id="inicio" className={`${wrap} relative flex flex-col pt-6 lg:pt-8`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_62%,rgb(227_154_74/0.16),transparent_58%)]"
          />
          <header className="relative flex items-center justify-between gap-4">
            <a href="#inicio" className="font-mono text-sm tracking-wide">
              marcelo.ooo
            </a>
            <nav className="flex items-center gap-5 text-sm text-muted" aria-label="Secciones">
              <a href="#trabajo" className="hover:text-paper">
                Trabajo
              </a>
              <a href="#contacto" className="hover:text-paper">
                Contacto
              </a>
            </nav>
          </header>

          <div className="relative grid items-end gap-10 pt-12 pb-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 lg:pt-16 lg:pb-16">
            <div>
              <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                <span className="inline-block size-1.5 bg-copper" aria-hidden="true" />
                San Pedro Garza García
              </p>
              <h1 className="mt-5 font-display text-[clamp(4.5rem,16vw,6.75rem)] leading-[0.82] tracking-[-0.045em] lg:text-7xl xl:text-8xl">
                <span className="block">Marcelo</span>
                <span className="block italic">Torres</span>
              </h1>
              <p className="mt-6 max-w-[12em] text-pretty text-[1.65rem] leading-snug sm:max-w-sm sm:text-3xl">
                Bienes raíces industriales, performance marketing y software con IA.
              </p>
              <p className="mt-4 text-muted">
                Ingeniero mecánico por el Tec de Monterrey.
              </p>
              <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-paper/15 pt-6">
                <div>
                  <dd className="font-mono text-4xl tracking-tight tabular-nums sm:text-5xl">
                    27
                  </dd>
                  <dt className="mt-1 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                    Años
                  </dt>
                </div>
                <div>
                  <dd className="font-mono text-4xl tracking-tight tabular-nums sm:text-5xl">
                    03
                  </dd>
                  <dt className="mt-1 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                    Frentes
                  </dt>
                </div>
                <div>
                  <dd className="font-mono text-4xl tracking-tight tabular-nums sm:text-5xl">
                    02
                  </dd>
                  <dt className="mt-1 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                    Nombres
                  </dt>
                </div>
              </dl>
            </div>
            <Warehouse />
          </div>
        </section>

        <Ticker />

        <section id="trabajo" className={`${wrap} scroll-mt-8 py-20 sm:py-28`}>
          <p className="font-mono text-[11px] tracking-[0.22em] text-copper uppercase">01</p>
          <h2 className="mt-3 font-display text-4xl tracking-[-0.03em] sm:text-5xl">
            En qué ando
          </h2>
          <div className="mt-10 grid border border-paper/15 sm:grid-cols-3">
            <article className="border-b border-paper/15 p-6 transition-colors hover:bg-paper/[0.03] sm:border-r sm:border-b-0 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-copper">01</p>
              <h3 className="mt-6 font-display text-3xl tracking-[-0.03em]">Grupo Turme</h3>
              <p className="mt-2 text-sm text-muted">Director comercial</p>
              <p className="mt-4 text-pretty leading-relaxed">
                Desarrolladora familiar: terrenos industriales, parques y naves. Yo
                llevo la parte comercial.
              </p>
            </article>
            <article className="border-b border-paper/15 p-6 transition-colors hover:bg-paper/[0.03] sm:border-r sm:border-b-0 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-copper">02</p>
              <h3 className="mt-6 font-display text-3xl tracking-[-0.03em]">Handle</h3>
              <p className="mt-2 text-sm text-muted">Performance marketing</p>
              <p className="mt-4 text-pretty leading-relaxed">
                Freelance para <ExternalLink href="https://usehandle.ai">usehandle.ai</ExternalLink>.
                Armo campañas y las mido por resultado.
              </p>
            </article>
            <article className="p-6 transition-colors hover:bg-paper/[0.03] sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-copper">03</p>
              <h3 className="mt-6 font-display text-3xl tracking-[-0.03em]">Nevometrics</h3>
              <p className="mt-2 text-sm text-muted">Con mi socio</p>
              <p className="mt-4 text-pretty leading-relaxed">
                Lo estamos construyendo. Software, del lado de hacerlo con IA.
              </p>
            </article>
          </div>
        </section>

        <section className={`${wrap} scroll-mt-8 border-t border-paper/15 py-20 sm:py-28`}>
          <p className="font-mono text-[11px] tracking-[0.22em] text-copper uppercase">02</p>
          <h2 className="mt-3 font-display text-4xl tracking-[-0.03em] sm:text-5xl">
            Dos nombres
          </h2>
          <p className="mt-5 max-w-xl text-pretty leading-relaxed text-paper/90">
            Invierto a largo plazo. Nu Holdings y Mercado Libre son de las que más
            me gustan. Esto es un dibujo: no es el precio, no es el rendimiento y
            no es una recomendación.
          </p>
          <div className="mt-10">
            <MarketDrawing />
          </div>
        </section>

        <section className={`${wrap} scroll-mt-8 border-t border-paper/15 py-20 sm:py-28`}>
          <p className="font-mono text-[11px] tracking-[0.22em] text-copper uppercase">03</p>
          <h2 className="mt-3 font-display text-4xl tracking-[-0.03em] sm:text-5xl">
            Con qué lo armo
          </h2>
          <ul className="mt-10 grid border border-paper/15 sm:grid-cols-2">
            <li className="border-b border-paper/15 px-6 py-8 sm:border-r sm:border-b-0 sm:px-8">
              <p className="font-display text-4xl tracking-[-0.03em] sm:text-5xl">Cursor</p>
            </li>
            <li className="px-6 py-8 sm:px-8">
              <p className="font-display text-4xl tracking-[-0.03em] sm:text-5xl">Claude</p>
            </li>
          </ul>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Las uso para construir software. No son patrocinios ni afiliaciones.
          </p>
        </section>

        <section id="contacto" className={`${wrap} scroll-mt-8 border-t border-paper/15 py-20 sm:py-28`}>
          <p className="font-mono text-[11px] tracking-[0.22em] text-copper uppercase">04</p>
          <h2 className="mt-3 font-display text-4xl tracking-[-0.03em] sm:text-5xl">
            Si quieres escribir
          </h2>
          <a
            href="mailto:tmarcelo630@gmail.com"
            className="mt-8 block w-fit max-w-full font-display text-[clamp(1.35rem,7.2vw,3.5rem)] leading-tight tracking-[-0.03em] underline decoration-copper/40 underline-offset-[0.12em] hover:decoration-copper"
          >
            tmarcelo630@gmail.com
          </a>
          <p className="mt-8 text-muted">
            GitHub ·{" "}
            <ExternalLink href="https://github.com/8mt8">github.com/8mt8</ExternalLink>
          </p>
        </section>
      </main>
      <footer className="border-t border-paper/15">
        <div className={`${wrap} flex flex-col gap-2 py-6 font-mono text-xs tracking-wide text-muted sm:flex-row sm:items-center sm:justify-between`}>
          <p>Marcelo Torres · San Pedro Garza García</p>
          <p>© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </>
  );
}
