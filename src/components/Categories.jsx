import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    name: "Tulips",
    description: "Soft, sculptural blooms in blush and cream",
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1000&q=80)",
    span: "lg:col-span-2",
  },
  {
    name: "Roses",
    description: "Timeless elegance, hand-tied to order",
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1518709779341-56cf4535e94b?auto=format&fit=crop&w=1000&q=80)",
    span: "lg:col-span-1",
  },
  {
    name: "Sunflowers",
    description: "Warm, radiant statement arrangements",
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1470509037663-253afd7f0f51?auto=format&fit=crop&w=1000&q=80)",
    span: "lg:col-span-1",
  },
  {
    name: "Lilies",
    description: "Graceful fragrance for quiet luxury",
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1000&q=80)",
    span: "lg:col-span-1",
  },
  {
    name: "Keychains",
    description: "Miniature forever blooms to carry daily",
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1000&q=80)",
    span: "lg:col-span-1",
  },
  {
    name: "Gift Hampers",
    description: "Curated blooms paired with fine keepsakes",
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1000&q=80)",
    span: "lg:col-span-2",
  },
];

export default function Categories() {
  return (
    <section className="bg-[#fffaf7] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b98b73]">
            Explore
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#2f2a25] sm:text-5xl">
            Shop by category
          </h2>
          <p className="mt-4 text-base leading-7 text-[#6b6259]">
            From everlasting bouquets to gifts made to keep, find the blooms
            suited to your moment.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[19rem]">
          {categories.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ name, description, image, span }) {
  return (
    <a
      href={`#${name.toLowerCase().replace(/\s+/g, "-")}`}
      className={`group relative block h-64 overflow-hidden rounded-[2rem] shadow-[0_20px_60px_rgba(120,83,74,0.1)] outline-none transition duration-500 hover:shadow-[0_30px_80px_rgba(185,139,115,0.24)] focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4 sm:h-72 lg:h-full ${span}`}
    >
      <img
        src={image}
        alt={`${name} — Forever Blooms category`}
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#2f2a25]/80 via-[#2f2a25]/10 to-transparent transition duration-500 group-hover:from-[#2f2a25]/85" />

      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
        <div>
          <h3 className="font-serif text-2xl text-white sm:text-3xl">
            {name}
          </h3>
          <p className="mt-1 max-w-xs text-sm leading-5 text-white/75 opacity-0 transition duration-500 group-hover:opacity-100">
            {description}
          </p>
        </div>

        <span className="grid h-10 w-10 shrink-0 -translate-y-1 place-items-center rounded-full bg-white text-[#2f2a25] opacity-0 shadow-md transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
        </span>
      </div>
    </a>
  );
}
