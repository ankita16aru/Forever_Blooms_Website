import { ArrowRight, Mail, Sparkles } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="relative overflow-hidden bg-[#fffaf7] px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(231,184,178,0.36),transparent_28%),radial-gradient(circle_at_82%_26%,rgba(201,164,106,0.18),transparent_24%),radial-gradient(circle_at_52%_85%,rgba(169,185,155,0.32),transparent_30%)]" />

      <FloatingBloom className="left-[8%] top-16 h-16 w-16 rotate-12" />
      <FloatingBloom className="right-[9%] top-20 h-12 w-12 -rotate-12" />
      <FloatingBloom className="bottom-16 left-[18%] h-10 w-10 -rotate-6" />
      <FloatingBloom className="bottom-20 right-[20%] h-14 w-14 rotate-45" />

      <div className="relative mx-auto max-w-4xl rounded-[2.5rem] border border-white/70 bg-white/55 px-6 py-14 text-center shadow-[0_30px_100px_rgba(120,83,74,0.14)] backdrop-blur-2xl sm:px-10 lg:px-16">
        <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full bg-[#fff3ef] text-[#b98b73] shadow-inner">
          <Mail className="h-6 w-6" strokeWidth={1.8} />
        </div>

        <p className="inline-flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-[#b98b73]">
          <Sparkles className="h-4 w-4" strokeWidth={1.8} />
          Forever Blooms Letter
        </p>

        <h2 className="mt-4 font-serif text-4xl tracking-tight text-[#2f2a25] sm:text-5xl lg:text-6xl">
          Stay Blooming
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#6b6259]">
          Receive early access to new pipe cleaner bouquet collections, custom
          gifting ideas, care notes, and private floral studio offers.
        </p>

        <form
          className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 rounded-[2rem] border border-white/70 bg-white/75 p-2 shadow-[0_20px_60px_rgba(120,83,74,0.08)] backdrop-blur-xl sm:flex-row sm:rounded-full"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>

          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="Enter your email address"
            className="min-h-14 flex-1 rounded-full bg-transparent px-5 text-sm text-[#2f2a25] outline-none placeholder:text-[#9b9087] focus:bg-white/70"
          />

          <button
            type="submit"
            className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#2f2a25] px-7 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(47,42,37,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#443a33] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
          >
            Subscribe
            <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
          </button>
        </form>

        <p className="mt-5 text-sm leading-6 text-[#8f8278]">
          Join our floral list for thoughtful updates. No spam, only beautiful
          things worth opening.
        </p>
      </div>
    </section>
  );
}

function FloatingBloom({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute hidden animate-[float_8s_ease-in-out_infinite] text-[#d8a29a]/60 sm:block ${className}`}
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
