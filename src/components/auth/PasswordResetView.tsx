"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, Check, Circle, Eye, EyeOff, KeyRound, Mail } from "lucide-react";
import { toast } from "sonner";
import { AuthHeading } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { confirmError, emailError, MAX_LENGTH, newPasswordError, PASSWORD_RULES } from "@/lib/auth-validation";
import { navigate } from "@/lib/routes";
import { cn } from "@/lib/utils";

const PRIMARY =
  "h-11 w-full rounded-xl bg-emerald-600 text-sm font-semibold text-white shadow-[0_6px_20px_-6px_rgba(5,150,105,0.55)] transition-all hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400";

export function ForgotPasswordView() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sentMessage, setSentMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const err = emailError(email);
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Could not process your request.");
        return;
      }
      setSentMessage(
        data.message || "If an account exists for that email, a password reset link has been sent."
      );
      toast.success("Password reset request processed.");
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeading title="Forgot your password?">
        Enter your email address and we&apos;ll send you a reset link.
      </AuthHeading>

      {error && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {sentMessage ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
            {sentMessage}
          </div>
          <Button type="button" onClick={() => navigate("/login")} className={PRIMARY}>
            Back to Sign In
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="forgot-email" className="mb-1.5 block text-[13px] font-semibold text-slate-700 dark:text-slate-300">
              Email address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="forgot-email"
                type="email"
                required
                value={email}
                maxLength={MAX_LENGTH.email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="you@example.com"
                className="h-11 rounded-xl pl-10"
              />
            </div>
          </div>

          <Button type="submit" disabled={loading} className={PRIMARY}>
            {loading ? "Sending..." : "Send reset link"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      )}

      <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="inline-flex items-center gap-1 font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Sign In
        </button>
      </p>
    </>
  );
}

export function ResetPasswordView() {
  const [token] = useState(() =>
    typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("token") ?? "" : ""
  );
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) {
      setError("Missing or invalid reset token. Please request a new reset link.");
      return;
    }
    const pErr = newPasswordError(password);
    if (pErr) {
      setError(pErr);
      return;
    }
    const cErr = confirmError(password, confirm);
    if (cErr) {
      setError(cErr);
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Could not reset password.");
        return;
      }
      setDone(true);
      toast.success("Password updated! You can now sign in.");
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeading title="Set a new password">
        Choose a strong password to protect your ToolsGrove account.
      </AuthHeading>

      {error && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {done ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
            Your password has been reset successfully.
          </div>
          <Button type="button" onClick={() => navigate("/login")} className={PRIMARY}>
            Sign In
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="reset-password" className="mb-1.5 block text-[13px] font-semibold text-slate-700 dark:text-slate-300">
              New password
            </label>
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="reset-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                maxLength={MAX_LENGTH.password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter new password"
                className="h-11 rounded-xl pl-10 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/[0.08]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="reset-confirm" className="mb-1.5 block text-[13px] font-semibold text-slate-700 dark:text-slate-300">
              Confirm new password
            </label>
            <Input
              id="reset-confirm"
              type={showPassword ? "text" : "password"}
              required
              value={confirm}
              maxLength={MAX_LENGTH.password}
              onChange={(e) => {
                setConfirm(e.target.value);
                setError("");
              }}
              placeholder="Re-enter new password"
              className="h-11 rounded-xl"
            />
          </div>

          <ul aria-label="Password requirements" className="flex flex-wrap gap-x-4 gap-y-1.5">
            {PASSWORD_RULES.map(({ label, test }) => {
              const met = test(password);
              const Mark = met ? Check : Circle;
              return (
                <li
                  key={label}
                  className={cn(
                    "flex items-center gap-1.5 text-xs",
                    met ? "text-emerald-700 dark:text-emerald-400" : "text-slate-500 dark:text-slate-400"
                  )}
                >
                  <Mark aria-hidden className={met ? "h-3.5 w-3.5" : "h-3.5 w-3.5 scale-50 fill-current"} />
                  {label}
                </li>
              );
            })}
          </ul>

          <Button type="submit" disabled={loading || !token} className={PRIMARY}>
            {loading ? "Updating..." : "Reset password"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      )}

      <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={() => navigate("/forgot-password")}
          className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
        >
          Request a new reset link
        </button>
      </p>
    </>
  );
}
