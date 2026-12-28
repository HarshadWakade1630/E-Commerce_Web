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
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Top Profile Header */}
        <header className="flex flex-col gap-6 border-b border-gray-200 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="h-18 w-18 shrink-0 overflow-hidden rounded-full border border-gray-300 bg-gray-100 sm:h-20 sm:w-20">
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
                <h1 className="truncate text-2xl font-semibold tracking-tight text-black">
                  {user?.name || "Member"}
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-gray-300 bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-800">
                  <ShieldCheck className="h-3 w-3 text-black" />
                  Verified
                </span>
              </div>
              <p className="mt-0.5 truncate text-sm text-gray-600">
                {user?.email}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Member since {formattedDate}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/profile/settings"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-black px-4 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit Profile
            </Link>
            <Logout />
          </div>
        </header>

        {/* Main E-Commerce Grid */}
        <section className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Your Account
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {mainSections.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 transition hover:border-black hover:bg-gray-50"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-black transition group-hover:bg-black group-hover:text-white group-hover:border-black">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-black" />
                  </div>

                  <div className="mt-5">
                    <h3 className="text-sm font-semibold text-black">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Settings & Session Section */}
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Preferences List */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6 lg:col-span-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Settings & Security
            </h2>
            <div className="mt-4 divide-y divide-gray-200">
              {accountControls.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex items-center justify-between py-4 first:pt-2 last:pb-2"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-black">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-black group-hover:underline">
                          {item.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-black" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Account Actions Box */}
          <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-gray-50 p-5 sm:p-6 lg:col-span-4">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Session & Control
              </h2>
              <p className="mt-3 text-sm text-gray-700">
                Signed in as{" "}
                <span className="font-medium text-black">
                  {user?.email || "your account"}
                </span>
                .
              </p>
              <p className="mt-1 text-xs leading-relaxed text-gray-500">
                Manage your active session or permanently remove your account
                data.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <div className="w-full">
                <Logout />
              </div>
              <Link
                href="/profile/settings?tab=delete"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-gray-700 transition hover:border-black hover:text-black"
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