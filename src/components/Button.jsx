export default function Button({ children, variant = "outline", className = "", ...props }) {
  const base = "inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-all duration-300 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-accent/60";

  const variants = {
    outline: "rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm text-white hover:border-white/35 hover:bg-white/10",
    solid: "rounded-full bg-white px-6 py-3 text-sm font-semibold text-forest-950 hover:bg-white/90",
  };

  const finalClass = `${base} ${variants[variant] || variants.outline} ${className}`;

  return (
    <button className={finalClass} {...props}>
      {children}
    </button>
  );
}
