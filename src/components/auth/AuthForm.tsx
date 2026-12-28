"use client";

import { useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowRight, Check, Circle, Eye, EyeOff, Lock, Mail, User, type LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { AuthHeading, UserSummary } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { confirmError, emailError, MAX_LENGTH, nameError, newPasswordError, PASSWORD_RULES } from "@/lib/auth-validation";
import { navigate, returnPath } from "@/lib/routes";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

type Mode = "login" | "register";
type FieldName = "name" | "email" | "password" | "confirm";

const TABS: { mode: Mode; label: string }[] = [
  { mode: "login", label: "Sign In" },
  { mode: "register", label: "Register" },
];

const PRIMARY = "h-12 w-full rounded-xl bg-emerald-700 text-sm font-semibold text-white hover:bg-emerald-800";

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
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          id={id}
          name={id}
          aria-invalid={!!error}
          aria-describedby={[error && `${id}-note`, describedBy].filter(Boolean).join(" ") || undefined}
          required
          className={cn("h-12 rounded-xl pl-11", trailing && "pr-12")}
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
    <ul id="password-rules" aria-label="Password requirements" className="flex flex-wrap gap-x-4 gap-y-1.5">
      {PASSWORD_RULES.map(({ label, test }) => {
        const met = test(value);
        const Mark = met ? Check : Circle;
        return (
          <li
            key={label}
            className={cn(
              "flex items-center gap-1.5 text-xs",
              met ? "text-emerald-700 dark:text-emerald-400" : invalid ? "text-rose-600 dark:text-rose-400" : "text-slate-500 dark:text-slate-400"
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

  const [values, setValues] = useState<Record<FieldName, string>>({ name: "", email: "", password: "", confirm: "" });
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
          <Button variant="outline" onClick={openSignOut} className="h-12 w-full rounded-xl text-sm font-semibold">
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
    // Sign-in leaves the password itself to the server.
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
      // A message that is already showing follows the typing until the value is right.
      setErrors((current) => ({
        ...current,
        [id]: current[id] && check(id, next),
        ...(id === "password" && current.confirm ? { confirm: check("confirm", next) } : {}),
      }));
    },
    // Check on leaving a field, but stay quiet about fields that were only tabbed past.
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
        body: JSON.stringify(isLogin ? { email: email.trim(), password } : { name: name.trim(), email: email.trim(), password }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        // 409: the address is taken, so mark that field too.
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

  const passwordType = showPassword ? "text" : "password";
  const reveal = (
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      aria-label={showPassword ? "Hide password" : "Show password"}
      aria-pressed={showPassword}
      className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
    >
      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );

  return (
    <>
      <AuthHeading title={isLogin ? "Welcome back" : "Create your account"}>
        {isLogin ? "Sign in to reach your saved tools and favorites." : "Free, and your favorite tools go with you."}
      </AuthHeading>

      <nav aria-label="Sign in or register" className="mb-5 flex rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
        {TABS.map((tab) => (
          <a
            key={tab.mode}
            href={`/${tab.mode}`}
            aria-current={tab.mode === mode ? "page" : undefined}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/${tab.mode}${window.location.search}`, { replace: true });
            }}
            className={cn(
              "flex-1 rounded-lg py-2 text-center text-sm font-semibold transition-colors",
              tab.mode === mode
                ? "bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white"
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
      <form method="post" onSubmit={handleSubmit} noValidate className="@container space-y-4">
        {!isLogin && <Field {...field("name")} label="Full name" icon={User} autoComplete="name" placeholder="Enter your full name" />}
        <Field {...field("email")} label="Email address" icon={Mail} type="email" autoComplete="email" placeholder="Enter your email address" />
        {/* Side by side only when the form itself is wide enough to show both placeholders. */}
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
            <Field {...field("confirm")} label="Confirm password" icon={Lock} type={passwordType} autoComplete="new-password" placeholder="Re-enter password" />
          )}
        </div>
        {!isLogin && <PasswordRules value={values.password} invalid={!!errors.password} />}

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
      </form>
    </>
  );
}
