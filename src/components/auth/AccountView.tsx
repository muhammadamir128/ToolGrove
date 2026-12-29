"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Circle,
  Eye,
  EyeOff,
  Heart,
  History,
  KeyRound,
  Loader2,
  LogOut,
  Save,
  ShieldCheck,
  Trash2,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { ToolCard } from "@/components/tools/ToolCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { confirmError, MAX_LENGTH, nameError, newPasswordError, PASSWORD_RULES } from "@/lib/auth-validation";
import { navigate } from "@/lib/routes";
import { useStore } from "@/lib/store";
import { getCategoryById, getToolById } from "@/lib/tools-data";
import { cn } from "@/lib/utils";

const CONTAINER = "mx-auto w-full max-w-[1720px] px-4 sm:px-6 lg:px-8 xl:px-12";
const PANEL = "rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900";

export function AccountView() {
  const { user, authReady, favorites, recentTools, openTool, openAdmin, openSignOut, goHome, setUser, logout } =
    useStore();

  // Edit profile state (null means untouched, fall back to user.name)
  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const [profileSaving, setProfileSaving] = useState(false);

  // Change password state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);

  // Delete account state
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (authReady && !user) navigate("/login?next=/account", { replace: true });
  }, [authReady, user]);

  if (!user) {
    return (
      <div role="status" className="flex min-h-[60vh] items-center justify-center">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600/30 border-t-emerald-600" />
        <span className="sr-only">Loading your account</span>
      </div>
    );
  }

  const nameInput = nameDraft ?? user.name;
  const saved = favorites.flatMap((id) => getToolById(id) ?? []);
  const recent = recentTools.flatMap((id) => getToolById(id) ?? []);
  const isAdmin = user.role === "ADMIN";

  const details = [
    { label: "Name", value: user.name },
    { label: "Email", value: user.email },
    { label: "Account type", value: isAdmin ? "Administrator" : "Member" },
    ...(!isAdmin && user.createdAt
      ? [{ label: "Member since", value: new Date(user.createdAt).toLocaleDateString(undefined, { dateStyle: "long" }) }]
      : []),
  ];

  const handleProfileSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const err = nameError(nameInput);
    if (err) {
      toast.error(err);
      return;
    }
    setProfileSaving(true);
    try {
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nameInput.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "Failed to update profile.");
        return;
      }
      setUser(data.user);
      setNameDraft(null);
      toast.success("Profile updated!");
    } catch {
      toast.error("Could not reach the server. Please try again.");
    } finally {
      setProfileSaving(false);
    }
  };

  const handlePasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      toast.error("Enter your current password.");
      return;
    }
    const newErr = newPasswordError(newPassword);
    if (newErr) {
      toast.error(newErr);
      return;
    }
    const confErr = confirmError(newPassword, confirmPassword);
    if (confErr) {
      toast.error(confErr);
      return;
    }
    setPasswordSaving(true);
    try {
      const res = await fetch("/api/user/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "Failed to update password.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Password updated successfully!");
    } catch {
      toast.error("Could not reach the server. Please try again.");
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleDeleteAccount = async (e: FormEvent) => {
    e.preventDefault();
    if (!deletePassword) {
      toast.error("Enter your password to confirm deletion.");
      return;
    }
    setDeleting(true);
    try {
      const res = await fetch("/api/user/account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: deletePassword }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        toast.error(data.error || "Could not delete account.");
        return;
      }
      toast.success("Your account has been deleted.");
      logout();
      navigate("/", { replace: true });
    } catch {
      toast.error("Could not reach the server. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-[70vh] bg-slate-50/70 pb-16 dark:bg-slate-950">
      <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className={`${CONTAINER} flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between`}>
          <div className="flex min-w-0 items-center gap-4">
            <img src={user.avatar} alt="" className="h-16 w-16 shrink-0 rounded-2xl bg-emerald-50 p-1 dark:bg-slate-950" />
            <div className="min-w-0">
              <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">{user.name}</h1>
              <p className="truncate text-sm text-slate-600 dark:text-slate-400">{user.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {isAdmin && (
              <Button onClick={openAdmin} className="h-10 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800">
                <ShieldCheck className="h-4 w-4" />
                Admin panel
              </Button>
            )}
            <Button variant="outline" onClick={openSignOut} className="h-10 rounded-xl">
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        </div>
      </div>

      <div className={`${CONTAINER} grid gap-8 pt-8 lg:grid-cols-[minmax(0,1fr)_380px]`}>
        <section aria-labelledby="saved-tools">
          <h2 id="saved-tools" className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <Heart className="h-5 w-5 text-rose-500" />
            Favorite tools
            <span className="text-sm font-medium text-slate-500">{saved.length}</span>
          </h2>
          {saved.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3 min-[1760px]:grid-cols-4">
              {saved.map((tool, index) => (
                <ToolCard key={tool.id} tool={tool} index={index} />
              ))}
            </div>
          ) : (
            <div className={`${PANEL} flex flex-col items-center px-6 py-16 text-center`}>
              <Heart className="h-10 w-10 text-slate-300 dark:text-slate-700" />
              <p className="mt-4 text-base font-semibold text-slate-900 dark:text-white">No favorites yet</p>
              <p className="mt-1 max-w-sm text-sm text-slate-600 dark:text-slate-400">
                Select the heart on any tool and it will be saved here.
              </p>
              <Button onClick={goHome} className="mt-5 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800">
                Browse tools
              </Button>
            </div>
          )}
        </section>

        <div className="space-y-6">
          <section aria-labelledby="account-details" className={`${PANEL} p-6`}>
            <h2 id="account-details" className="text-lg font-bold text-slate-900 dark:text-white">Account details</h2>
            <dl className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
              {details.map(({ label, value }) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="shrink-0 text-sm text-slate-500 dark:text-slate-400">{label}</dt>
                  <dd className="min-w-0 break-words text-right text-sm font-medium text-slate-900 dark:text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {!isAdmin && (
            <>
              <section aria-labelledby="edit-profile" className={`${PANEL} p-6`}>
                <h2 id="edit-profile" className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                  <UserIcon className="h-5 w-5 text-emerald-600" />
                  Edit profile
                </h2>
                <form onSubmit={handleProfileSubmit} className="mt-4 space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="profile-name">Display name</Label>
                    <Input
                      id="profile-name"
                      value={nameInput}
                      onChange={(e) => setNameDraft(e.target.value)}
                      maxLength={MAX_LENGTH.name}
                      placeholder="Your full name"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={profileSaving || nameInput.trim() === user.name}
                    className="w-full rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    {profileSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    Save name
                  </Button>
                </form>
              </section>

              <section aria-labelledby="change-password" className={`${PANEL} p-6`}>
                <div className="flex items-center justify-between">
                  <h2 id="change-password" className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                    <KeyRound className="h-5 w-5 text-emerald-600" />
                    Change password
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowPasswords((v) => !v)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                    aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                  >
                    {showPasswords ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <form onSubmit={handlePasswordSubmit} className="mt-4 space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="current-password">Current password</Label>
                    <Input
                      id="current-password"
                      type={showPasswords ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      autoComplete="current-password"
                      maxLength={MAX_LENGTH.password}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="new-password">New password</Label>
                    <Input
                      id="new-password"
                      type={showPasswords ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      autoComplete="new-password"
                      maxLength={MAX_LENGTH.password}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="confirm-new-password">Confirm new password</Label>
                    <Input
                      id="confirm-new-password"
                      type={showPasswords ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      autoComplete="new-password"
                      maxLength={MAX_LENGTH.password}
                    />
                  </div>
                  <ul aria-label="Password requirements" className="flex flex-wrap gap-x-3 gap-y-1 pt-0.5">
                    {PASSWORD_RULES.map(({ label, test }) => {
                      const met = test(newPassword);
                      const Mark = met ? Check : Circle;
                      return (
                        <li
                          key={label}
                          className={cn(
                            "flex items-center gap-1 text-[11px]",
                            met ? "text-emerald-700 dark:text-emerald-400" : "text-slate-500 dark:text-slate-400"
                          )}
                        >
                          <Mark aria-hidden className={met ? "h-3 w-3" : "h-3 w-3 scale-50 fill-current"} />
                          {label}
                        </li>
                      );
                    })}
                  </ul>
                  <Button
                    type="submit"
                    disabled={passwordSaving}
                    variant="outline"
                    className="w-full rounded-xl"
                  >
                    {passwordSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
                    Update password
                  </Button>
                </form>
              </section>
            </>
          )}

          <section aria-labelledby="recent-tools" className={`${PANEL} p-6`}>
            <h2 id="recent-tools" className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <History className="h-5 w-5 text-emerald-600" />
              Recently used
            </h2>
            {recent.length ? (
              <ul className="mt-3 space-y-1">
                {recent.map((tool) => (
                  <li key={tool.id}>
                    <button
                      type="button"
                      onClick={() => openTool(tool.id)}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-emerald-50 dark:hover:bg-slate-800"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">{tool.name}</span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">{getCategoryById(tool.categoryId)?.name}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-emerald-600" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Tools you open will be listed here.</p>
            )}
          </section>

          {!isAdmin && (
            <section aria-labelledby="danger-zone" className="rounded-2xl border border-rose-200 bg-rose-50/40 p-6 dark:border-rose-900/60 dark:bg-rose-950/20">
              <h2 id="danger-zone" className="flex items-center gap-2 text-base font-bold text-rose-800 dark:text-rose-300">
                <Trash2 className="h-4 w-4" />
                Delete account
              </h2>
              <p className="mt-1 text-xs text-rose-700/85 dark:text-rose-300/80">
                Permanently remove your account and synced favorites from ToolsGrove.
              </p>
              {!deleteOpen ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDeleteOpen(true)}
                  className="mt-4 w-full rounded-xl border-rose-300 text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:text-rose-300 dark:hover:bg-rose-950/60"
                >
                  Delete my account
                </Button>
              ) : (
                <form onSubmit={handleDeleteAccount} className="mt-4 space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="delete-password" className="text-xs text-rose-800 dark:text-rose-300">
                      Confirm with your password
                    </Label>
                    <Input
                      id="delete-password"
                      type="password"
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      className="bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      disabled={deleting}
                      className="flex-1 rounded-xl bg-rose-600 text-white hover:bg-rose-700"
                    >
                      {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                      Confirm delete
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setDeleteOpen(false);
                        setDeletePassword("");
                      }}
                      className="rounded-xl"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
