"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { CategoriesGrid } from "@/components/home/CategoriesGrid";
import { PopularTools } from "@/components/home/PopularTools";
import { CategoryView } from "@/components/tools/CategoryView";
import { SearchResults } from "@/components/tools/SearchResults";
import { ToolRunner } from "@/components/tools/ToolRunner";
import { FavoritesView, RecentView } from "@/components/tools/FavoritesRecentViews";
import { StatsView } from "@/components/tools/StatsView";
import { CompareView } from "@/components/tools/CompareView";
import { ContactView } from "@/components/tools/ContactView";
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
import { SignOutView } from "@/components/auth/SignOutView";
import { RequestToolModal } from "@/components/tools/RequestToolModal";

function renderView({ view, categoryId, toolId }: Route): ReactNode {
  switch (view) {
    case "category":
      return <CategoryView categoryId={categoryId!} />;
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
      return <BlogView />;
    case "compare":
      return <CompareView />;
    case "contact":
      return <ContactView />;
    case "admin":
      return <AdminDashboard />;
    case "account":
      return <AccountView />;
    default:
      return (
        <>
          <Hero />
          <ToolOfTheDay />
          <CategoriesGrid />
          <PopularTools />
          <RecommendationsSection />
          <FeaturesSection />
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

  useEffect(() => {
    if (route.toolId) addRecent(route.toolId);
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
    <div className="flex min-h-screen flex-col bg-background">
      <ScrollProgress />
      <SEOMeta />
      <AccessibilityProvider>
        <Header />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${route.view}:${route.toolId ?? route.categoryId ?? ""}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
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
  );
}
