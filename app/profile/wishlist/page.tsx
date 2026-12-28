"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Heart, Trash2 } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/axios";
import FoodModal, {
    type FoodItem,
} from "@/components/food/main/section/section3/foodmodal";
import { useRouter } from "next/navigation";

export default function WishlistPage() {
    const queryClient = useQueryClient();
    const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);

    const { data: items = [], isLoading, isError } = useQuery<FoodItem[]>({
        queryKey: ["wishlist"],
        queryFn: async () => {
            const res = await api.get("/wishlist");
            return res.data;
        },
    });

    const removeMutation = useMutation({
        mutationFn: async (foodId: number) => {
            await api.delete(`/wishlist?foodId=${foodId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["wishlist"] });
            toast.success("Removed from wishlist");
        },
        onError: () => {
            toast.error("Failed to remove item");
        },
    });

    const router = useRouter();

    return (
        <div className="min-h-screen bg-white text-black">
            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between border-b border-gray-200 pb-6">
                    <div>
                        <button
                            onClick={() => router.back()}
                            className="mb-2 inline-flex items-center gap-1.5 text-sm text-gray-600 transition hover:text-black"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Profile
                        </button>
                        <h1 className="text-2xl font-semibold tracking-tight text-black">
                            My Wishlist
                        </h1>
                        <p className="mt-1 text-sm text-gray-600">
                            {items.length} {items.length === 1 ? "saved item" : "saved items"}
                        </p>
                    </div>
                </div>

                {/* Loading */}
                {isLoading && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="h-72 animate-pulse rounded-xl border border-gray-200 bg-gray-100"
                            />
                        ))}
                    </div>
                )}

                {/* Error */}
                {isError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
                        Could not load your wishlist. Please refresh the page.
                    </div>
                )}

                {/* Empty State */}
                {!isLoading && !isError && items.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-16 text-center">
                        <Heart className="mb-3 h-10 w-10 text-gray-400" />
                        <h2 className="text-base font-semibold text-black">
                            Your wishlist is empty
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                            Tap the heart icon on any dish to save it here.
                        </p>
                        <Link
                            href="/food"
                            className="mt-5 inline-flex h-10 items-center rounded-lg bg-black px-5 text-sm font-medium text-white transition hover:bg-gray-800"
                        >
                            Browse Food
                        </Link>
                    </div>
                )}

                {/* Wishlist Grid */}
                {!isLoading && !isError && items.length > 0 && (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:border-black"
                            >
                                <button
                                    type="button"
                                    onClick={() => setSelectedItem(item)}
                                    className="relative h-48 w-full overflow-hidden bg-zinc-950 text-left cursor-pointer"
                                >
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover transition duration-300 group-hover:scale-105"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    />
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
                                        <span className="text-base font-bold text-black">
                                            ${item.price.toFixed(2)}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => removeMutation.mutate(item.id)}
                                            disabled={removeMutation.isPending}
                                            aria-label={`Remove ${item.name} from wishlist`}
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 cursor-pointer disabled:opacity-50"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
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