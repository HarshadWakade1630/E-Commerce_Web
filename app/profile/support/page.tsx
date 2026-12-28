"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronDown,
  Clock,
  Headphones,
  Mail,
  MessageSquare,
  Phone,
  Search,
  Sparkles,
} from "lucide-react";

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "Browse the menu on our Food page, select your favorite items, customize your quantities, and proceed to checkout. You will see the complete price breakdown before confirming.",
  },
  {
    question: "Are there any active promo codes or discounts right now?",
    answer:
      "Any active promotions are listed on our Offers page and automatically highlighted at checkout when eligible. If no offers are active, check back soon for seasonal deals.",
  },
  {
    question: "How can I contact support if there is an issue with my order?",
    answer:
      "You can reach support directly by calling +91 94202 01240 for immediate help, or by emailing harshadwakade1234@gmail.com with your order details.",
  },
  {
    question: "Do you include hidden fees or minimum spend traps on deals?",
    answer:
      "No. All pricing, applicable charges, and promotional eligibility rules are displayed clearly up front before you place your order.",
  },
  {
    question: "Can I request changes or cancel an order after placing it?",
    answer:
      "Please call +91 94202 01240 as soon as possible after placing your order. If preparation has not started yet, we will do our best to accommodate changes.",
  },
];

const supportHighlights = [
  {
    icon: Headphones,
    title: "Direct Response",
    description:
      "Your messages go straight to the team without automated loops or ticket runarounds, keeping communication clear and practical.",
  },
  {
    icon: Sparkles,
    title: "Helpful Resolution",
    description:
      "Share your order details or question clearly so we can resolve issues quickly and keep your experience smooth.",
  },
  {
    icon: MessageSquare,
    title: "Order & Menu Inquiries",
    description:
      "Need help with an existing order, item availability, or special requests? Contact us directly and we will sort it out promptly.",
  },
  {
    icon: Mail,
    title: "Feedback & Collaborations",
    description:
      "Have suggestions to improve the menu or platform experience, or want to discuss a partnership? Send an email anytime—every message is read personally.",
  },
];

export default function HelpCenterPage() {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Top Navigation Strip */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Help Center
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-10 max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Help, Support & Contact
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">
            Quick answers about ordering, offers, and pricing—plus direct access
            to Harsh Wakade with no forms, bots, or waiting queues.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Sticky Contact Column */}
          <aside className="lg:col-span-4">
            <div className="sticky top-6 space-y-4">
              <div className="rounded-2xl bg-zinc-900 p-6 text-white shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Direct Channels
                </p>
                <h2 className="mt-2 text-xl font-semibold">
                  Get in touch directly
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Whether it’s about your meal, website feedback, or a business
                  inquiry, reach out anytime.
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href="tel:+919420201240"
                    className="flex items-center gap-3 rounded-xl bg-white/10 p-3.5 transition hover:bg-white/15"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-zinc-900">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                        Call / Phone
                      </p>
                      <p className="truncate text-sm font-semibold text-white">
                        +91 94202 01240
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:harshadwakade1234@gmail.com"
                    className="flex items-center gap-3 rounded-xl bg-white/10 p-3.5 transition hover:bg-white/15"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-zinc-900">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                        Email
                      </p>
                      <p className="break-all text-sm font-semibold text-white">
                        harshadwakade1234@gmail.com
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-zinc-700" />
                  <p className="text-xs leading-relaxed text-zinc-600">
                    <span className="font-semibold text-zinc-900">
                      Quick tip:
                    </span>{" "}
                    For urgent order questions, calling{" "}
                    <span className="font-medium text-zinc-900">
                      9420201240
                    </span>{" "}
                    is fastest. For detailed inquiries, attachments, or
                    feedback, email{" "}
                    <span className="font-medium text-zinc-900">
                      harshadwakade1234@gmail.com
                    </span>
                    .
                  </p>
                </div>
              </div>

              <p className="px-1 text-xs italic leading-relaxed text-zinc-500">
                Clear answers, dependable support, and real conversations—so you
                can focus on enjoying great food without the guesswork.
              </p>
            </div>
          </aside>

          {/* Right Main Content Column */}
          <div className="space-y-10 lg:col-span-8">
            {/* FAQs Section */}
            <section>
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-xl font-semibold text-zinc-900">
                  Frequently Asked Questions
                </h2>
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search questions..."
                    className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
                {filteredFaqs.length === 0 ? (
                  <p className="p-6 text-center text-sm text-zinc-500">
                    No matching questions found. Call or email us directly!
                  </p>
                ) : (
                  filteredFaqs.map((item, idx) => {
                    const isOpen = openIndex === idx;
                    return (
                      <div key={item.question}>
                        <button
                          type="button"
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-zinc-50 cursor-pointer"
                        >
                          <span className="text-sm font-semibold text-zinc-900 sm:text-base">
                            {item.question}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-zinc-900" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="border-t border-zinc-100 bg-zinc-50 px-5 py-4 text-sm leading-relaxed text-zinc-600">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            {/* Support & Contact Topics Grid */}
            <section>
              <h2 className="mb-4 text-xl font-semibold text-zinc-900">
                How We Can Help
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {supportHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-300"
                    >
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-900">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-sm font-semibold text-zinc-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}