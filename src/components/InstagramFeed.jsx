import { ArrowUpRight, Heart, Camera, MessageCircle } from "lucide-react";

const instagramPosts = [
  {
    id: 1,
    title: "Blush tulip bouquet for a birthday surprise",
    likes: "2.4k",
    comments: "128",
    image:
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Rose gold forever roses from our studio table",
    likes: "3.1k",
    comments: "214",
    image:
      "https://images.unsplash.com/photo-1518709779341-56cf4535e94b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Soft green wrapping for custom handmade blooms",
    likes: "1.8k",
    comments: "96",
    image:
      "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Sunflower keepsake bouquet styled in morning light",
    likes: "2.9k",
    comments: "176",
    image:
      "https://images.unsplash.com/photo-1470509037663-253afd7f0f51?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Petite floral keychains packed for gifting",
    likes: "1.5k",
    comments: "82",
    image:
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Luxury hamper with handcrafted forever florals",
    likes: "3.7k",
    comments: "241",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80",
  },
];

export default function InstagramFeed() {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-[#f4f7ef] via-[#fffaf7] to-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-[#b98b73]">
              <Camera className="h-4 w-4" strokeWidth={1.8} />
              Instagram
            </p>

            <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#2f2a25] sm:text-5xl">
              Follow the Forever Blooms Studio
            </h2>

            <p className="mt-4 text-base leading-7 text-[#6b6259]">
              See our latest handmade bouquets, custom gifts, behind-the-scenes
              moments and customer stories from Forever Blooms.
            </p>
          </div>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#2f2a25] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(47,42,37,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#443a33] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4"
          >
            Follow Forever Blooms
            <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-6">
          {instagramPosts.map((post, index) => (
            <InstagramPost
              key={post.id}
              post={post}
              className={
                index === 0 || index === 5
                  ? "col-span-2 row-span-2"
                  : "col-span-1"
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function InstagramPost({ post, className = "" }) {
  return (
    <a
      href="https://www.instagram.com/"
      target="_blank"
      rel="noreferrer"
      aria-label={`View Instagram post: ${post.title}`}
      className={`group relative aspect-square overflow-hidden rounded-[1.5rem] bg-[#fff7f3] shadow-[0_18px_50px_rgba(120,83,74,0.1)] outline-none transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(185,139,115,0.22)] focus-visible:ring-2 focus-visible:ring-[#c9a46a] focus-visible:ring-offset-4 sm:rounded-[2rem] ${className}`}
    >
      <img
        src={post.image}
        alt={post.title}
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#2f2a25]/80 via-[#2f2a25]/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="absolute inset-x-3 bottom-3 translate-y-4 rounded-2xl border border-white/40 bg-white/75 p-3 opacity-0 shadow-lg backdrop-blur-xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:inset-x-4 sm:bottom-4 sm:p-4">
        <p className="line-clamp-2 text-xs font-medium leading-5 text-[#2f2a25] sm:text-sm">
          {post.title}
        </p>

        <div className="mt-3 flex items-center gap-4 text-xs font-semibold text-[#8f705f]">
          <span className="inline-flex items-center gap-1">
            <Heart className="h-3.5 w-3.5" strokeWidth={1.8} />
            {post.likes}
          </span>

          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
            {post.comments}
          </span>
        </div>
      </div>
    </a>
  );
}