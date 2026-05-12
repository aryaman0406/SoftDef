import Image from "next/image";
import Button from "./Button";

export default function O2Section({ data }) {
  return (
    <section id="o2" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="section-eyebrow mb-4">Air friendly</p>
          <h2 className="section-title text-3xl font-bold sm:text-4xl">{data.heading}</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/58">{data.subheading}</p>
        </div>

        <div className="surface-card grid grid-cols-1 items-center gap-10 rounded-[2rem] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[1.75rem] lg:mx-0">
            <Image
              src={data.image}
              alt="O2 plant"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <div className="space-y-5">
            <p className="section-eyebrow">Natural air purifier</p>
            <h3 className="text-2xl font-bold sm:text-3xl">
              We have an Air-Enriched for Plants
            </h3>
            <p className="max-w-xl text-sm leading-7 text-white/60 sm:text-base">{data.description}</p>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xl font-semibold">Rs. {data.price}/-</p>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-white/50">
                Best seller
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline">Buy Now</Button>
              <button
                type="button"
                aria-label="Save featured O2 plant"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/7 text-white/78 transition-all hover:border-green-accent/40 hover:bg-green-accent hover:text-forest-950"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
