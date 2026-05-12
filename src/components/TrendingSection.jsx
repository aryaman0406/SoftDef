import Image from "next/image";
import Button from "./Button";

export default function TrendingSection({ plants = [] }) {
  return (
    <section id="trending" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="section-eyebrow mb-4">Fresh picks</p>
          <h2 className="section-title text-3xl font-bold sm:text-4xl">Trending Plant Picks</h2>
        </div>

        <div className="flex flex-col gap-16">
          {plants.map((item, idx) => (
            <div
              key={item.id}
              className={`surface-card grid grid-cols-1 items-center gap-8 rounded-[2rem] p-6 sm:p-8 lg:gap-10 lg:p-10 ${
                idx % 2 === 0 ? "lg:grid-cols-[0.92fr_1.08fr]" : "lg:grid-cols-[1.08fr_0.92fr]"
              }`}
            >
              <div className={`relative aspect-square w-full max-w-md overflow-hidden rounded-[1.5rem] ${idx % 2 !== 0 ? "lg:order-2 lg:justify-self-end" : ""}`}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              <div className={`space-y-5 ${idx % 2 !== 0 ? "lg:order-1" : ""}`}>
                <p className="section-eyebrow">Trending Now</p>
                <h3 className="text-2xl font-bold sm:text-3xl">{item.name}</h3>
                <p className="max-w-xl text-sm leading-7 text-white/60 sm:text-base">{item.desc}</p>
                <div className="flex items-center gap-4">
                  <p className="text-xl font-semibold">Rs. {item.price}/-</p>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-white/50">
                    Limited stock
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="outline">Explore</Button>
                  <button
                    type="button"
                    aria-label={`Add ${item.name} to cart`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/7 text-white/78 transition-all hover:border-green-accent/40 hover:bg-green-accent hover:text-forest-950"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                      <path d="M3 6h18" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
