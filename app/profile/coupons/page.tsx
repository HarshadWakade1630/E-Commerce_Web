"use client";

import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, CheckCircle2, Sparkles, Tag } from "lucide-react";

export default function OffersPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Top Bar */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Promotions & Deals
          </span>
        </div>
      </div>

      {/* Centered Content */}
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Hero Intro */}
        <header className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600">
            <Tag className="h-3.5 w-3.5 text-zinc-900" />
            Coupons & Offers
          </span>
          <h1 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
            Great food tastes even better with great savings.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-600">
            Explore our latest discounts, seasonal promotions, and exclusive
            promo codes designed to make your dining experience even more
            enjoyable.
          </p>
        </header>

        {/* Horizontal Empty State Banner */}
        <section className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-zinc-900 p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
              <Tag className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold sm:text-xl">
                No Offers Available Right Now
              </h2>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-zinc-300">
                We don’t have any active discount codes or promotions at this
                moment, but fresh deals are cooked up regularly!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200 active:scale-[0.98] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </section>

        {/* Pro Tip Bar */}
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-zinc-200 bg-white px-5 py-4 text-sm text-zinc-600">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-900" />
          <p className="leading-relaxed">
            <span className="font-semibold text-zinc-900">Pro tip:</span> Check
            back before placing your order or subscribe to our newsletter to
            receive notification as soon as new coupons drop.
          </p>
        </div>

        {/* Side-by-Side How Discounts Work */}
        <section className="mt-12">
          <h2 className="mb-5 text-center text-sm font-semibold uppercase tracking-wider text-zinc-500">
            How Discounts Work Here
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-900">
                <Sparkles className="h-4 w-4" />
              </div>
              <h3 className="text-base font-semibold text-zinc-900">
                Automatic Savings
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                When active, applicable promo codes are automatically highlighted
                at checkout to ensure you get the best price available without
                chasing dead codes.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-900">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <h3 className="text-base font-semibold text-zinc-900">
                Transparent Terms
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                No hidden minimum spend tricks or fine-print traps. All details
                regarding eligibility and expiration are stated clearly up front.
              </p>
            </div>
          </div>
        </section>

        {/* Footer Note */}
        <footer className="mt-12 border-t border-zinc-200 pt-6 text-center">
          <p className="text-sm italic text-zinc-500">
            Good food is best enjoyed together. Stay tuned for future promotions
            and limited-time menu deals!
          </p>
        </footer>
      </div>
    </main>
  );
}