import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "../assets/hero.png";

const floatingFlowers = [
  "left-[8%] top-[18%] h-14 w-14 rotate-12",
  "right-[12%] top-[14%] h-10 w-10 -rotate-12",
  "left-[14%] bottom-[18%] h-9 w-9 -rotate-6",
  "right-[42%] bottom-[12%] h-12 w-12 rotate-45",
];

export default function Hero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-[#fffdf8] via-[#fbe8e6] to-[#eef5e8] px-4 pt-28 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_18%,rgba(232,184,178,0.45),transparent_28%),radial-gradient(circle_at_82%_24%,rgba(201,164,106,0.2),transparent_24%),radial-gradient(circle_at_55%_85%,rgba(169,185,155,0.35),transparent_30%)]" />

      <div className="absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-white/40 blur-3xl lg:h-[34rem] lg:w-[34rem]" />

      {floatingFlowers.map((className, index) => (
        <FloatingFlower key={index} className={className} delay={index * 0.8} />
      ))}

      <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-14 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:py-20">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/45 px-4 py-2 text-sm font-medium text-[#8f705f] shadow-[0_16px_40px_rgba(185,139,115,0.12)] backdrop-blur-xl lg:mx-0">
            <Sparkles className="h-4 w-4 text-[#b98b73]" strokeWidth={1.8} />
            Handmade forever florals for meaningful moments
          </div>

          <h1 className="font-serif text-5xl leading-[0.95] tracking-[-0.04em] text-[#2f2a25] sm:text-6xl md:text-7xl lg:text-8xl">
            Flowers That Stay Forever
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#665f57] sm:text-lg lg:mx-0">
            Handcrafted Pipe Cleaner Bouquets designed with love for every
            special occasion.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#shop"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2f2a25] px-7 py-4 text-sm font-semibold tracking-wide text-white shadow-[0_18px_50px_rgba(47,42,37,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#443a33] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4 sm:w-auto"
            >
              Shop Now
              <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#customize"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/70 bg-white/45 px-7 py-4 text-sm font-semibold tracking-wide text-[#3f3933] shadow-[0_16px_40px_rgba(185,139,115,0.1)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white/75 hover:text-[#b98b73] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4 sm:w-auto"
            >
              Customize Bouquet
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 rounded-[2rem] border border-white/60 bg-white/35 p-3 text-center shadow-[0_24px_70px_rgba(120,83,74,0.08)] backdrop-blur-xl">
            <Stat value="100%" label="Handmade" />
            <Stat value="2k+" label="Bouquets gifted" />
            <Stat value="4.9" label="Loved by customers" />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-2xl">
          <div className="absolute -left-4 top-10 h-40 w-40 rounded-full bg-[#e7b8b2]/40 blur-3xl" />
          <div className="absolute -right-4 bottom-8 h-56 w-56 rounded-full bg-[#a9b99b]/35 blur-3xl" />

          <div className="relative rounded-[3rem] border border-white/70 bg-white/35 p-3 shadow-[0_30px_100px_rgba(120,83,74,0.18)] backdrop-blur-2xl">
            <div className="overflow-hidden rounded-[2.5rem] bg-[#fff8f4]">
              <img
                src={heroImage}
                alt="Forever Blooms handcrafted luxury bouquet in soft blush and cream tones"
                className="h-[28rem] w-full object-cover object-center transition duration-700 hover:scale-105 sm:h-[34rem] lg:h-[40rem]"
              />
            </div>

            <div className="absolute -bottom-5 left-6 right-6 rounded-[1.75rem] border border-white/70 bg-white/70 p-4 shadow-[0_20px_60px_rgba(120,83,74,0.14)] backdrop-blur-xl sm:left-8 sm:right-auto sm:w-72">
              <p className="text-sm font-medium tracking-wide text-[#8f705f]">
                Signature Custom Bouquet
              </p>
              <p className="mt-1 font-serif text-2xl text-[#2f2a25]">
                Made to bloom beautifully, season after season.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-3xl bg-white/45 px-3 py-4">
      <p className="font-serif text-xl text-[#2f2a25] sm:text-2xl">{value}</p>
      <p className="mt-1 text-xs font-medium leading-5 text-[#746b62]">
        {label}
      </p>
    </div>
  );
}

function FloatingFlower({ className, delay = 0 }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute -z-10 animate-[float_7s_ease-in-out_infinite] text-[#d8a29a]/70 ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-sm">
        <path
          fill="currentColor"
          d="M32 37c-5 9-18 8-20-2-2-9 9-15 16-9-5-8 2-18 11-15 10 3 9 16 1 21 9-3 17 7 12 16-6 9-18 3-20-11Z"
          opacity="0.68"
        />
        <circle cx="32" cy="32" r="6" fill="#c9a46a" opacity="0.75" />
      </svg>
    </div>
  );
}
