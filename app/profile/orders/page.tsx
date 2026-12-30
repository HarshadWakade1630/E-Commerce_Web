"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/axios";
import FoodModal, {
  type FoodItem,
} from "@/components/food/main/section/section3/foodmodal";

interface OrderItem extends FoodItem {
  orderId: number;
  quantity: number;
  totalPrice: number;
  status: string;
  addedAt: string;
}

export default function OrdersPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);

  const {
    data: items = [],
    isLoading,
    isError,
  } = useQuery<OrderItem[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      const res = await api.get("/orders");
      return res.data;
    },
  });

  const updateQtyMutation = useMutation({
    mutationFn: async ({
      foodId,
      quantity,
    }: {
      foodId: number;
      quantity: number;
    }) => {
      await api.patch("/orders", { foodId, quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
    onError: () => {
      toast.error("Failed to update quantity");
    },
  });

  const removeMutation = useMutation({
    mutationFn: async (foodId: number) => {
      await api.delete(`/orders?foodId=${foodId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success("Removed from orders");
    },
    onError: () => {
      toast.error("Failed to remove item");
    },
  });

  const grandTotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-gray-200 pb-6">
          <div>
            <button
              type="button"
              onClick={() => router.back()}
              className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-sm text-gray-600 transition hover:text-black"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Profile
            </button>
            <h1 className="text-2xl font-semibold tracking-tight text-black">
              My Orders
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              {totalCount} {totalCount === 1 ? "item" : "items"} saved
            </p>
          </div>

          {!isLoading && !isError && items.length > 0 && (
            <div className="text-right">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                Subtotal
              </p>
              <p className="text-2xl font-bold text-black">
                ${grandTotal.toFixed(2)}
              </p>
            </div>
          )}
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-xl border border-gray-200 bg-gray-100"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
            Could not load your orders. Please refresh the page.
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && items.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-16 text-center">
            <ShoppingBag className="mb-3 h-10 w-10 text-gray-400" />
            <h2 className="text-base font-semibold text-black">
              No orders yet
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Click Add on any dish and tap Add to Cart to store it here.
            </p>
            <Link
              href="/food"
              className="mt-5 inline-flex h-10 items-center rounded-lg bg-black px-5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Browse Food
            </Link>
          </div>
        )}

        {/* Orders Grid */}
        {!isLoading && !isError && items.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div
                key={item.orderId}
                className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:border-black"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="relative h-48 w-full cursor-pointer overflow-hidden bg-zinc-950 text-left"
                >
                  <Image
                    src={item.image || "/placeholder.png"}
                    alt={item.name}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-gray-900 shadow-sm">
                    {item.status}
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                      {item.category}
                    </p>
                    <h3 className="mt-0.5 text-base font-semibold text-black">
                      {item.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-gray-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                    <div>
                      <p className="text-base font-bold text-[#ce1f2c]">
                        ${item.totalPrice.toFixed(2)}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center rounded-lg border border-gray-200 bg-gray-50">
                        <button
                          type="button"
                          onClick={() =>
                            updateQtyMutation.mutate({
                              foodId: item.id,
                              quantity: Math.max(1, item.quantity - 1),
                            })
                          }
                          disabled={
                            item.quantity <= 1 || updateQtyMutation.isPending
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center text-gray-600 hover:bg-gray-200 disabled:opacity-40"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold text-gray-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQtyMutation.mutate({
                              foodId: item.id,
                              quantity: item.quantity + 1,
                            })
                          }
                          disabled={updateQtyMutation.isPending}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center text-gray-600 hover:bg-gray-200 disabled:opacity-40"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeMutation.mutate(item.id)}
                        disabled={removeMutation.isPending}
                        aria-label={`Remove ${item.name} from orders`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <FoodModal
        item={selectedItem}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}