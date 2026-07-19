import { Sparkles, Truck, PenLine, Gem } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Handmade",
    description:
      "Every bouquet is hand-shaped, stem by stem, by our artisans — no two arrangements are ever quite the same.",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description:
      "Complimentary delivery on every order above ₹1,499, carefully packaged to arrive as beautiful as they left our studio.",
  },
  {
    icon: PenLine,
    title: "Custom Orders",
    description:
      "Choose your palette, size, and blooms — we'll craft a one-of-a-kind bouquet designed around your story.",
  },
  {
    icon: Gem,
    title: "Premium Quality",
    description:
      "Finished with rose-gold accents and museum-grade materials, made to stay beautiful for years, not days.",
  },
];

export default function Features() {
  return (
    <section className="bg-gradient-to-b from-white via-[#fffaf7] to-[#f4f7ef] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b98b73]">
            Why Forever Blooms
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#2f2a25] sm:text-5xl">
            Crafted with care, delivered with love
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon, title, description }) => (
            <FeatureCard
              key={title}
              icon={icon}
              title={title}
              description={description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <article
      tabIndex={0}
      className="group relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-[0_20px_60px_rgba(120,83,74,0.08)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(185,139,115,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#f4dedb] opacity-0 blur-2xl transition duration-500 group-hover:opacity-70" />

      <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-[#fff3ef] text-[#b98b73] shadow-inner transition duration-500 group-hover:-rotate-6 group-hover:bg-[#f4dedb]">
        <Icon className="h-6 w-6" strokeWidth={1.8} />
      </div>

      <h3 className="relative mt-6 font-serif text-xl text-[#2f2a25]">
        {title}
      </h3>

      <p className="relative mt-3 text-sm leading-6 text-[#6b6259]">
        {description}
      </p>

      <span className="absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#c9a46a] via-[#e7b8b2] to-[#a9b99b] transition-transform duration-500 group-hover:scale-x-100" />
    </article>
  );
}
