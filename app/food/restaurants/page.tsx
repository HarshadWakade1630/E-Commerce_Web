"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, UtensilsCrossed, Wrench } from "lucide-react";

export default function RestaurantsPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* Left Light Panel */}
        <section className="flex flex-col justify-between bg-white px-6 py-8 sm:px-10 lg:px-16 lg:py-12">
          <div>
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          </div>

          <div className="my-12 max-w-lg lg:my-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-700">
              <Wrench className="h-3.5 w-3.5 text-zinc-900" />
              Under Construction
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
              Something Great Is Coming
            </h1>

            <p className="mt-5 text-base leading-relaxed text-zinc-600 sm:text-lg">
              We&apos;re currently working on bringing restaurants to the
              platform. This section is under construction while we build a
              better experience for discovering and exploring restaurants.
            </p>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">
            Restaurants
          </p>
        </section>

        {/* Right Dark Feature Panel */}
        <section className="flex items-center justify-center bg-zinc-900 px-6 py-16 text-white sm:px-10 lg:px-16">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-zinc-900">
              <UtensilsCrossed className="h-6 w-6" />
            </div>

            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Coming Soon
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
              Restaurants are coming soon.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              We&apos;re putting the finishing touches on this section. Check
              back soon to discover restaurants, explore their menus, and find
              your next favorite place to eat.
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2.5 text-xs font-medium text-zinc-400">
                <span className="h-2 w-2 rounded-full bg-white" />
                Currently in development
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}