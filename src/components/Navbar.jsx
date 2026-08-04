import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingBag,
  UserRound,
  Flower2,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#" },
  { label: "Shop", href: "#shop" },
  //{ label: "Build Your Bouquet", href: "#build-your-bouquet" },
  { label: "Collections", href: "#collections" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const iconActions = [
  { label: "Search Forever Blooms", icon: Search, href: "#search" },
  { label: "Wishlist", icon: Heart, href: "#wishlist" },
  { label: "Shopping cart", icon: ShoppingBag, href: "#cart" },
  { label: "Account profile", icon: UserRound, href: "#profile" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const navbarStyle = isScrolled
    ? "border-rose-100/80 bg-white/85 shadow-[0_18px_60px_rgba(120,83,74,0.08)]"
    : "border-white/20 bg-white/20";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-2xl transition-all duration-500 ${navbarStyle}`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#"
          aria-label="Forever Blooms home"
          className="group flex items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f8e8e6]/80 text-[#b98b73] shadow-sm ring-1 ring-white/60 transition duration-300 group-hover:scale-105 group-hover:bg-[#f5dedb]">
            <Flower2 className="h-5 w-5" strokeWidth={1.8} />
          </span>

          <span className="font-serif text-xl tracking-[0.08em] text-[#2f2a25] sm:text-2xl">
            Forever Blooms
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group relative rounded-full px-4 py-2 text-sm font-medium tracking-wide text-[#4f4942] outline-none transition duration-300 hover:text-[#2f2a25] focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
            >
              {item.label}
              <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-[#c9a46a] via-[#e7b8b2] to-[#a9b99b] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {iconActions.map(({ label, icon: Icon, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-full text-[#4f4942] outline-none transition duration-300 hover:-translate-y-0.5 hover:bg-[#fff7f3] hover:text-[#b98b73] hover:shadow-[0_12px_30px_rgba(185,139,115,0.14)] focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/60 text-[#2f2a25] shadow-sm outline-none ring-1 ring-white/70 transition duration-300 hover:bg-[#fff7f3] focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4 md:hidden"
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.8} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.8} />
          )}
        </button>
      </nav>

      <div
        className={`md:hidden ${
          isMenuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        } transition duration-300`}
      >
        <div
          className="fixed inset-0 top-20 bg-[#2f2a25]/20 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />

        <div
          className={`relative mx-4 mb-4 overflow-hidden rounded-[2rem] border border-white/70 bg-white/90 p-4 shadow-[0_24px_80px_rgba(75,58,49,0.16)] backdrop-blur-2xl transition duration-500 ${
            isMenuOpen ? "translate-y-0" : "-translate-y-3"
          }`}
        >
          <div className="grid gap-1">
            {navItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-2xl px-4 py-4 text-base font-medium text-[#3f3933] outline-none transition duration-300 hover:bg-[#fff7f3] hover:text-[#b98b73] focus-visible:ring-2 focus-visible:ring-[#c9a46a]"
                style={{ transitionDelay: `${index * 30}ms` }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2 border-t border-rose-100 pt-4">
            {iconActions.map(({ label, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                onClick={() => setIsMenuOpen(false)}
                className="grid h-12 place-items-center rounded-2xl bg-[#fff7f3] text-[#4f4942] outline-none transition duration-300 hover:-translate-y-0.5 hover:text-[#b98b73] focus-visible:ring-2 focus-visible:ring-[#c9a46a]"
              >
                <Icon className="h-5 w-5" strokeWidth={1.8} />
              </a>
            ))}
          </div>

          <p className="mt-5 rounded-2xl bg-[#f4f7ef] px-4 py-3 text-center text-sm leading-6 text-[#65745c]">
            Handcrafted floral arrangements, curated with quiet luxury for every
            meaningful moment.
          </p>
        </div>
      </div>
    </header>
  );
}
