import Image from "next/image";

export default function PlantCard({ name, desc, price, image }) {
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
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-white">{name}</h3>
          <p className="mt-1 line-clamp-2 text-xs leading-5 text-white/48">{desc}</p>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-white/8 pt-3">
          <p className="text-sm font-semibold text-white">Rs. {price}/-</p>
          <span className="text-xs uppercase tracking-[0.3em] text-white/40">In stock</span>
        </div>
      </div>
    </article>
  );
}
