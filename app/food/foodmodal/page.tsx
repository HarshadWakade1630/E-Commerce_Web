"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import FoodModal, {
  type FoodItem,
} from "@/components/food/main/section/section3/foodmodal";

function subscribe() {
  return () => {};
}

function getSnapshot(): string | null {
  return sessionStorage.getItem("selectedFood");
}

function getServerSnapshot(): string | null {
  return null;
}

export default function FoodModalPage() {
  const router = useRouter();
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  let item: FoodItem | null = null;
  if (raw) {
    try {
      item = JSON.parse(raw) as FoodItem;
    } catch {
      item = null;
    }
  }

  useEffect(() => {
    if (!item) {
      router.replace("/food");
    }
  }, [item, router]);

  if (!item) return null;

  return (
    <FoodModal
      item={item}
      isOpen={true}
      onClose={() => router.back()}
    />
  );
}