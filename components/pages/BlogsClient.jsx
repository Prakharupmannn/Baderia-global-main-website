"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowRight, Search, BookOpen } from "lucide-react";
import { blogsData } from "@/lib/data/extraPagesData";

export default function BlogsClient() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = ["All", "Computer Science", "Academics"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogsData.filter((b) => {
      if (category !== "All" && b.category !== category) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  const countFor = (cat) =>
    cat === "All"
      ? blogsData.length
      : blogsData.filter((b) => b.category === cat).length;

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section className="relative overflow-hidden bg-[#FFFCF7] py-14 lg:py-20">
      {/* Local styles */}
      <style>{`
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes popIn { from{opacity:0; transform:translateY(28px) scale(.97)} to{opacity:1; transform:translateY(0) scale(1)} }
        @keyframes wiggle { 0%,100%{transform:rotate(-6deg)} 50%{transform:rotate(-2deg)} }
        .blog-marquee{animation:marquee 28s linear infinite}
        .blog-marquee:hover{animation-play-state:paused}
        .blog-pop{animation:popIn .65s cubic-bezier(.2,.8,.2,1) both}
        .blog-wiggle{animation:wiggle 3.5s ease-in-out infinite}
        .blog-dots{
          background-image:radial-gradient(#12395B22 1.2px, transparent 1.2px);
          background-size:22px 22px;
        }
      `}</style>

      {/* Dotted paper background */}
      <div className="blog-dots pointer-events-none absolute inset-0" />

      {/* Decorative shapes */}
      <div className="pointer-events-none absolute -left-16 top-24 h-48 w-48 rounded-full border-[14px] border-[#E6C677]/40" />
      <div className="pointer-events-none absolute -right-10 top-[38rem] h-40 w-40 rotate-12 rounded-3xl bg-[#A30D2D]/10" />

      <div className="relative mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* ================= TICKER ================= */}
        <div className="-rotate-1 overflow-hidden rounded-2xl border-2 border-[#12395B] bg-[#12395B] py-3 shadow-[6px_6px_0_0_#A30D2D]">
          <div className="blog-marquee flex w-max items-center gap-10 whitespace-nowrap">
            {[...Array(2)].map((_, loop) => (
              <div key={loop} className="flex items-center gap-10">
                {[...categories.slice(1), ...categories.slice(1), ...categories.slice(1)].map(
                  (c, i) => (
                    <span
                      key={`${loop}-${i}`}
                      className="flex items-center gap-10 font-serif text-lg font-black uppercase tracking-[0.2em] text-[#F7E3A8]"
                    >
                      {c}
                      <BookOpen className="h-5 w-5 text-[#E6C677]" />
                    </span>
                  )
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ================= FILTER & SEARCH ================= */}
        <div className="flex flex-col gap-5 rounded-3xl border-2 border-[#12395B] bg-white p-5 shadow-[8px_8px_0_0_#C5A15B] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`group inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-extrabold transition-all duration-200 ${
                    active
                      ? "-translate-y-0.5 border-[#12395B] bg-[#A30D2D] text-white shadow-[3px_3px_0_0_#12395B]"
                      : "border-[#12395B]/20 bg-[#FAF8F8] text-[#12395B] hover:-translate-y-0.5 hover:border-[#12395B] hover:bg-[#FFF6DD] hover:shadow-[3px_3px_0_0_#12395B]"
                  }`}
                >
                  {cat}
                  <span
                    className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-black ${
                      active
                        ? "bg-[#F7E3A8] text-[#640619]"
                        : "bg-[#12395B] text-white"
                    }`}
                  >
                    {countFor(cat)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 rounded-2xl border-2 border-[#12395B] bg-[#FFFCF7] px-4 py-2.5 text-xs transition-all focus-within:-translate-y-0.5 focus-within:shadow-[4px_4px_0_0_#A30D2D] md:w-80">
            <Search className="h-4 w-4 shrink-0 text-[#A30D2D]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full bg-transparent font-semibold text-[#12395B] outline-none placeholder:font-medium placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Result counter */}
        <div className="flex items-center gap-4">
          <span className="h-0.5 flex-1 bg-gradient-to-r from-[#12395B] to-transparent" />
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#12395B]">
            {filtered.length} {filtered.length === 1 ? "Article" : "Articles"}
          </p>
          <span className="h-0.5 flex-1 bg-gradient-to-l from-[#12395B] to-transparent" />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-[#12395B]/40 bg-white p-14 text-center text-sm font-semibold text-gray-500">
            No blog articles match your filter.
          </div>
        ) : (
          <div key={`${category}-${query}`} className="space-y-12">
            {/* ================= FEATURED ================= */}
            {featured && (
              <article className="blog-pop group relative">
                {/* Sticker */}
                <div className="blog-wiggle absolute -top-5 left-6 z-20 rounded-xl border-2 border-[#12395B] bg-[#E6C677] px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-[#12395B] shadow-[3px_3px_0_0_#12395B]">
                  ★ Top Story
                </div>

                <div className="overflow-hidden rounded-[2rem] border-2 border-[#12395B] bg-white shadow-[10px_10px_0_0_#12395B] transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-[14px_14px_0_0_#A30D2D]">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="relative min-h-[280px] h-64 overflow-hidden border-b-2 border-[#12395B] sm:h-80 lg:col-span-6 lg:h-auto lg:border-b-0 lg:border-r-2">
                      <Image
                        src={featured.image}
                        alt={featured.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#12395B]/50 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-4 rounded-full border-2 border-[#12395B] bg-[#A30D2D] px-4 py-1.5 text-[11px] font-extrabold text-white shadow-[3px_3px_0_0_#12395B]">
                        {featured.category}
                      </span>
                    </div>

                    <div className="relative flex flex-col justify-between space-y-6 bg-gradient-to-br from-white via-[#FFF9EC] to-[#FFF1D6] p-7 sm:p-10 lg:col-span-6">
                      {/* Big outlined number */}
                      <span
                        className="pointer-events-none absolute right-5 top-2 select-none font-serif text-[7rem] font-black leading-none text-transparent sm:text-[9rem]"
                        style={{ WebkitTextStroke: "2px rgba(18,57,91,0.15)" }}
                      >
                        01
                      </span>

                      <div className="relative space-y-4">
                        <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#12395B]">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#12395B]/20 bg-white px-3 py-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#C5A15B]" />
                            {featured.date}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#12395B]/20 bg-white px-3 py-1.5">
                            <User className="h-3.5 w-3.5 text-[#A30D2D]" />
                            {featured.author}
                          </span>
                        </div>

                        <h2 className="font-serif text-2xl font-black leading-tight text-[#12395B] transition-colors group-hover:text-[#A30D2D] sm:text-4xl">
                          <Link href={`/blogs/${featured.slug}`}>
                            {featured.title}
                          </Link>
                        </h2>

                        <div className="h-1.5 w-20 rounded-full bg-gradient-to-r from-[#A30D2D] to-[#E6C677]" />

                        <p className="text-sm leading-relaxed text-[#5f5a62] sm:text-base">
                          {featured.excerpt}
                        </p>
                      </div>

                      <div className="relative">
                        <Link
                          href={`/blogs/${featured.slug}`}
                          className="group/btn inline-flex items-center gap-3 rounded-full border-2 border-[#12395B] bg-[#A30D2D] py-2 pl-6 pr-2 text-xs font-extrabold text-white shadow-[4px_4px_0_0_#12395B] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#12395B]"
                        >
                          Read Full Article
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7E3A8] text-[#640619] transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-rotate-45">
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* ================= GRID ================= */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 gap-9 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((post, i) => (
                  <article
                    key={post.slug}
                    style={{ animationDelay: `${i * 90}ms` }}
                    className="blog-pop group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#12395B] bg-white shadow-[7px_7px_0_0_#C5A15B] transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1.5 hover:shadow-[11px_11px_0_0_#A30D2D]"
                  >
                    <div>
                      <div className="relative h-56 w-full overflow-hidden border-b-2 border-[#12395B]">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-1"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#12395B]/40 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

                        <span className="absolute left-3 top-3 rounded-full border-2 border-[#12395B] bg-[#A30D2D] px-3 py-1 text-[10px] font-extrabold text-white shadow-[2px_2px_0_0_#12395B]">
                          {post.category}
                        </span>

                        {/* Index badge */}
                        <span className="absolute -bottom-0.5 right-0 rounded-tl-2xl border-l-2 border-t-2 border-[#12395B] bg-[#E6C677] px-4 py-1.5 font-serif text-lg font-black text-[#12395B]">
                          {pad(i + 2)}
                        </span>
                      </div>

                      <div className="space-y-3.5 p-6">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#12395B]">
                          <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF6DD] px-2 py-1">
                            <Calendar className="h-3.5 w-3.5 text-[#C5A15B]" />
                            {post.date}
                          </span>
                          <span className="inline-flex min-w-0 items-center gap-1 rounded-md bg-[#F9EDEF] px-2 py-1">
                            <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#A30D2D]" />
                            <span className="truncate">{post.author}</span>
                          </span>
                        </div>

                        <h3 className="font-serif text-xl font-black leading-snug text-[#12395B] transition-colors group-hover:text-[#A30D2D]">
                          <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                        </h3>

                        <p className="line-clamp-3 text-xs leading-relaxed text-[#5f5a62] sm:text-[13px]">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="mx-6 mb-6 mt-1 flex items-center justify-between border-t-2 border-dashed border-[#12395B]/25 pt-4">
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="text-xs font-extrabold uppercase tracking-wider text-[#A30D2D] transition-colors hover:text-[#12395B]"
                      >
                        Read More
                      </Link>
                      <Link
                        href={`/blogs/${post.slug}`}
                        aria-label={`Read ${post.title}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#12395B] bg-[#F7E3A8] text-[#12395B] shadow-[2px_2px_0_0_#12395B] transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-[#A30D2D] group-hover:text-white"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}