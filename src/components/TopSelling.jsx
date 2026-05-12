import PlantCard from "./PlantCard";

export default function TopSelling({ plants = [] }) {
  return (
    <section id="top-selling" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="section-eyebrow mb-4">Best in store</p>
          <h2 className="section-title text-3xl font-bold sm:text-4xl">Best Sellers</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map((item) => (
            <PlantCard
              key={item.id}
              name={item.name}
              desc={item.desc}
              price={item.price}
              image={item.image}
              showBag
            />
          ))}
        </div>
      </div>
    </section>
  );
}
