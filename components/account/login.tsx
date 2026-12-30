"use client";

import { useState } from "react";
import axios from "axios";
import api from "@/lib/axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

type LoginProps = {
  setActiveForm: React.Dispatch<React.SetStateAction<string>>;
};

export default function Login({ setActiveForm }: LoginProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [email, setEmail] = useState<string>("");
  const [password, setPass] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function findUser(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();

    try {
      setIsLoading(true);
      await api.post("/auth/login", {
        email,
        password,
      });

      await queryClient.invalidateQueries({ queryKey: ["current-user"] });
      toast.success("Login Successful");
      setEmail("");
      setPass("");
      router.replace("/profile");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.data?.pending) {
          router.push(
            `/OTP_pages/login-verify-otp?email=${encodeURIComponent(email)}`
          );
          return;
        }
        toast.error(error.response?.data?.message ?? "Login Failed");
      }
    } finally {
      setIsLoading(false);
    }
  }

  function handleGoogleLogin() {
    toast.info("Google login clicked");
  }

  function handleAppleLogin() {
    toast.info("Apple login clicked");
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-transparent px-4">
      <div className="w-full max-w-[380px] rounded-2xl border border-zinc-200/90 bg-white p-7 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-zinc-950 cursor-default">
            Welcome back
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            Sign in to your account to continue
          </p>
        </div>

        {/* Google & Apple Auth on Top */}
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="flex h-10 w-full items-center justify-center gap-2.5 rounded-lg border border-zinc-200 bg-white px-4 text-xs sm:text-sm font-medium text-zinc-800 shadow-2xs transition-all hover:bg-zinc-50 hover:border-zinc-300 active:scale-[0.99] cursor-pointer"
          >
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.72z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
              />
              <path
                fill="#EA4335"
                d="M12 4.8c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <button
            type="button"
            onClick={handleAppleLogin}
            className="flex h-10 w-full items-center justify-center gap-2.5 rounded-lg border border-zinc-200 bg-white px-4 text-xs sm:text-sm font-medium text-zinc-800 shadow-2xs transition-all hover:bg-zinc-50 hover:border-zinc-300 active:scale-[0.99] cursor-pointer"
          >
            <svg className="h-4 w-4 shrink-0 fill-zinc-950" viewBox="0 0 24 24">
              <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
            </svg>
            <span>Continue with Apple</span>
          </button>
        </div>

        {/* Divider */}
        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-zinc-200" />
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            or
          </span>
          <div className="h-px flex-1 bg-zinc-200" />
        </div>

        {/* Input Fields Below */}
        <form onSubmit={findUser} method="post" className="w-full space-y-3.5">
          <div className="space-y-1.5 text-left">
            <label className="block text-xs font-medium text-zinc-700">
              Email
            </label>
            <input
              autoFocus
              type="email"
              placeholder="name@example.com"
              className="h-10 w-full rounded-lg border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10"
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              value={email}
            />
          </div>

          <div className="space-y-1.5 text-left">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-medium text-zinc-700">
                Password
              </label>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  router.push("/OTP_pages/forgotpass-verify-otp");
                }}
                className="text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950 cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
            <input
              type="password"
              minLength={8}
              placeholder="••••••••"
              className="h-10 w-full rounded-lg border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10"
              onChange={(e) => {
                setPass(e.target.value);
              }}
              value={password}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-1 h-10 w-full rounded-lg bg-zinc-950 text-sm font-medium text-white shadow-xs transition-all hover:bg-zinc-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        {/* Footer Switch */}
        <div className="mt-5 border-t border-zinc-100 pt-4 text-center">
          <p className="text-xs text-zinc-500">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => setActiveForm("register")}
              className="font-medium text-zinc-950 underline-offset-4 hover:underline cursor-pointer"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}