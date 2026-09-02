import { create } from "zustand";

export interface Review {
  id: string;
  toolId: string;
  rating: number;
  comment: string;
  author: string;
  date: string;
}

interface ReviewsState {
  reviews: Review[];
  userRatings: Record<string, number>;

  addReview: (toolId: string, rating: number, comment: string, author: string) => void;
  setUserRating: (toolId: string, rating: number) => void;
  getUserRating: (toolId: string) => number;
  getToolReviews: (toolId: string) => Review[];
  getAverageRating: (toolId: string) => number;
  getReviewCount: (toolId: string) => number;
}

const STORAGE_KEY = "toolsgrove-reviews";

function loadReviews(): { reviews: Review[]; userRatings: Record<string, number> } {
  if (typeof window === "undefined") return { reviews: [], userRatings: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { reviews: [], userRatings: {} };
    const parsed = JSON.parse(raw);
    return {
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      userRatings: typeof parsed.userRatings === "object" ? parsed.userRatings : {},
    };
  } catch {
    return { reviews: [], userRatings: {} };
  }
}

function persist(state: { reviews: Review[]; userRatings: Record<string, number> }) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

const initial = typeof window !== "undefined" ? loadReviews() : { reviews: [], userRatings: {} };

// Seed with some sample reviews for demo
const sampleReviews: Review[] = [
  { id: "s1", toolId: "calculators-basic-calculator", rating: 5, comment: "Simple and works perfectly. Just what I needed!", author: "Alex K.", date: "2026-08-20" },
  { id: "s2", toolId: "calculators-basic-calculator", rating: 4, comment: "Great calculator, would love keyboard support.", author: "Jamie L.", date: "2026-08-15" },
  { id: "s3", toolId: "developer-tools-json-formatter", rating: 5, comment: "Indispensable for my daily work. The validation is spot on.", author: "Dev Pro", date: "2026-08-22" },
  { id: "s4", toolId: "developer-tools-json-formatter", rating: 5, comment: "Best JSON formatter I've used. Fast and clean.", author: "Sarah M.", date: "2026-08-18" },
  { id: "s5", toolId: "text-tools-word-counter", rating: 5, comment: "Perfect for my writing work. Reading time estimate is a nice touch.", author: "Priya S.", date: "2026-08-25" },
  { id: "s6", toolId: "web-seo-tools-password-generator", rating: 5, comment: "Strong passwords instantly. The strength meter is helpful.", author: "James C.", date: "2026-08-19" },
  { id: "s7", toolId: "web-seo-tools-qr-generator", rating: 4, comment: "Quick and easy QR codes. Would like more customization.", author: "Maria G.", date: "2026-08-21" },
  { id: "s8", toolId: "converters-base-converter", rating: 5, comment: "All bases in one view. Super convenient for CS work.", author: "CS Student", date: "2026-08-23" },
];

const allReviews = [...sampleReviews, ...initial.reviews];

export const useReviews = create<ReviewsState>((set, get) => ({
  reviews: allReviews,
  userRatings: initial.userRatings,

  addReview: (toolId, rating, comment, author) => {
    const newReview: Review = {
      id: `r-${Date.now()}`,
      toolId,
      rating,
      comment,
      author: author || "Anonymous",
      date: new Date().toISOString().split("T")[0],
    };
    const state = get();
    const newReviews = [newReview, ...state.reviews];
    const newUserRatings = { ...state.userRatings, [toolId]: rating };
    set({ reviews: newReviews, userRatings: newUserRatings });
    persist({ reviews: newReviews.filter((r) => !r.id.startsWith("s")), userRatings: newUserRatings });
  },

  setUserRating: (toolId, rating) => {
    const state = get();
    const newUserRatings = { ...state.userRatings, [toolId]: rating };
    set({ userRatings: newUserRatings });
    persist({ reviews: state.reviews.filter((r) => !r.id.startsWith("s")), userRatings: newUserRatings });
  },

  getUserRating: (toolId) => get().userRatings[toolId] || 0,

  getToolReviews: (toolId) => get().reviews.filter((r) => r.toolId === toolId),

  getAverageRating: (toolId) => {
    const reviews = get().reviews.filter((r) => r.toolId === toolId);
    if (reviews.length === 0) return 0;
    return reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  },

  getReviewCount: (toolId) => get().reviews.filter((r) => r.toolId === toolId).length,
}));
