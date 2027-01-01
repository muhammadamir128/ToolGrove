"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { CategoriesGrid } from "@/components/home/CategoriesGrid";
import { PopularTools } from "@/components/home/PopularTools";
import { CategoryView } from "@/components/tools/CategoryView";
import { AllToolsView } from "@/components/tools/AllToolsView";
import { SearchResults } from "@/components/tools/SearchResults";
import { ToolRunner } from "@/components/tools/ToolRunner";
import { FavoritesView, RecentView } from "@/components/tools/FavoritesRecentViews";
import { StatsView } from "@/components/tools/StatsView";
import { CompareView } from "@/components/tools/CompareView";
import { ContactView } from "@/components/tools/ContactView";
import { RequestToolView } from "@/components/tools/RequestToolView";
import { AboutView, CookiesView, PrivacyView, TermsView } from "@/components/pages/InfoPages";
import { BlogView } from "@/components/blog/BlogView";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { useRoute } from "@/hooks/use-route";
import { isAuthScreen, type Route } from "@/lib/routes";
import { useStore } from "@/lib/store";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { CTASection } from "@/components/home/CTASection";
import { FAQSection } from "@/components/home/FAQSection";
import { RecommendationsSection } from "@/components/home/RecommendationsSection";
import { ToolOfTheDay } from "@/components/home/ToolOfTheDay";
import { ToolsMarquee } from "@/components/home/ToolsMarquee";
import { LiveToolSandbox } from "@/components/home/LiveToolSandbox";
import { CuratedWorkflows } from "@/components/home/CuratedWorkflows";
import { PrivacyPipeline } from "@/components/home/PrivacyPipeline";
import { GuidesAndRoadmap } from "@/components/home/GuidesAndRoadmap";
import { BackToTop } from "@/components/common/BackToTop";
import { CommandPalette } from "@/components/common/CommandPalette";
import { CompareBar } from "@/components/common/CompareBar";
import { ScrollProgress } from "@/components/common/ScrollProgress";
import { KeyboardShortcuts } from "@/components/common/KeyboardShortcuts";
import { KeyboardNav } from "@/components/common/KeyboardNav";
import { SEOMeta } from "@/components/common/SEOMeta";
import { CookieConsent } from "@/components/common/CookieConsent";
import { AccessibilityProvider } from "@/components/common/AccessibilityProvider";
import { AccountView } from "@/components/auth/AccountView";
import { AuthForm } from "@/components/auth/AuthForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordView, ResetPasswordView } from "@/components/auth/PasswordResetView";
import { SignOutView } from "@/components/auth/SignOutView";
import { RequestToolModal } from "@/components/tools/RequestToolModal";

function renderView({ view, categoryId, toolId, blogSlug }: Route): ReactNode {
  switch (view) {
    case "category":
      return <CategoryView categoryId={categoryId!} />;
    case "tools":
      return <AllToolsView />;
    case "tool":
      return <ToolRunner toolId={toolId!} />;
    case "search":
      return <SearchResults />;
    case "favorites":
      return <FavoritesView />;
    case "recent":
      return <RecentView />;
    case "stats":
      return <StatsView />;
    case "blog":
      return <BlogView slug={blogSlug} />;
    case "compare":
      return <CompareView />;
    case "contact":
      return <ContactView />;
    case "request-tool":
      return <RequestToolView />;
    case "about":
      return <AboutView />;
    case "privacy":
      return <PrivacyView />;
    case "terms":
      return <TermsView />;
    case "cookies":
      return <CookiesView />;
    case "admin":
      return <AdminDashboard />;
    case "account":
      return <AccountView />;
    default:
      return (
        <>
          <Hero />
          <ToolsMarquee />
          <ToolOfTheDay />
          <LiveToolSandbox />
          <CategoriesGrid />
          <PopularTools />
          <CuratedWorkflows />
          <PrivacyPipeline />
          <RecommendationsSection />
          <FeaturesSection />
          <GuidesAndRoadmap />
          <FAQSection />
          <CTASection />
        </>
      );
  }
}

export function AppShell() {
  const route = useRoute();
  const { hydrate, addRecent, setSearchQuery } = useStore();

  // Saved state is read after mount so the first render matches the server's.
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Register offline-capable service worker in production builds only.
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);

  useEffect(() => {
    if (!route.toolId) return;
    addRecent(route.toolId);
    fetch("/api/tools/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toolId: route.toolId, action: "view" }),
    }).catch(() => {});
  }, [route.toolId, addRecent]);

  useEffect(() => {
    const onPopState = () => setSearchQuery(new URLSearchParams(window.location.search).get("q") ?? "");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [setSearchQuery]);

  if (isAuthScreen(route.view)) {
    return (
      <>
        <SEOMeta />
        <AccessibilityProvider>
          <AuthShell>
            {route.view === "logout" ? (
              <SignOutView />
            ) : route.view === "forgot-password" ? (
              <ForgotPasswordView />
            ) : route.view === "reset-password" ? (
              <ResetPasswordView />
            ) : (
              // Keyed so typed passwords and errors do not carry over between the two forms.
              <AuthForm key={route.view} mode={route.view as "login" | "register"} />
            )}
          </AuthShell>
        </AccessibilityProvider>
      </>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-background">
        <ScrollProgress />
        <SEOMeta />
        <AccessibilityProvider>
          <Header />

          <main id="main-content" className="flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${route.view}:${route.toolId ?? route.categoryId ?? route.blogSlug ?? ""}`}
                initial={{ opacity: 0, y: 12, scale: 0.994 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.996 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {renderView(route)}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer />
          <BackToTop />
          <CommandPalette />
          <CompareBar />
          <KeyboardShortcuts />
          <KeyboardNav />
          <CookieConsent />
          <RequestToolModal />
        </AccessibilityProvider>
      </div>
    </MotionConfig>
  );
}
