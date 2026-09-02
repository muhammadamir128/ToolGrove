"use client";

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  // Skip to content link handler
  const handleSkip = (e: React.MouseEvent) => {
    e.preventDefault();
    const main = document.getElementById("main-content");
    if (main) {
      main.setAttribute("tabindex", "-1");
      main.focus();
      main.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Skip to content link - visible on focus */}
      <a
        href="#main-content"
        onClick={handleSkip}
        className="sr-only z-[200] rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      {children}
    </>
  );
}
