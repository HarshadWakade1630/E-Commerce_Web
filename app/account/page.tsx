"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Login from "@/components/account/login";
import Register from "@/components/account/register";
import { useAuth } from "@/context/AuthContext";
import Profile from "../profile/page";

export default function Account() {
  const [activeForm, setActiveForm] = useState<string>("login");
  const { user } = useAuth();
  const router = useRouter();

  if (user) {
    return <Profile />;
  }

  function handleClose() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-transparent">
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close"
        className="absolute top-2 left-2 sm:top-5 sm:left-5 z-20 rounded-full p-1.5 transition active:scale-50 cursor-pointer"
      >
        <Image
          src="/img/close.png"
          width={24}
          height={24}
          alt="Close"
          className="h-6 w-6 invert cursor-pointer"
        />
      </button>

      {activeForm === "login" && <Login setActiveForm={setActiveForm} />}
      {activeForm === "register" && <Register setActiveForm={setActiveForm} />}
    </div>
  );
}