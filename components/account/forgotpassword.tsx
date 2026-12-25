"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import axios from "axios";
import { toast } from "sonner";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 30;

export default function ResetPasswordFlow() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [email, setEmail] = useState("");
  const [otpDigits, setOtpDigits] = useState<string[]>(
    Array(OTP_LENGTH).fill("")
  );
  const [otpSent, setOtpSent] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const otp = otpDigits.join("");

  useEffect(() => {
    if (resendCooldown <= 0) return;

    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [resendCooldown]);

  function clearOtpInputs() {
    setOtpDigits(Array(OTP_LENGTH).fill(""));
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 0);
  }

  function handleOtpChange(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleOtpKeyDown(
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (e.key === "Backspace") {
      if (otpDigits[index]) {
        const next = [...otpDigits];
        next[index] = "";
        setOtpDigits(next);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleOtpPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pasted) return;

    const next = Array(OTP_LENGTH).fill("");
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);

    const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();
  }

  async function sendOtp(isResend = false) {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      toast.error("Enter a valid email");
      return;
    }

    if (isResend && resendCooldown > 0) return;

    try {
      setIsLoading(true);
      await api.post("/auth/forgot-password", { email: cleanEmail });
      setEmail(cleanEmail);
      toast.success(isResend ? "New OTP sent" : "OTP sent");
      setOtpSent(true);
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
      setStep(2);
      if (isResend) {
        clearOtpInputs();
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Failed to send OTP");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function verifyOtp() {
    if (!/^\d{6}$/.test(otp)) {
      toast.error("Enter valid 6 digit OTP");
      return;
    }

    try {
      setIsLoading(true);
      await api.post("/auth/verify-reset-otp", {
        email: email.trim().toLowerCase(),
        otp,
      });
      toast.success("OTP verified");
      setStep(3);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Verification failed");
      } else {
        toast.error("Something went wrong");
      }
      clearOtpInputs();
    } finally {
      setIsLoading(false);
    }
  }

  async function resetPassword() {
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setIsLoading(true);
      await api.post("/auth/reset-password", {
        email: email.trim().toLowerCase(),
        password,
      });
      toast.success("Password updated");

      setTimeout(() => {
        router.push("/profile/account");
      }, 1000);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Reset failed");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-white px-4 py-6 sm:px-6 sm:py-8 text-zinc-950">
      {/* Subtle top & bottom radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-32 h-64 sm:-top-40 sm:h-80 bg-[radial-gradient(ellipse_at_top,rgba(24,24,27,0.06),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-36 h-64 sm:-bottom-48 sm:h-80 bg-[radial-gradient(ellipse_at_bottom,rgba(24,24,27,0.05),transparent_70%)]"
      />

      {/* Top Wordmark */}
      <header className="relative z-10 flex items-center justify-center">
        <span className="text-lg sm:text-xl font-bold tracking-[-0.04em] text-zinc-950 select-none">
          Batataa
        </span>
      </header>

      {/* Center Auth Column */}
      <main className="relative z-10 mx-auto flex w-full max-w-[340px] sm:max-w-[380px] flex-col items-center">
        <div className="w-full text-center">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-zinc-950">
            {step === 1 && "Reset your password"}
            {step === 2 && "Check your email"}
            {step === 3 && "Create a new password"}
          </h1>
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-zinc-500">
            {step === 1 &&
              "Enter your email address and we'll send you a verification code."}
            {step === 2 && (
              <>
                We sent a 6-digit code to{" "}
                <span className="font-medium text-zinc-800">
                  {email || "your email"}
                </span>
                .
              </>
            )}
            {step === 3 && "Must be at least 8 characters long."}
          </p>
        </div>

        {/* Step 1: Email */}
        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendOtp(false);
            }}
            className="mt-6 sm:mt-7 w-full space-y-3.5 sm:space-y-4"
          >
            <div className="space-y-1.5 text-left">
              <label
                htmlFor="reset-email"
                className="block text-xs sm:text-sm font-medium text-zinc-700"
              >
                Email
              </label>
              <input
                id="reset-email"
                autoFocus
                type="email"
                required
                placeholder="name@example.com"
                className="h-10 sm:h-11 w-full rounded-[10px] border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[0_1px_2px_rgba(0,0,0,0.03)] outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || otpSent || !email.trim()}
              className="h-10 sm:h-11 w-full rounded-[10px] bg-zinc-950 text-xs sm:text-sm font-medium text-white transition hover:bg-zinc-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              {isLoading ? "Sending..." : otpSent ? "Code sent" : "Continue"}
            </button>
          </form>
        )}

        {/* Step 2: 6-digit OTP Boxes */}
        {step === 2 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              verifyOtp();
            }}
            className="mt-6 sm:mt-7 w-full space-y-4 sm:space-y-5"
          >
            <div className="space-y-2 text-left">
              <label className="block text-xs sm:text-sm font-medium text-zinc-700">
                Verification code
              </label>

              <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
                {otpDigits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    autoFocus={index === 0}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    onPaste={handleOtpPaste}
                    aria-label={`Digit ${index + 1}`}
                    className={`h-11 sm:h-12 w-full rounded-[10px] border bg-white text-center text-base sm:text-lg font-semibold text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.03)] outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 ${
                      digit ? "border-zinc-400" : "border-zinc-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || otp.length !== OTP_LENGTH}
              className="h-10 sm:h-11 w-full rounded-[10px] bg-zinc-950 text-xs sm:text-sm font-medium text-white transition hover:bg-zinc-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              {isLoading ? "Verifying..." : "Verify code"}
            </button>

            <div className="flex items-center justify-between pt-1 text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => {
                  setOtpSent(false);
                  setResendCooldown(0);
                  clearOtpInputs();
                  setStep(1);
                }}
                className="text-zinc-500 transition hover:text-zinc-950 cursor-pointer"
              >
                Change email
              </button>
              <button
                type="button"
                disabled={isLoading || resendCooldown > 0}
                onClick={() => sendOtp(true)}
                className="font-medium text-zinc-950 hover:underline disabled:cursor-not-allowed disabled:text-zinc-400 disabled:no-underline cursor-pointer"
              >
                {resendCooldown > 0
                  ? `Resend code (${resendCooldown}s)`
                  : "Resend code"}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: New Password */}
        {step === 3 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              resetPassword();
            }}
            className="mt-6 sm:mt-7 w-full space-y-3.5 sm:space-y-4"
          >
            <div className="space-y-1.5 text-left">
              <label
                htmlFor="new-password"
                className="block text-xs sm:text-sm font-medium text-zinc-700"
              >
                New password
              </label>
              <input
                id="new-password"
                autoFocus
                type="password"
                minLength={8}
                placeholder="••••••••"
                className="h-10 sm:h-11 w-full rounded-[10px] border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[0_1px_2px_rgba(0,0,0,0.03)] outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="space-y-1.5 text-left">
              <label
                htmlFor="confirm-password"
                className="block text-xs sm:text-sm font-medium text-zinc-700"
              >
                Confirm password
              </label>
              <input
                id="confirm-password"
                type="password"
                minLength={8}
                placeholder="••••••••"
                className="h-10 sm:h-11 w-full rounded-[10px] border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 shadow-[0_1px_2px_rgba(0,0,0,0.03)] outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="h-10 sm:h-11 w-full rounded-[10px] bg-zinc-950 text-xs sm:text-sm font-medium text-white transition hover:bg-zinc-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              {isLoading ? "Updating..." : "Reset password"}
            </button>
          </form>
        )}

        {/* Back to sign in */}
        <button
          type="button"
          onClick={() => router.back()}
          className="mt-5 sm:mt-6 text-xs sm:text-sm font-medium hover:underline text-zinc-500 transition hover:text-zinc-950 cursor-pointer"
        >
          Return to sign in
        </button>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-center gap-3 sm:gap-4 text-[11px] sm:text-xs text-zinc-400">
        <span>Batataa</span>
        <span>·</span>
        <span>Terms</span>
        <span>·</span>
        <span>Privacy</span>
      </footer>
    </div>
  );
}