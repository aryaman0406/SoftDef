import Image from "next/image";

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
            <div className="pt-1 text-xs uppercase tracking-[0.28em] text-white/45">
              Featured naturally purifying plant
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
