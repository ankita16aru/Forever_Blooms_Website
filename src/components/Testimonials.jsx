import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useMemo, useState } from "react";

const testimonials = [
  {
    name: "Ananya Mehra",
    occasion: "Birthday bouquet",
    review:
      "The blush rose bouquet felt incredibly personal. My sister still keeps it on her desk, and everyone asks where it came from.",
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80)",
  },
  {
    name: "Rhea Kapoor",
    occasion: "Custom bridal gift",
    review:
      "Forever Blooms matched my wedding palette beautifully. The craftsmanship was delicate, thoughtful, and genuinely premium.",
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80)",
  },
  {
    name: "Mira Shah",
    occasion: "Anniversary hamper",
    review:
      "The hamper arrived perfectly packed with the softest florals. It looked like something from a boutique studio in Paris.",
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80)",
  },
  {
    name: "Kiara Thomas",
    occasion: "Personalized tulips",
    review:
      "I loved how the team helped me choose colors. The final bouquet felt modern, romantic, and made to last.",
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80)",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial = testimonials[activeIndex];

  const goToPrevious = () => {
    setActiveIndex((index) =>
      index === 0 ? testimonials.length - 1 : index - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((index) =>
      index === testimonials.length - 1 ? 0 : index + 1
    );
  };

  const visibleTestimonials = useMemo(
    () => [
      testimonials[activeIndex],
      testimonials[(activeIndex + 1) % testimonials.length],
      testimonials[(activeIndex + 2) % testimonials.length],
    ],
    [activeIndex]
  );

  return (
    <section className="overflow-hidden bg-gradient-to-b from-white via-[#fffaf7] to-[#f4f7ef] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b98b73]">
            Customer Stories
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#2f2a25] sm:text-5xl">
            Loved long after the moment
          </h2>
          <p className="mt-4 text-base leading-7 text-[#6b6259]">
            Thoughtful reviews from customers who chose Forever Blooms for
            birthdays, weddings, anniversaries, and keepsake gifting.
          </p>
        </div>

        <div className="relative mt-14 lg:hidden">
          <TestimonialCard testimonial={activeTestimonial} featured />

          <div className="mt-6 flex items-center justify-between">
            <CarouselButton label="Previous review" onClick={goToPrevious}>
              <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
            </CarouselButton>

            <div className="flex items-center gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  aria-label={`Show review from ${testimonial.name}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4 ${
                    activeIndex === index
                      ? "w-8 bg-[#b98b73]"
                      : "w-2.5 bg-[#ead7cf]"
                  }`}
                />
              ))}
            </div>

            <CarouselButton label="Next review" onClick={goToNext}>
              <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
            </CarouselButton>
          </div>
        </div>

        <div className="relative mt-14 hidden lg:block">
          <div className="grid grid-cols-3 gap-6">
            {visibleTestimonials.map((testimonial, index) => (
              <TestimonialCard
                key={`${testimonial.name}-${activeIndex}`}
                testimonial={testimonial}
                featured={index === 0}
              />
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <CarouselButton label="Previous reviews" onClick={goToPrevious}>
              <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
            </CarouselButton>

            <CarouselButton label="Next reviews" onClick={goToNext}>
              <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
            </CarouselButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, featured = false }) {
  return (
    <article
      className={`group rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-[0_20px_60px_rgba(120,83,74,0.08)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_90px_rgba(185,139,115,0.18)] ${
        featured ? "lg:bg-[#fff7f3]" : ""
      }`}
    >
      <div className="flex items-center gap-1 text-[#c9a46a]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className="h-4 w-4 fill-current"
            strokeWidth={1.8}
          />
        ))}
      </div>

      <p className="mt-6 font-serif text-2xl leading-snug text-[#2f2a25]">
        “{testimonial.review}”
      </p>

      <div className="mt-8 flex items-center gap-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          loading="lazy"
          className="h-14 w-14 rounded-full object-cover ring-4 ring-[#fff3ef]"
        />

        <div>
          <h3 className="font-semibold text-[#2f2a25]">{testimonial.name}</h3>
          <p className="mt-1 text-sm text-[#8f705f]">
            {testimonial.occasion}
          </p>
        </div>
      </div>
    </article>
  );
}

function CarouselButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-12 w-12 place-items-center rounded-full border border-[#ead7cf] bg-white/80 text-[#4f4942] shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-[#c9a46a] hover:text-[#b98b73] hover:shadow-[0_16px_40px_rgba(185,139,115,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
    >
      {children}
    </button>
  );
}
