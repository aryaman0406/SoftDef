import PlantCard from "./PlantCard";

export default function TopSelling({ plants = [] }) {
  return (
    <section id="top-selling" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Best Sellers
        </h2>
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
