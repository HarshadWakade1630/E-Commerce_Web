"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, useRef, Suspense } from "react";
import Image from "next/image";
import { ArrowLeft, ChevronDown, Search, X, UtensilsCrossed } from "lucide-react";
import SearchLoading from "@/components/common/searchloading";
import type { FoodItem } from "@/components/food/main/section/section3/foodmodal";

interface Food {
  id: number | string;
  name: string;
  description?: string;
  price: number | string;
  image?: string;
  category?: string;
  section?: string;
  subsection?: string;
}

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlQuery = searchParams.get("q") || "";
  const urlSort = searchParams.get("sort") || "";

  const [query, setQuery] = useState(urlQuery);
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState(urlSort);
  const [sortOpen, setSortOpen] = useState(false);

  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setSort(urlSort);
  }, [urlSort]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function fetchSearchResults() {
      try {
        setLoading(true);

        const params = new URLSearchParams();
        if (urlQuery.trim()) params.set("q", urlQuery.trim());
        if (urlSort) params.set("sort", urlSort);

        const queryString = params.toString();
        const endpoint = queryString
          ? `/api/food/search?${queryString}`
          : "/api/food/search";

        const response = await fetch(endpoint);
        if (!response.ok) {
          throw new Error("Failed to fetch search results");
        }

        const data = await response.json();
        if (!cancelled) {
          setFoods(data);
        }
      } catch (error) {
        console.error("Search API fetch error:", error);
        if (!cancelled) {
          setFoods([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchSearchResults();

    return () => {
      cancelled = true;
    };
  }, [urlQuery, urlSort]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      router.push("/food/search");
      return;
    }

    const params = new URLSearchParams();
    params.set("q", trimmed);
    if (sort) params.set("sort", sort);

    router.push(`/food/search?${params.toString()}`);
  };

  const handleClear = () => {
    setQuery("");
    setSort("");
    router.push("/food/search");
  };

  const handleSortChange = (value: string) => {
    setSort(value);

    const params = new URLSearchParams();
    if (urlQuery.trim()) params.set("q", urlQuery.trim());
    if (value) params.set("sort", value);

    const queryString = params.toString();
    router.push(queryString ? `/food/search?${queryString}` : "/food/search");
  };

  const handleOpenModal = (food: Food) => {
    const numericPrice = Number(food.price);

    const currentItem: FoodItem = {
      id: Number(food.id),
      name: food.name,
      description: food.description || "",
      price: Number.isNaN(numericPrice) ? 0 : numericPrice,
      image: food.image || "",
      category: food.category || "",
      section: food.section || "",
      subsection: food.subsection || "",
    };

    sessionStorage.setItem("selectedFood", JSON.stringify(currentItem));
    router.push("/food/foodmodal");
  };

  const sortLabel =
    sort === "price-asc"
      ? "Price: Low to High"
      : sort === "price-desc"
        ? "Price: High to Low"
        : "Sort by Price";

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center gap-2.5 px-4 py-3 sm:gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm font-semibold text-gray-700 transition hover:border-gray-300 hover:bg-gray-100 active:scale-95 sm:px-3.5"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-1 items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes, categories, or flavors..."
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-9 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#ce1f2c] focus:bg-white focus:ring-2 focus:ring-[#ce1f2c]/15"
              />

              {query && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-gray-400 transition hover:bg-gray-200 hover:text-gray-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="h-10 shrink-0 cursor-pointer rounded-xl bg-[#ce1f2c] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b91c28] active:scale-95 sm:px-5"
            >
              Search
            </button>
          </form>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-[1200px] px-4 pt-6 sm:pt-8">
        {/* Heading + Sort */}
        <div className="mb-6 flex flex-col gap-4 border-b border-gray-200/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              {urlQuery ? `Results for "${urlQuery}"` : "All Menu Items"}
            </h1>

            {!loading && (
              <p className="mt-1 text-sm text-gray-500">
                <span className="font-semibold text-gray-700">{foods.length}</span>{" "}
                item{foods.length !== 1 ? "s" : ""} found
              </p>
            )}
          </div>

          {/* Sort Dropdown */}
          <div ref={sortRef} className="relative self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setSortOpen((prev) => !prev)}
              aria-expanded={sortOpen}
              className={`flex h-10 min-w-[190px] cursor-pointer items-center justify-between gap-3 rounded-xl border bg-white px-4 text-sm font-semibold text-gray-700 shadow-sm transition ${sortOpen
                  ? "border-[#ce1f2c] ring-2 ring-[#ce1f2c]/15"
                  : "border-gray-200 hover:border-gray-300"
                }`}
            >
              <span>{sortLabel}</span>
              <ChevronDown
                className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${sortOpen ? "rotate-180 text-[#ce1f2c]" : ""
                  }`}
              />
            </button>

            {sortOpen && (
              <div className="absolute left-0 top-12 z-50 w-[190px] overflow-hidden rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg sm:left-auto sm:right-0">
                {[
                  { label: "Sort by Price", value: "" },
                  { label: "Price: Low to High", value: "price-asc" },
                  { label: "Price: High to Low", value: "price-desc" },
                ].map((option) => (
                  <button
                    key={option.value || "default"}
                    type="button"
                    onClick={() => {
                      handleSortChange(option.value);
                      setSortOpen(false);
                    }}
                    className={`w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-medium transition ${sort === option.value
                        ? "bg-red-50 text-[#ce1f2c]"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <SearchLoading />
        ) : foods.length === 0 ? (

          /* Empty State */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-[#ce1f2c]">
              <UtensilsCrossed className="h-5 w-5" />
            </div>

            <p className="text-base font-semibold text-gray-900">
              No food items found
            </p>

            <p className="mt-1.5 max-w-sm text-sm text-gray-500">
              {urlQuery
                ? `No items matched "${urlQuery}". Try searching for broader terms.`
                : "No menu items are currently available."}
            </p>

            {urlQuery && (
              <button
                type="button"
                onClick={handleClear}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#ce1f2c] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b91c28] active:scale-95"
              >
                Show all items
              </button>
            )}
          </div>
        ) : (
          /* Food Grid */
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {foods.map((food) => {
              const numericPrice = Number(food.price);
              const formattedPrice = Number.isNaN(numericPrice)
                ? food.price
                : numericPrice.toFixed(1);

              return (
                <article
                  key={food.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg"
                >
                  {/* Image */}
                  <div className="relative h-48 w-full shrink-0 overflow-hidden bg-gray-100">
                    <Image
                      src={food.image || "/placeholder.png"}
                      alt={food.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {food.category && (
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#ce1f2c] shadow-sm backdrop-blur-sm">
                        {food.category}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-4">
                    {(food.section || food.subsection) && (
                      <p className="line-clamp-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                        {[food.section, food.subsection]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}

                    <h3 className="mt-1 line-clamp-1 text-base font-bold text-gray-900">
                      {food.name}
                    </h3>

                    {food.description && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-gray-500">
                        {food.description}
                      </p>
                    )}

                    {/* Bottom Aligned Row */}
                    <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3.5 mt-4">
                      <span className="text-lg font-bold text-[#ce1f2c]">
                        ${formattedPrice}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(food)}
                        className="cursor-pointer rounded-xl bg-[#ce1f2c] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#b91c28] hover:shadow active:scale-95"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6 text-sm text-gray-500">
          Loading search page...
        </div>
      }
    >
      <SearchResultsContent />
    </Suspense>
  );
}