
import { FaInstagram } from "react-icons/fa";
import { Flower2, Camera, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
const footerLinks = {
  Shop: [
    { label: "Tulips", href: "#tulips" },
    { label: "Roses", href: "#roses" },
    { label: "Custom Bouquets", href: "#custom-bouquets" },
    { label: "Gift Hampers", href: "#gift-hampers" },
  ],
  About: [
    { label: "Our Story", href: "#about" },
    { label: "Handmade Process", href: "#process" },
    { label: "Forever Blooms Studio", href: "#studio" },
    { label: "Customer Reviews", href: "#reviews" },
  ],
  Support: [
    { label: "Delivery Information", href: "#delivery" },
    { label: "Care Guide", href: "#care-guide" },
    { label: "Custom Orders", href: "#custom-orders" },
    { label: "Order Help", href: "#order-help" },
  ],
};

const contactItems = [
  {
  label: "Instagram",
  value: "@forever._.blooms._",
  href: "https://www.instagram.com/forever._.blooms._?igsh=b29sODZ5dHptMGJk",
  icon: Camera,
},
  {
    label: "WhatsApp",
    value: "+91 8945865051",
    href: "https://wa.me/918945865051",
    icon: MessageCircle,
  },
  {
    label: "Email",
    value: "akanchhakumari648@gmail.com",
    href: "mailto:akanchhakumari648@gmail.com",
    icon: Mail,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#2f2a25] px-4 pt-20 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(231,184,178,0.16),transparent_28%),radial-gradient(circle_at_82%_10%,rgba(201,164,106,0.14),transparent_24%),radial-gradient(circle_at_50%_100%,rgba(169,185,155,0.16),transparent_32%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1.85fr]">
          <div>
            <a
              href="#"
              aria-label="Forever Blooms home"
              className="group inline-flex items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#2f2a25]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-[#e7b8b2] ring-1 ring-white/15 transition duration-300 group-hover:scale-105 group-hover:bg-white/15">
                <Flower2 className="h-5 w-5" strokeWidth={1.8} />
              </span>

              <span className="font-serif text-2xl tracking-[0.08em]">
                Forever Blooms
              </span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
              Handcrafted pipe cleaner bouquets, keepsake florals, and custom
              gifts designed to stay beautiful long after the occasion.
            </p>

            <div className="mt-7 space-y-4 text-sm text-white/65">
              <a
                href="tel:+918945685051"
                className="flex w-fit items-center gap-3 rounded-full outline-none transition duration-300 hover:text-[#e7b8b2] focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#2f2a25]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.8} />
                +91 89456 85051
              </a>

              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4" strokeWidth={1.8} />
                Handmade with care in India
              </p>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(footerLinks).map(([title, links]) => (
              <FooterColumn key={title} title={title} links={links} />
            ))}

            <div>
              <h3 className="font-serif text-xl text-white">Contact</h3>

              <ul className="mt-5 space-y-4">
                {contactItems.map(({ label, value, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-start gap-3 rounded-2xl outline-none transition duration-300 hover:text-[#e7b8b2] focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#2f2a25]"
                    >
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-[#e7b8b2] transition duration-300 group-hover:bg-white/15">
                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                      </span>

                      <span>
                        <span className="block text-xs uppercase tracking-[0.22em] text-white/35">
                          {label}
                        </span>
                        <span className="mt-1 block text-sm leading-6 text-white/65 transition duration-300 group-hover:text-[#e7b8b2]">
                          {value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Forever Blooms. All rights reserved.</p>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <a
              href="#privacy"
              className="transition duration-300 hover:text-[#e7b8b2]"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="transition duration-300 hover:text-[#e7b8b2]"
            >
              Terms of Service
            </a>
            <a
              href="#shipping"
              className="transition duration-300 hover:text-[#e7b8b2]"
            >
              Shipping Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="font-serif text-xl text-white">{title}</h3>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-sm leading-6 text-white/60 outline-none transition duration-300 hover:text-[#e7b8b2] focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#2f2a25]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
