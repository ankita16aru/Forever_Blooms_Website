import { Heart, ShoppingBag, Star } from "lucide-react";

import blushTulip from "../assets/featuredProducts/blush-tulip.png";
import roseGold from "../assets/featuredProducts/rose-gold.png";
import sunflower from "../assets/featuredProducts/sunflower.png";
import ivoryLily from "../assets/featuredProducts/ivory-lily.png";
import customBouquet from "../assets/featuredProducts/custom-bouquet.png";
import keychain from "../assets/featuredProducts/keychain.png";
import giftHamper from "../assets/featuredProducts/gift-hamper.png";
import romanticRose from "../assets/featuredProducts/romantic-rose.png";

const products = [
  {
    id: 1,
    name: "Blush Tulip Keepsake Bouquet",
    price: "₹1249",
    rating: 5.0,
    image: blushTulip,
  },
  {
    id: 2,
    name: "Rose Gold Forever Roses",
    price: "₹1199",
    rating: 5.0,
    image: roseGold,
  },
  {
    id: 3,
    name: "Sunlit Sunflower Bundle",
    price: "₹1349",
    rating: 4.9,
    image: sunflower,
  },
  {
    id: 4,
    name: "Ivory Lily Petite Bouquet",
    price: "₹1299",
    rating: 5.0,
    image: ivoryLily,
  },
  {
    id: 5,
    name: "Custom Pastel Celebration Bouquet",
    price: "Starting at ₹499",
    rating: 5.0,
    image: customBouquet,
  },
  {
    id: 6,
    name: "Mini Bloom Keychain Pair",
    price: "₹1499",
    rating: 4.9,
    image: keychain,
  },
  {
    id: 7,
    name: "Soft Garden Gift Hamper",
    price: "₹499",
    rating: 5.0,
    image: giftHamper,
  },
  {
    id: 8,
    name: "Romantic Rose Mini Bouquet",
    price: "₹1699",
    rating: 5.0,
    image: romanticRose,
  },
];

export default function FeaturedProducts() {
  return (
    <section
      id="shop"
      className="bg-gradient-to-b from-[#fffaf7] via-white to-[#f4f7ef] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b98b73]">
              Best Sellers
            </p>

            <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#2f2a25] sm:text-5xl">
              Handcrafted Forever Blooms
            </h2>

            <p className="mt-4 text-base leading-7 text-[#6b6259]">
              Discover our most-loved handmade pipe cleaner bouquets,
              floral keychains and thoughtful gift hampers crafted
              with love.
            </p>
          </div>

          <button className="rounded-full border border-[#ead7cf] bg-white px-5 py-3 text-sm font-semibold text-[#4f4942] shadow-sm transition hover:border-[#c9a46a] hover:text-[#b98b73]">
            Shop Collection
          </button>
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
    <article className="group overflow-hidden rounded-[2rem] border border-white/70 bg-white p-3 shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-[#fff7f3]">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <button className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white shadow">
          <Heart className="h-5 w-5 text-[#b98b73]" />
        </button>

        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-2 text-xs font-semibold">
          <Star className="h-3.5 w-3.5 fill-[#c9a46a] text-[#c9a46a]" />
          {product.rating}
        </div>
      </div>

      <div className="pt-5">
        <div className="flex justify-between gap-3">
          <h3 className="font-serif text-lg text-[#2f2a25]">
            {product.name}
          </h3>

          <span className="font-semibold text-[#b98b73]">
            {product.price}
          </span>
        </div>

        <p className="mt-3 text-sm text-[#6b6259]">
          Handmade with premium pipe cleaners to create everlasting
          floral gifts for every special occasion.
        </p>

        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#2f2a25] py-3 text-white transition hover:bg-[#443a33]">
          <ShoppingBag className="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </article>
  );
}
