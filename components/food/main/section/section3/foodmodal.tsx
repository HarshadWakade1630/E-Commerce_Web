'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';

export interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  section: string;
  subsection: string;
}

interface FoodModalProps {
  item: FoodItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function FoodModal({ item, isOpen, onClose }: FoodModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { user } = useAuth();
  const queryClient = useQueryClient();

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    setQuantity(1);
    setIsClosing(false);
  }

  const { data: wishlistItems = [] } = useQuery<FoodItem[]>({
    queryKey: ['wishlist'],
    queryFn: async () => {
      const res = await api.get('/wishlist');
      return res.data;
    },
    enabled: !!user,
    retry: false,
  });

  const isWishlisted = item
    ? wishlistItems.some((w) => w.id === item.id)
    : false;

  const toggleWishlistMutation = useMutation({
    mutationFn: async ({ foodId, remove }: { foodId: number; remove: boolean }) => {
      if (remove) {
        await api.delete(`/wishlist?foodId=${foodId}`);
      } else {
        await api.post('/wishlist', { foodId });
      }
      return remove;
    },
    onSuccess: (removed) => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success(removed ? 'Removed from wishlist' : 'Saved to wishlist');
    },
    onError: () => {
      toast.error('Could not update wishlist. Please try again.');
    },
  });

  const addToCartMutation = useMutation({
    mutationFn: async ({
      foodId,
      quantity,
    }: {
      foodId: number;
      quantity: number;
    }) => {
      await api.post('/orders', { foodId, quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      toast.success('Added to your orders');
      handleClose();
    },
    onError: () => {
      toast.error('Could not add to cart. Please try again.');
    },
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, [isOpen]);

  if (!isOpen || !item) return null;

  const handleQtyChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  const handleWishlistClick = () => {
    if (!user) {
      toast.error('Please log in to save items to your wishlist');
      return;
    }
    toggleWishlistMutation.mutate({ foodId: item.id, remove: isWishlisted });
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please log in to add items to your orders');
      return;
    }
    addToCartMutation.mutate({ foodId: item.id, quantity });
  };

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => {
      onClose();
    }, 260);
  };

  const totalPrice = (item.price * quantity).toFixed(2);

  const wishlistButton = (
    <button
      type="button"
      onClick={handleWishlistClick}
      disabled={toggleWishlistMutation.isPending}
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={isWishlisted}
      className="flex h-9 w-9 items-center justify-center active:scale-90 cursor-pointer disabled:opacity-50"
    >
      <Heart
        className={`h-5 w-5 transition-colors ${
          isWishlisted
            ? 'fill-red-600 text-red-600'
            : 'text-gray-600 hover:text-gray-900'
        }`}
      />
    </button>
  );

  return (
    <div
      className={`food-modal-backdrop fixed inset-0 z-[9999] flex flex-col bg-white ${
        isClosing ? 'is-closing' : ''
      }`}
    >
      <style jsx>{`
        @keyframes foodBackdropIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes foodBackdropOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }

        @keyframes foodSheetIn {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes foodSheetOut {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(28px);
          }
        }

        @keyframes foodStaggerIn {
          from {
            opacity: 0;
            transform: translateY(14px) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .food-modal-backdrop {
          animation: foodBackdropIn 0.22s ease-out both;
        }

        .food-modal-backdrop.is-closing {
          animation: foodBackdropOut 0.26s ease-in both;
          pointer-events: none;
        }

        .food-modal-sheet {
          animation: foodSheetIn 0.34s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .food-modal-backdrop.is-closing .food-modal-sheet {
          animation: foodSheetOut 0.26s cubic-bezier(0.4, 0, 1, 1) both;
        }

        .food-motion-item {
          animation: foodStaggerIn 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .food-modal-backdrop,
          .food-modal-backdrop.is-closing,
          .food-modal-sheet,
          .food-modal-backdrop.is-closing .food-modal-sheet,
          .food-motion-item {
            animation: none !important;
          }
        }
      `}</style>

      <div className="food-modal-sheet flex h-dvh w-full flex-col overflow-hidden bg-white">
        {/* Top Bar */}
        <div
          style={{ animationDelay: '40ms' }}
          className="food-motion-item flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 py-2.5 sm:px-6 sm:py-3"
        >
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleClose}
              type="button"
              aria-label="Close modal"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100 hover:text-black active:scale-95 cursor-pointer"
            >
              ✕
            </button>
            <div className="hidden text-xs font-medium text-gray-400 sm:flex sm:items-center sm:gap-2">
              <span>{item.section}</span>
              <span>/</span>
              <span className="text-gray-600">{item.subsection}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {wishlistButton}
            <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
              {item.category}
            </span>
          </div>
        </div>

        {/* Body (scrolls on mobile/short screens, stays locked on desktop) */}
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-3 sm:px-6 sm:py-4 lg:overflow-hidden">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 lg:h-full lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Image Column */}
            <div
              style={{ animationDelay: '90ms' }}
              className="food-motion-item relative h-56 w-full shrink-0 overflow-hidden rounded bg-zinc-950 sm:h-72 lg:col-span-7 lg:h-[min(540px,calc(100dvh-11rem))]"
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority
              />
            </div>

            {/* Details Column */}
            <div className="flex flex-col gap-5 lg:col-span-5 lg:overflow-hidden">
              <div className="space-y-3">
                <div
                  style={{ animationDelay: '150ms' }}
                  className="food-motion-item"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {item.category}
                  </p>
                  <h2 className="mt-0.5 text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    {item.name}
                  </h2>
                </div>

                <p
                  style={{ animationDelay: '200ms' }}
                  className="food-motion-item text-2xl font-bold text-gray-900"
                >
                  ${item.price.toFixed(2)}
                </p>

                <div
                  style={{ animationDelay: '250ms' }}
                  className="food-motion-item space-y-1 border-t border-gray-100 pt-3"
                >
                  <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    Description
                  </label>
                  <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>

              <div
                style={{ animationDelay: '300ms' }}
                className="food-motion-item rounded-2xl border border-gray-100 bg-gray-50 p-3.5 text-xs text-gray-500"
              >
                <p className="font-semibold text-gray-800">Prepared fresh to order</p>
                <p className="mt-0.5">
                  Press ✕ to return to the Batataa menu.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer (normal flex child, qty + total on the right) */}
        <div
          style={{ animationDelay: '220ms' }}
          className="food-motion-item shrink-0 border-t border-gray-100 bg-white px-4 py-3 sm:px-6 sm:py-3.5"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-end sm:gap-5">
            <div className="flex items-center justify-between sm:justify-end sm:gap-4">
              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50">
                <button
                  type="button"
                  onClick={() => handleQtyChange(-1)}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center text-base font-bold text-gray-600 hover:bg-gray-200 active:bg-gray-300 cursor-pointer"
                >
                  −
                </button>
                <span className="w-9 text-center text-sm font-semibold text-gray-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => handleQtyChange(1)}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center text-base font-bold text-gray-600 hover:bg-gray-200 active:bg-gray-300 cursor-pointer"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                  Total
                </p>
                <span className="text-xl font-bold text-gray-900 sm:text-2xl">
                  ${totalPrice}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
              <button
                type="button"
                className="w-full rounded-xl bg-gray-900 px-5 py-3 text-xs font-semibold text-white transition hover:bg-gray-800 active:scale-95 cursor-pointer sm:w-auto sm:text-sm"
              >
                Buy Now
              </button>
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={addToCartMutation.isPending}
                className="w-full rounded-xl bg-red-600 px-5 py-3 text-xs font-semibold text-white transition hover:bg-red-700 active:scale-95 cursor-pointer disabled:opacity-60 sm:w-auto sm:text-sm"
              >
                {addToCartMutation.isPending ? 'Adding...' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}