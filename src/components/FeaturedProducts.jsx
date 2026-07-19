import { Heart, ShoppingBag, Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Blush Tulip Keepsake Bouquet",
    price: "₹1,899",
    rating: 4.9,
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=80)",
  },
  {
    id: 2,
    name: "Rose Gold Forever Roses",
    price: "₹2,499",
    rating: 5.0,
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1518709779341-56cf4535e94b?auto=format&fit=crop&w=900&q=80)",
  },
  {
    id: 3,
    name: "Sunlit Sunflower Bundle",
    price: "₹1,699",
    rating: 4.8,
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1470509037663-253afd7f0f51?auto=format&fit=crop&w=900&q=80)",
  },
  {
    id: 4,
    name: "Ivory Lily Petite Bouquet",
    price: "₹1,799",
    rating: 4.9,
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80)",
  },
  {
    id: 5,
    name: "Custom Pastel Celebration Bouquet",
    price: "₹2,899",
    rating: 5.0,
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=80)",
  },
  {
    id: 6,
    name: "Mini Bloom Keychain Pair",
    price: "₹699",
    rating: 4.7,
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=80)",
  },
  {
    id: 7,
    name: "Soft Garden Gift Hamper",
    price: "₹3,299",
    rating: 4.9,
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80)",
  },
  {
    id: 8,
    name: "Romantic Rose Mini Bouquet",
    price: "₹1,299",
    rating: 4.8,
    image:
      "[images.unsplash.com](https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80)",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-gradient-to-b from-[#fffaf7] via-white to-[#f4f7ef] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b98b73]">
              Featured Blooms
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#2f2a25] sm:text-5xl">
              Forever favorites, handcrafted to gift
            </h2>
          </div>

          <a
            href="#shop"
            className="w-fit rounded-full border border-[#ead7cf] bg-white/70 px-5 py-3 text-sm font-semibold text-[#4f4942] shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-[#c9a46a] hover:text-[#b98b73] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
          >
            View all products
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 p-3 shadow-[0_20px_60px_rgba(120,83,74,0.08)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-[0_32px_90px_rgba(185,139,115,0.2)]">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-[#fff7f3]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-72 w-full object-cover transition duration-700 ease-out group-hover:scale-110 sm:h-80 lg:h-72"
        />

        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/85 text-[#4f4942] shadow-[0_12px_30px_rgba(47,42,37,0.12)] backdrop-blur-xl transition duration-300 hover:scale-105 hover:bg-[#fff3ef] hover:text-[#b98b73] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
        >
          <Heart className="h-5 w-5" strokeWidth={1.8} />
        </button>

        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white/85 px-3 py-2 text-xs font-semibold text-[#6b6259] shadow-sm backdrop-blur-xl">
          <Star className="h-3.5 w-3.5 fill-[#c9a46a] text-[#c9a46a]" />
          {product.rating.toFixed(1)}
        </div>
      </div>

      <div className="px-2 pb-2 pt-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl leading-tight text-[#2f2a25]">
            {product.name}
          </h3>

          <p className="shrink-0 text-sm font-semibold text-[#b98b73]">
            {product.price}
          </p>
        </div>

        <p className="mt-2 text-sm leading-6 text-[#6b6259]">
          Handmade pipe cleaner florals designed to stay beautiful season after
          season.
        </p>

        <button
          type="button"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2f2a25] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(47,42,37,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#443a33] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}
