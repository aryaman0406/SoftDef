import Image from "next/image";

export default function ReviewCard({ name, rating, text }) {
  return (
    <article className="surface-card rounded-[1.5rem] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(0,0,0,0.2)]">
      <div>
        <p className="text-sm font-semibold text-white">{name}</p>
        <div className="mt-0.5 flex gap-0.5">
          {[...Array(rating)].map((_, i) => (
            <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FACC15">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm leading-7 text-white/58">{text}</p>
    </article>
  );
}
