"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  Briefcase,
  Check,
  ExternalLink,
  Home,
  LocateFixed,
  MapPin,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

interface Address {
  id: number;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
  isDefault: boolean;
}

const LABELS = ["Home", "Work", "Other"] as const;

const emptyForm = {
  label: "Home",
  fullName: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
  latitude: null as number | null,
  longitude: null as number | null,
  isDefault: false,
};

export default function AddressesPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [locating, setLocating] = useState(false);

  const {
    data: addressList = [],
    isLoading,
    isError,
  } = useQuery<Address[]>({
    queryKey: ["addresses"],
    queryFn: async () => {
      const res = await api.get("/addresses");
      return res.data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (editingId) {
        await api.patch("/addresses", { id: editingId, ...form });
      } else {
        await api.post("/addresses", form);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
      toast.success(editingId ? "Address updated" : "Address saved");
      resetForm();
    },
    onError: (err: unknown) => {
  const message =
    typeof err === "object" &&
    err !== null &&
    "response" in err &&
    typeof err.response === "object" &&
    err.response !== null &&
    "data" in err.response &&
    typeof err.response.data === "object" &&
    err.response.data !== null &&
    "message" in err.response.data
      ? String(err.response.data.message)
      : "Could not save address";

  toast.error(message);
},
  });

  const setDefaultMutation = useMutation({
    mutationFn: async (id: number) => {
      await api.patch("/addresses", { id, setDefaultOnly: true });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
      toast.success("Default address updated");
    },
    onError: () => {
      toast.error("Failed to set default address");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/addresses?id=${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
      toast.success("Address removed");
    },
    onError: () => {
      toast.error("Failed to delete address");
    },
  });

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  function openAddForm() {
    setForm({
      ...emptyForm,
      fullName: user?.name || "",
      isDefault: addressList.length === 0,
    });
    setEditingId(null);
    setShowForm(true);
  }

  function openEditForm(addr: Address) {
    setForm({
      label: addr.label,
      fullName: addr.fullName,
      phone: addr.phone,
      street: addr.street,
      city: addr.city,
      state: addr.state,
      postalCode: addr.postalCode,
      country: addr.country,
      latitude: addr.latitude,
      longitude: addr.longitude,
      isDefault: addr.isDefault,
    });
    setEditingId(addr.id);
    setShowForm(true);
  }

  function handleUseCurrentLocation() {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `/api/location?lat=${latitude}&lon=${longitude}`
          );
          if (!response.ok) throw new Error("Geocoding failed");

          const data = await response.json();
          setForm((prev) => ({
            ...prev,
            street: data.street || prev.street,
            city: data.city || prev.city,
            state: data.state || prev.state,
            postalCode: data.postalCode || prev.postalCode,
            country: data.country || prev.country,
            latitude,
            longitude,
          }));
          toast.success("Location detected and filled");
        } catch {
          setForm((prev) => ({ ...prev, latitude, longitude }));
          toast.error("Got coordinates, please enter street details manually");
        } finally {
          setLocating(false);
        }
      },
      (error) => {
        setLocating(false);
        if (error.code === error.PERMISSION_DENIED) {
          toast.error("Location access is blocked in your browser settings");
        } else {
          toast.error("Unable to retrieve your location");
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.street.trim() || !form.city.trim()) {
      toast.error("Please fill in name, phone, street, and city");
      return;
    }
    saveMutation.mutate();
  }

  const getLabelIcon = (label: string) => {
    if (label === "Work") return <Briefcase className="h-4 w-4" />;
    if (label === "Home") return <Home className="h-4 w-4" />;
    return <MapPin className="h-4 w-4" />;
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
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
              Saved Addresses
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              {addressList.length}{" "}
              {addressList.length === 1 ? "saved address" : "saved addresses"}
            </p>
          </div>

          {!showForm && (
            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-black px-4 text-sm font-medium text-white transition hover:bg-gray-800 active:scale-95"
            >
              <Plus className="h-4 w-4" />
              Add Address
            </button>
          )}
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-8 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:p-6"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-black">
                {editingId ? "Edit Address" : "New Delivery Address"}
              </h2>

              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={locating}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-900 transition hover:border-black hover:bg-gray-100 disabled:opacity-60"
              >
                <LocateFixed className="h-4 w-4 text-[#ce1f2c]" />
                {locating ? "Detecting location..." : "Use Current Location"}
              </button>
            </div>

            {/* Label Selector */}
            <div className="mb-4 flex flex-wrap gap-2">
              {LABELS.map((lbl) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, label: lbl }))}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    form.label === lbl
                      ? "border-black bg-black text-white"
                      : "border-gray-300 bg-white text-gray-700 hover:border-black"
                  }`}
                >
                  {getLabelIcon(lbl)}
                  {lbl}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Recipient name"
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. +91 98765 43210"
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Street / Area / Landmark *
                </label>
                <input
                  type="text"
                  value={form.street}
                  onChange={(e) => setForm({ ...form, street: e.target.value })}
                  placeholder="House no., building, street, landmark"
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  City *
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="City"
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  State
                </label>
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  placeholder="State"
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Postal Code
                </label>
                <input
                  type="text"
                  value={form.postalCode}
                  onChange={(e) =>
                    setForm({ ...form, postalCode: e.target.value })
                  }
                  placeholder="PIN / ZIP code"
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Country
                </label>
                <input
                  type="text"
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  placeholder="Country"
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-black"
                />
              </div>
            </div>

            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-700">
              <input
                type="checkbox"
                checked={form.isDefault}
                onChange={(e) =>
                  setForm({ ...form, isDefault: e.target.checked })
                }
                className="h-4 w-4 accent-black"
              />
              Set as default delivery address
            </label>

            {form.latitude !== null && form.longitude !== null && (
              <p className="mt-2 text-[11px] text-gray-500">
                GPS pinned: {form.latitude.toFixed(5)}, {form.longitude.toFixed(5)}
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="submit"
                disabled={saveMutation.isPending}
                className="inline-flex h-10 cursor-pointer items-center rounded-lg bg-black px-5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:opacity-60"
              >
                {saveMutation.isPending
                  ? "Saving..."
                  : editingId
                  ? "Update Address"
                  : "Save Address"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex h-10 cursor-pointer items-center rounded-lg border border-gray-300 bg-white px-5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="h-44 animate-pulse rounded-xl border border-gray-200 bg-gray-100"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {isError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
            Could not load your addresses. Please refresh the page.
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && addressList.length === 0 && !showForm && (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-16 text-center">
            <MapPin className="mb-3 h-10 w-10 text-gray-400" />
            <h2 className="text-base font-semibold text-black">
              No saved addresses yet
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Add a delivery address or detect your current location automatically.
            </p>
            <button
              type="button"
              onClick={openAddForm}
              className="mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-black px-5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              <Plus className="h-4 w-4" />
              Add Your First Address
            </button>
          </div>
        )}

        {/* Addresses Grid */}
        {!isLoading && !isError && addressList.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {addressList.map((addr) => (
              <div
                key={addr.id}
                className={`flex flex-col justify-between rounded-xl border p-5 transition ${
                  addr.isDefault
                    ? "border-black bg-gray-50/70"
                    : "border-gray-200 bg-white hover:border-gray-400"
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-gray-900 border border-gray-200">
                      {getLabelIcon(addr.label)}
                      {addr.label}
                    </span>

                    {addr.isDefault && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-black px-2.5 py-0.5 text-[11px] font-medium text-white">
                        <Check className="h-3 w-3" />
                        Default
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-black">
                    {addr.fullName}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">{addr.phone}</p>

                  <p className="mt-3 text-sm leading-relaxed text-gray-700">
                    {addr.street}
                    <br />
                    {[addr.city, addr.state, addr.postalCode]
                      .filter(Boolean)
                      .join(", ")}
                    {addr.country ? (
                      <>
                        <br />
                        {addr.country}
                      </>
                    ) : null}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 pt-3">
                  <div className="flex items-center gap-2">
                    {!addr.isDefault && (
                      <button
                        type="button"
                        onClick={() => setDefaultMutation.mutate(addr.id)}
                        disabled={setDefaultMutation.isPending}
                        className="cursor-pointer rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 transition hover:border-black hover:text-black disabled:opacity-50"
                      >
                        Set Default
                      </button>
                    )}

                    {addr.latitude !== null && addr.longitude !== null && (
                      <a
                        href={`https://www.google.com/maps?q=${addr.latitude},${addr.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-600 transition hover:border-black hover:text-black"
                      >
                        Map
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditForm(addr)}
                      aria-label="Edit address"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:border-black hover:text-black"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMutation.mutate(addr.id)}
                      disabled={deleteMutation.isPending}
                      aria-label="Delete address"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}