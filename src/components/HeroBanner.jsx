import Image from "next/image";
import Button from "./Button";

export default function HeroBanner({ data }) {
  return (
    <section id="hero" className="relative overflow-hidden pt-28 pb-18 lg:pt-32 lg:pb-24">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(140,241,90,0.1),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(255,255,255,0.08),transparent_20%)]" />
        <div className="absolute -right-48 top-12 h-[32rem] w-[32rem] rounded-full bg-green-accent/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-white/65 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-green-accent shadow-[0_0_0_6px_rgba(140,241,90,0.16)]" />
              Indoor and outdoor selection
            </div>

            <div>
              <h1 className="section-title max-w-xl text-[clamp(3.4rem,7vw,6.8rem)] font-bold leading-[0.96] tracking-[-0.05em]">
                {data.heading}
              </h1>
              <p className="mt-6 max-w-lg text-base leading-8 text-white/70">
                {data.subtext}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button variant="solid">{data.primaryBtn}</Button>
              <button
                type="button"
                aria-label="Play brand video"
                className="inline-flex items-center gap-3 text-sm text-white/72 transition-colors hover:text-white"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-white/5 transition-colors hover:bg-white/10">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </span>
                <span className="text-sm">{data.liveDemoText}</span>
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="surface-card rounded-2xl px-4 py-3">
                <p className="text-xs uppercase tracking-[0.28em] text-white/45">Fresh stock</p>
                <p className="mt-1 text-sm font-medium">Updated every week</p>
              </div>
              <div className="surface-card rounded-2xl px-4 py-3">
                <p className="text-xs uppercase tracking-[0.28em] text-white/45">Fast dispatch</p>
                <p className="mt-1 text-sm font-medium">Careful packaging</p>
              </div>
              <div className="surface-card rounded-2xl px-4 py-3">
                <p className="text-xs uppercase tracking-[0.28em] text-white/45">Trusted by</p>
                <p className="mt-1 text-sm font-medium">1,200+ plant lovers</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-10 h-44 w-44 rounded-full bg-green-accent/12 blur-3xl" />

            <div className="relative mx-auto max-w-[31rem] rounded-[2.25rem] border border-white/10 bg-white/5 p-3 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
                <Image
                  src={data.bgImage}
                  alt="hero background"
                  fill
                  priority
                  className="object-cover opacity-80"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_20%,rgba(140,241,90,0.22),transparent_32%)]" />
              </div>

              <div className="absolute -left-8 bottom-8 hidden w-60 rounded-3xl border border-white/10 bg-forest-900/92 p-4 shadow-2xl shadow-black/25 sm:block">
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 overflow-hidden rounded-2xl">
                    <Image
                      src={data.floatingPlant.image}
                      alt={data.floatingPlant.name}
                      fill
                      loading="eager"
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.28em] text-white/45">{data.floatingPlant.label}</p>
                    <p className="truncate text-sm font-semibold">{data.floatingPlant.name}</p>
                  </div>
                </div>
              </div>

              <div className="absolute right-4 top-4 w-56 rounded-3xl border border-white/10 bg-white/8 p-4 shadow-2xl shadow-black/25 backdrop-blur-sm">
                <div>
                  <p className="text-sm font-semibold">{data.review.name}</p>
                  <div className="mt-0.5 flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#FACC15">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-white/58">{data.review.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
