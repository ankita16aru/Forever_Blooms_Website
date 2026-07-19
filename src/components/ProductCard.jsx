import { Heart, ShoppingBag, Star } from "lucide-react";

export default function ProductCard({
  image,
  title,
  price,
  rating = 5,
  badge = "Handmade",
}) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-3 shadow-[0_20px_60px_rgba(120,83,74,0.08)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-[0_32px_90px_rgba(185,139,115,0.2)]">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-[#fff7f3]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-72 w-full object-cover transition duration-700 ease-out group-hover:scale-110 sm:h-80 lg:h-72"
        />

        {badge && (
          <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-2 text-xs font-semibold tracking-wide text-[#8f705f] shadow-sm backdrop-blur-xl">
            {badge}
          </span>
        )}

        <button
          type="button"
          aria-label={`Add ${title} to wishlist`}
          className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/85 text-[#4f4942] shadow-[0_12px_30px_rgba(47,42,37,0.12)] backdrop-blur-xl transition duration-300 hover:scale-105 hover:bg-[#fff3ef] hover:text-[#b98b73] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
        >
          <Heart className="h-5 w-5" strokeWidth={1.8} />
        </button>
      </div>

      <div className="px-2 pb-2 pt-5">
        <div className="flex items-center gap-1 text-[#c9a46a]">
          <Star className="h-4 w-4 fill-current" strokeWidth={1.8} />
          <span className="text-sm font-semibold text-[#6b6259]">
            {Number(rating).toFixed(1)}
          </span>
        </div>

        <div className="mt-3 flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl leading-tight text-[#2f2a25]">
            {title}
          </h3>

          <p className="shrink-0 text-sm font-semibold text-[#b98b73]">
            {price}
          </p>
        </div>

        <button
          type="button"
          aria-label={`Add ${title} to cart`}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2f2a25] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(47,42,37,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#443a33] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}
