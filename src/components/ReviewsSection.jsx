import ReviewCard from "./ReviewCard";

export default function ReviewsSection({ reviews = [] }) {
  return (
    <section id="reviews" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          What Plant Lovers Say
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((item) => (
            <ReviewCard
              key={item.id}
              name={item.name}
              avatar={item.avatar}
              rating={item.rating}
              text={item.text}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
