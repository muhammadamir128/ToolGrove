"use client";

import { useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Circle,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { AuthHeading, UserSummary } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  confirmError,
  emailError,
  MAX_LENGTH,
  nameError,
  newPasswordError,
  PASSWORD_RULES,
} from "@/lib/auth-validation";
import { navigate, returnPath } from "@/lib/routes";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

type Mode = "login" | "register";
type FieldName = "name" | "email" | "password" | "confirm";

const TABS: { mode: Mode; label: string }[] = [
  { mode: "login", label: "Sign In" },
  { mode: "register", label: "Register" },
];

const PRIMARY =
  "h-11 w-full rounded-xl bg-emerald-600 text-sm font-semibold text-white shadow-[0_6px_20px_-6px_rgba(5,150,105,0.55)] transition-all hover:bg-emerald-700 hover:shadow-[0_8px_24px_-6px_rgba(5,150,105,0.65)] dark:bg-emerald-500 dark:hover:bg-emerald-400";

interface FieldProps extends ComponentProps<"input"> {
  id: FieldName;
  label: string;
  icon: LucideIcon;
  error?: string;
  describedBy?: string;
  trailing?: ReactNode;
}

function Field({ id, label, icon: Icon, error, describedBy, trailing, ...props }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[13px] font-semibold text-slate-700 dark:text-slate-300"
      >
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
        <Input
          id={id}
          name={id}
          aria-invalid={!!error}
          aria-describedby={[error && `${id}-note`, describedBy].filter(Boolean).join(" ") || undefined}
          required
          className={cn(
            "h-11 rounded-xl border-slate-200 bg-white pl-10 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all placeholder:text-slate-400 focus-visible:border-emerald-500 focus-visible:ring-4 focus-visible:ring-emerald-500/10 dark:border-white/[0.1] dark:bg-[#0e1b22] dark:text-white dark:placeholder:text-slate-500 dark:focus-visible:border-emerald-500/60",
            trailing && "pr-11"
          )}
          {...props}
        />
        {trailing}
      </div>
      {error && (
        <p id={`${id}-note`} className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}

/** Ticks off each password rule while typing. */
function PasswordRules({ value, invalid }: { value: string; invalid: boolean }) {
  return (
    <ul id="password-rules" aria-label="Password requirements" className="flex flex-wrap gap-x-4 gap-y-1.5 pt-0.5">
      {PASSWORD_RULES.map(({ label, test }) => {
        const met = test(value);
        const Mark = met ? Check : Circle;
        return (
          <li
            key={label}
            className={cn(
              "flex items-center gap-1.5 text-xs",
              met
                ? "text-emerald-700 dark:text-emerald-400"
                : invalid
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-slate-500 dark:text-slate-400"
            )}
          >
            <Mark aria-hidden className={met ? "h-3.5 w-3.5" : "h-3.5 w-3.5 scale-50 fill-current"} />
            {label}
            <span className="sr-only">{met ? "(done)" : "(missing)"}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function AuthForm({ mode }: { mode: Mode }) {
  const { user, setUser, openSignOut, openAccount } = useStore();
  const isLogin = mode === "login";

  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // `loading` stays on after success, so this never flashes while the next page opens.
  if (user && !loading) {
    return (
      <>
        <AuthHeading title="You are signed in">No need to sign in again on this device.</AuthHeading>
        <UserSummary user={user} />
        <div className="mt-6 space-y-3">
          <Button onClick={openAccount} className={PRIMARY}>
            Go to your account
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            onClick={openSignOut}
            className="h-11 w-full rounded-xl border-slate-200 text-sm font-semibold dark:border-white/[0.1] dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
          >
            Sign out
          </Button>
        </div>
      </>
    );
  }

  const check = (id: FieldName, v: Record<FieldName, string>) => {
    if (id === "name") return nameError(v.name);
    if (id === "email") return emailError(v.email);
    if (id === "confirm") return confirmError(v.password, v.confirm);
    if (isLogin) return v.password ? undefined : "Enter your password.";
    return newPasswordError(v.password);
  };

  const field = (id: FieldName) => ({
    id,
    value: values[id],
    error: errors[id],
    maxLength: MAX_LENGTH[id === "confirm" ? "password" : id],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = { ...values, [id]: e.target.value };
      setValues(next);
      setServerError("");
      setErrors((current) => ({
        ...current,
        [id]: current[id] && check(id, next),
        ...(id === "password" && current.confirm ? { confirm: check("confirm", next) } : {}),
      }));
    },
    onBlur: () => {
      if (values[id]) setErrors((current) => ({ ...current, [id]: check(id, values) }));
    },
  });

  const validate = () => {
    const ids: FieldName[] = isLogin ? ["email", "password"] : ["name", "email", "password", "confirm"];
    const next: Partial<Record<FieldName, string>> = {};
    for (const id of ids) {
      const message = check(id, values);
      if (message) next[id] = message;
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");

    const found = validate();
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      (e.currentTarget.elements.namedItem(firstInvalid) as HTMLInputElement | null)?.focus();
      return;
    }

    setLoading(true);
    try {
      const { name, email, password } = values;
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isLogin ? { email: email.trim(), password } : { name: name.trim(), email: email.trim(), password }
        ),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        if (res.status === 409) setErrors({ email: "This email is already registered." });
        setServerError(data.error || "Authentication failed. Please check your details.");
        setLoading(false);
        return;
      }

      const next = returnPath(new URLSearchParams(window.location.search).get("next"));
      setUser(data.user);
      toast.success(data.message || (isLogin ? "Welcome back!" : "Account created successfully!"));
      navigate(next ?? (data.user.role === "ADMIN" ? "/admin" : "/"), { replace: true });
    } catch {
      setServerError("Could not reach the server. Check your connection and try again.");
      setLoading(false);
    }
  };

  const switchMode = (target: Mode) => {
    navigate(`/${target}${window.location.search}`, { replace: true });
  };

  const passwordType = showPassword ? "text" : "password";
  const reveal = (
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      aria-label={showPassword ? "Hide password" : "Show password"}
      aria-pressed={showPassword}
      className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/[0.08] dark:hover:text-slate-200"
    >
      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );

  return (
    <>
      <AuthHeading title={isLogin ? "Welcome back" : "Create your account"}>
        {isLogin
          ? "Sign in to reach your saved tools and favorites."
          : "Free, and your favorite tools go with you."}
      </AuthHeading>

      <nav
        aria-label="Sign in or register"
        className="mb-4 flex rounded-xl border border-slate-200/80 bg-slate-100/90 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]"
      >
        {TABS.map((tab) => (
          <a
            key={tab.mode}
            href={`/${tab.mode}`}
            aria-current={tab.mode === mode ? "page" : undefined}
            onClick={(e) => {
              e.preventDefault();
              switchMode(tab.mode);
            }}
            className={cn(
              "flex-1 rounded-lg py-2 text-center text-sm font-semibold transition-all",
              tab.mode === mode
                ? "bg-white text-slate-900 shadow-xs dark:bg-[#11212a] dark:text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            )}
          >
            {tab.label}
          </a>
        ))}
      </nav>

      {serverError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* method="post" keeps the password out of the address bar if the form is sent before scripts load. */}
      <form method="post" onSubmit={handleSubmit} noValidate className="@container space-y-3.5">
        {!isLogin && (
          <Field
            {...field("name")}
            label="Full name"
            icon={User}
            autoComplete="name"
            placeholder="Enter your full name"
          />
        )}
        <Field
          {...field("email")}
          label="Email address"
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
        />
        <div className={cn("grid gap-4", !isLogin && "@md:grid-cols-2")}>
          <Field
            {...field("password")}
            label="Password"
            icon={Lock}
            type={passwordType}
            autoComplete={isLogin ? "current-password" : "new-password"}
            placeholder={isLogin ? "Enter your password" : "Enter password"}
            describedBy={isLogin ? undefined : "password-rules"}
            trailing={reveal}
          />
          {!isLogin && (
            <Field
              {...field("confirm")}
              label="Confirm password"
              icon={Lock}
              type={passwordType}
              autoComplete="new-password"
              placeholder="Re-enter password"
              trailing={reveal}
            />
          )}
        </div>
        {!isLogin && <PasswordRules value={values.password} invalid={!!errors.password} />}

        {isLogin && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Forgot password?
            </button>
          </div>
        )}

        <div className="pt-1">
          <Button type="submit" disabled={loading} className={PRIMARY}>
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                {isLogin ? "Signing in..." : "Creating account..."}
              </>
            ) : (
              <>
                {isLogin ? "Sign in" : "Create free account"}
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </form>

      <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
        {isLogin ? (
          <>
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => switchMode("register")}
              className="font-semibold text-emerald-600 transition-colors hover:text-emerald-700 hover:underline dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              Register
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => switchMode("login")}
              className="font-semibold text-emerald-600 transition-colors hover:text-emerald-700 hover:underline dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              Sign In
            </button>
          </>
        )}
      </p>
    </>
  );
}
