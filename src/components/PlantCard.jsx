import Image from "next/image";

export default function PlantCard({ name, desc, price, image, showBag = false }) {
  return (
    <article className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-white/18 hover:bg-white/7 hover:shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
      <div className="relative aspect-square w-full overflow-hidden bg-forest-900/50">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-white">{name}</h3>
            <p className="mt-1 line-clamp-2 text-xs leading-5 text-white/48">{desc}</p>
          </div>
          {showBag && (
            <button
              type="button"
              aria-label={`Add ${name} to cart`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/7 text-white/80 transition-all duration-200 hover:border-green-accent/40 hover:bg-green-accent hover:text-forest-950"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </button>
          )}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-white/8 pt-3">
          <p className="text-sm font-semibold text-white">Rs. {price}/-</p>
          <span className="text-xs uppercase tracking-[0.3em] text-white/40">In stock</span>
        </div>
      </div>
    </article>
  );
}
