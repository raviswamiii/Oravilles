"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import {
  ALL_STORIES_CATEGORY,
  blogPageData,
  blogPosts,
} from "@/app/data/blogPostsData";
import SectionHeading from "@/app/components/ui/SectionHeading";
import JournalFilters from "@/app/blogs/_components/JournalFilters";
import BlogCard from "@/app/blogs/_components/BlogCard";

/**
 * "The latest stories" grid with category tabs and search. Owns the active
 * category and the search text; the visible posts are derived from them.
 */
export default function JournalCollection() {
  const [activeCategory, setActiveCategory] = useState(ALL_STORIES_CATEGORY);
  const [searchQuery, setSearchQuery] = useState("");

  const { title, highlight, emptyState } = blogPageData.latestStories;

  // Phone keyboards often leave a trailing space after autocomplete
  const query = searchQuery.trim().toLowerCase();

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === ALL_STORIES_CATEGORY ||
      post.category === activeCategory;

    const matchesSearch =
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory(ALL_STORIES_CATEGORY);
  };

  return (
    <section id="journal" className="py-15">
      <div className="mx-auto max-w-[1350px]">
        <div className="mb-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionHeading>
              {title} <span className="italic">{highlight}</span>
            </SectionHeading>
          </div>
        </div>

        <JournalFilters
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {filteredPosts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 xl:grid-cols-3 xl:gap-y-16">
            {filteredPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <BookOpen
              size={32}
              strokeWidth={1}
              className="text-[var(--primary)]"
            />

            <h3 className={`${cormorant.className} mt-5 text-3xl`}>
              {emptyState.title}
            </h3>

            <p className="mt-2 text-sm text-[var(--foreground)]/50">
              {emptyState.description}
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 border-b border-[var(--primary)] pb-1 text-xs text-[var(--primary)]"
            >
              {emptyState.resetText}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
