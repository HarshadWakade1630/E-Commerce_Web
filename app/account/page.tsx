"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Login from "@/components/account/login";
import Register from "@/components/account/register";
import { useAuth } from "@/context/AuthContext";

export default function Account() {
  const [activeForm, setActiveForm] = useState<string>("login");
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      window.location.replace("/profile");
    }
  }, [loading, user]);

  function handleClose() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }

  if (loading || user) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-white">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-900" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-transparent">
      <button
        type="button"
        onClick={handleClose}
        aria-label="Go back"
        className="absolute left-3 top-3 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 shadow-xs transition hover:bg-zinc-100 active:scale-95 sm:left-5 sm:top-5"
      >
        <ArrowLeft className="h-4 w-4" />
      </button>

      {activeForm === "login" && <Login setActiveForm={setActiveForm} />}
      {activeForm === "register" && <Register setActiveForm={setActiveForm} />}
    </div>
  );
}