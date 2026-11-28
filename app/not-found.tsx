import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-5 sm:px-8">
      <p className="font-mono text-[11px] tracking-[0.22em] text-copper uppercase">
        404
      </p>
      <h1 className="mt-4 font-display text-5xl tracking-[-0.03em] sm:text-6xl">
        Esta página no está.
      </h1>
      <p className="mt-4 max-w-sm text-muted">
        El sitio es una sola página, por ahora.
      </p>
      <Link
        href="/"
        className="mt-8 w-fit underline decoration-copper/50 underline-offset-4 hover:decoration-copper"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
