"use client";

import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import Logout from "../account/logout";
import Link from "next/link";
import {
  Package,
  Heart,
  MapPin,
  CreditCard,
  TicketPercent,
  RotateCcw,
  Bell,
  HelpCircle,
  Settings,
  ShieldCheck,
  ChevronRight,
  Pencil,
  Trash2,
  KeyRound,
  Wallet,
} from "lucide-react";

export default function Profileform() {
  const { user } = useAuth();

  const formattedDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      })
    : "Recently";

  const mainSections = [
    {
      title: "Orders",
      description: "Track active orders, invoices & history",
      href: "/profile/orders",
      icon: Package,
    },
    {
      title: "Wishlist",
      description: "Saved items & favorites",
      href: "/profile/wishlist",
      icon: Heart,
    },
    {
      title: "Addresses",
      description: "Manage shipping & billing locations",
      href: "/profile/addresses",
      icon: MapPin,
    },
    {
      title: "Payments & UPI",
      description: "Saved cards, UPI IDs & bank details",
      href: "/profile/payments",
      icon: CreditCard,
    },
    {
      title: "Wallet & Refunds",
      description: "Store balance, cashback & refund status",
      href: "/profile/wallet",
      icon: Wallet,
    },
    {
      title: "Coupons & Offers",
      description: "Available promo codes & rewards",
      href: "/profile/coupons",
      icon: TicketPercent,
    },
    {
      title: "Returns & Replacements",
      description: "Manage active returns & requests",
      href: "/profile/returns",
      icon: RotateCcw,
    },
    {
      title: "Help & Support",
      description: "FAQs, live chat & order issues",
      href: "/profile/support",
      icon: HelpCircle,
    },
  ];

  const accountControls = [
    {
      title: "Account Settings",
      description: "Name, phone number & personal details",
      href: "/profile/settings",
      icon: Settings,
    },
    {
      title: "Security & Password",
      description: "Reset password & login protection",
      href: "/OTP_pages/forgotpass-verify-otp",
      icon: KeyRound,
    },
    {
      title: "Notifications",
      description: "Order updates, emails & SMS alerts",
      href: "/profile/notifications",
      icon: Bell,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:py-10">
        {/* Top Profile Header */}
        <header className="flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pb-8">
          <div className="flex items-center gap-3.5 sm:gap-5">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gray-300 bg-gray-100 sm:h-16 sm:w-16 lg:h-20 lg:w-20">
              <Image
                src="/img/pp.jpg"
                width={80}
                height={80}
                alt={user?.name ? `${user.name}'s profile` : "Profile picture"}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-xl font-semibold tracking-tight text-black sm:text-2xl">
                  {user?.name || "Member"}
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-gray-300 bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-800 sm:px-2.5 sm:text-[11px]">
                  <ShieldCheck className="h-3 w-3 text-black" />
                  Verified
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-gray-600 sm:text-sm">
                {user?.email}
              </p>
              <p className="mt-0.5 text-[11px] text-gray-500 sm:mt-1 sm:text-xs">
                Member since {formattedDate}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <Link
              href="/profile/settings"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-black px-3.5 text-xs font-medium text-white transition hover:bg-gray-800 sm:h-10 sm:gap-2 sm:px-4 sm:text-sm"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit Profile
            </Link>
            <Logout />
          </div>
        </header>

        {/* Main E-Commerce Grid */}
        <section className="mt-6 lg:mt-8">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 sm:text-xs">
            Your Account
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-3.5">
            {mainSections.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-3.5 transition hover:border-black hover:bg-gray-50 sm:p-4 lg:p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-black transition group-hover:border-black group-hover:bg-black group-hover:text-white sm:h-9 sm:w-9 lg:h-10 lg:w-10">
                      <Icon className="h-4 w-4 lg:h-4.5 lg:w-4.5" />
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-black sm:h-4 sm:w-4" />
                  </div>

                  <div className="mt-3 lg:mt-5">
                    <h3 className="text-xs font-semibold text-black sm:text-sm">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-[11px] leading-relaxed text-gray-500 sm:mt-1 sm:line-clamp-2 sm:text-xs sm:text-gray-600 lg:line-clamp-none">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Settings & Session Section */}
        <section className="mt-6 grid grid-cols-1 gap-4 sm:gap-5 lg:mt-8 lg:grid-cols-12 lg:gap-6">
          {/* Preferences List */}
          <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5 lg:col-span-8 lg:p-6">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 sm:text-xs">
              Settings &amp; Security
            </h2>
            <div className="mt-3 divide-y divide-gray-200 sm:mt-4">
              {accountControls.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex items-center justify-between gap-3 py-3 first:pt-1.5 last:pb-1.5 lg:py-4 lg:first:pt-2 lg:last:pb-2"
                  >
                    <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-black sm:h-9 sm:w-9">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-black group-hover:underline sm:text-sm">
                          {item.title}
                        </p>
                        <p className="truncate text-[11px] text-gray-500 sm:text-xs">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-black" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Account Actions Box */}
          <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5 lg:col-span-4 lg:p-6">
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 sm:text-xs">
                Session &amp; Control
              </h2>
              <p className="mt-2.5 text-xs text-gray-700 sm:mt-3 sm:text-sm">
                Signed in as{" "}
                <span className="break-all font-medium text-black">
                  {user?.email || "your account"}
                </span>
                .
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-gray-500 sm:text-xs">
                Manage your active session or permanently remove your account
                data.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2 lg:mt-6 lg:gap-2.5">
              <div className="w-full">
                <Logout />
              </div>
              <Link
                href="/profile/settings?tab=delete"
                className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-xs font-medium text-gray-700 transition hover:border-black hover:text-black sm:h-10 sm:text-sm"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Account
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}