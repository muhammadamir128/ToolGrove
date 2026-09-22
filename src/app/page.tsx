"use client";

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
import { useStore } from "@/lib/store";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { CTASection } from "@/components/home/CTASection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { RecommendationsSection } from "@/components/home/RecommendationsSection";
import { ToolOfTheDay } from "@/components/home/ToolOfTheDay";
import { TrendingToolsSection } from "@/components/home/TrendingToolsSection";
import { BackToTop } from "@/components/common/BackToTop";
import { CommandPalette } from "@/components/common/CommandPalette";
import { CompareBar } from "@/components/common/CompareBar";
import { ScrollProgress } from "@/components/common/ScrollProgress";
import { KeyboardShortcuts } from "@/components/common/KeyboardShortcuts";
import { KeyboardNav } from "@/components/common/KeyboardNav";
import { TrendingNow } from "@/components/common/TrendingNow";
import { SEOMeta } from "@/components/common/SEOMeta";
import { CookieConsent } from "@/components/common/CookieConsent";
import { AccessibilityProvider } from "@/components/common/AccessibilityProvider";
import { AuthModal } from "@/components/auth/AuthModal";
import { ProfileModal } from "@/components/auth/ProfileModal";
import { SignOutModal } from "@/components/auth/SignOutModal";
import { RequestToolModal } from "@/components/tools/RequestToolModal";

export default function Home() {
  const { view } = useStore();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ScrollProgress />
      <SEOMeta />
      <AccessibilityProvider>
      <Header />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          {view === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Hero />
              <ToolOfTheDay />
              <CategoriesGrid />
              <TrendingToolsSection />
              <PopularTools />
              <RecommendationsSection />
              <FeaturesSection />
              <TestimonialsSection />
              <FAQSection />
              <CTASection />
            </motion.div>
          )}

          {view === "category" && (
            <motion.div
              key="category"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <CategoryView />
            </motion.div>
          )}

          {view === "tool" && (
            <motion.div
              key="tool"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ToolRunner />
            </motion.div>
          )}

          {view === "search" && (
            <motion.div
              key="search"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <SearchResults />
            </motion.div>
          )}

          {view === "favorites" && (
            <motion.div
              key="favorites"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <FavoritesView />
            </motion.div>
          )}

          {view === "recent" && (
            <motion.div
              key="recent"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <RecentView />
            </motion.div>
          )}

          {view === "stats" && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <StatsView />
            </motion.div>
          )}

          {view === "blog" && (
            <motion.div
              key="blog"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <BlogView />
            </motion.div>
          )}

          {view === "compare" && (
            <motion.div
              key="compare"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <CompareView />
            </motion.div>
          )}

          {view === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ContactView />
            </motion.div>
          )}

          {view === "admin" && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <AdminDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      <BackToTop />
      <CommandPalette />
      <CompareBar />
      <KeyboardShortcuts />
      <KeyboardNav />
      <TrendingNow />
      <CookieConsent />
      <AuthModal />
      <ProfileModal />
      <SignOutModal />
      <RequestToolModal />
      </AccessibilityProvider>
    </div>
  );
}
