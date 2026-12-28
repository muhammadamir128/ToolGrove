"use client";

import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { AuthHeading, UserSummary } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { navigate, returnPath } from "@/lib/routes";
import { useStore } from "@/lib/store";

export function SignOutView() {
  const { user, authReady, logout, openAuth, goHome } = useStore();

  const cancel = () => navigate(returnPath(new URLSearchParams(window.location.search).get("next")) ?? "/");

  const confirm = () => {
    logout();
    toast.success("You have been signed out.");
  };

  if (!user && !authReady) {
    return (
      <div role="status" className="flex justify-center">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600/30 border-t-emerald-600" />
        <span className="sr-only">Checking your session</span>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <AuthHeading title="You are signed out">Every tool still works without an account.</AuthHeading>
        <div className="space-y-3">
          <Button onClick={goHome} className="h-12 w-full rounded-xl bg-emerald-700 text-sm font-semibold text-white hover:bg-emerald-800">
            Back to home
          </Button>
          <Button variant="outline" onClick={() => openAuth("login")} className="h-12 w-full rounded-xl text-sm font-semibold">
            Sign in again
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <AuthHeading title="Sign out?">
        This ends your session on this device. Your saved favorites stay in your account.
      </AuthHeading>
      <UserSummary user={user} />
      <div className="mt-6 space-y-3">
        <Button onClick={confirm} className="h-12 w-full rounded-xl bg-rose-600 text-sm font-semibold text-white hover:bg-rose-700">
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
        <Button variant="outline" onClick={cancel} className="h-12 w-full rounded-xl text-sm font-semibold">
          Stay signed in
        </Button>
      </div>
    </>
  );
}
