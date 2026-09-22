import { create } from "zustand";

export type View = "home" | "category" | "tool" | "search" | "favorites" | "recent" | "stats" | "blog" | "compare" | "contact" | "admin";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: string;
  avatar: string;
  createdAt?: string | Date;
}

interface AppState {
  view: View;
  activeCategoryId: string | null;
  activeToolId: string | null;
  searchQuery: string;
  favorites: string[];
  recentTools: string[];
  compareList: string[];
  user: UserProfile | null;
  authModalOpen: boolean;
  authModalTab: "login" | "register";
  profileModalOpen: boolean;
  requestToolModalOpen: boolean;
  signOutModalOpen: boolean;

  openSignOutModal: () => void;
  closeSignOutModal: () => void;

  setView: (view: View) => void;
  openCategory: (categoryId: string) => void;
  openTool: (toolId: string) => void;
  goHome: () => void;
  setSearchQuery: (query: string) => void;
  toggleFavorite: (toolId: string) => void;
  addRecent: (toolId: string) => void;
  clearRecent: () => void;
  openFavorites: () => void;
  openRecent: () => void;
  openStats: () => void;
  openBlog: () => void;
  openCompare: () => void;
  openContact: () => void;
  openAdmin: () => void;
  toggleCompare: (toolId: string) => void;
  clearCompare: () => void;
  setUser: (user: UserProfile | null) => void;
  logout: () => void;
  openAuthModal: (tab?: "login" | "register") => void;
  closeAuthModal: () => void;
  openProfileModal: () => void;
  closeProfileModal: () => void;
  openRequestToolModal: () => void;
  closeRequestToolModal: () => void;
}

const STORAGE_KEY = "toolsgrove-state";
const USER_KEY = "toolsgrove-user";

function loadPersisted(): { favorites: string[]; recentTools: string[]; user: UserProfile | null } {
  if (typeof window === "undefined") return { favorites: [], recentTools: [], user: null };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const userRaw = window.localStorage.getItem(USER_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const parsedUser = userRaw ? JSON.parse(userRaw) : null;
    return {
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      recentTools: Array.isArray(parsed.recentTools) ? parsed.recentTools : [],
      user: parsedUser || null,
    };
  } catch {
    return { favorites: [], recentTools: [], user: null };
  }
}

function persist(state: { favorites: string[]; recentTools: string[] }) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ favorites: state.favorites, recentTools: state.recentTools })
    );
  } catch {
    // ignore
  }
}

function persistUser(user: UserProfile | null) {
  if (typeof window === "undefined") return;
  try {
    if (user) {
      window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(USER_KEY);
    }
  } catch {
    // ignore
  }
}

// Initialize with persisted data (lazy on client)
const initial = typeof window !== "undefined" ? loadPersisted() : { favorites: [], recentTools: [], user: null };

export const useStore = create<AppState>((set, get) => ({
  view: "home",
  activeCategoryId: null,
  activeToolId: null,
  searchQuery: "",
  favorites: initial.favorites,
  recentTools: initial.recentTools,
  compareList: [],
  user: initial.user,
  authModalOpen: false,
  authModalTab: "login",
  profileModalOpen: false,
  requestToolModalOpen: false,
  signOutModalOpen: false,

  openSignOutModal: () => set({ signOutModalOpen: true }),
  closeSignOutModal: () => set({ signOutModalOpen: false }),

  setUser: (user) => {
    set({ user });
    persistUser(user);
    // Sync cloud favorites on login
    if (user?.email) {
      fetch(`/api/user/favorites?email=${encodeURIComponent(user.email)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success && Array.isArray(data.favorites) && data.favorites.length > 0) {
            const currentFavs = get().favorites;
            const merged = Array.from(new Set([...currentFavs, ...data.favorites]));
            set({ favorites: merged });
            persist({ favorites: merged, recentTools: get().recentTools });
          }
        })
        .catch(() => {});
    }
  },

  logout: () => {
    set({ user: null, profileModalOpen: false });
    persistUser(null);
  },

  openAuthModal: (tab = "login") =>
    set({ authModalOpen: true, authModalTab: tab }),

  closeAuthModal: () =>
    set({ authModalOpen: false }),

  openProfileModal: () =>
    set({ profileModalOpen: true }),

  closeProfileModal: () =>
    set({ profileModalOpen: false }),

  openRequestToolModal: () =>
    set({ requestToolModalOpen: true }),

  closeRequestToolModal: () =>
    set({ requestToolModalOpen: false }),

  setView: (view) => set({ view }),

  openCategory: (categoryId) =>
    set({ view: "category", activeCategoryId: categoryId, activeToolId: null }),

  openTool: (toolId) => {
    const state = get();
    const newRecent = [
      toolId,
      ...state.recentTools.filter((id) => id !== toolId),
    ].slice(0, 8);
    set({
      view: "tool",
      activeToolId: toolId,
      activeCategoryId: null,
      recentTools: newRecent,
    });
    persist({ favorites: state.favorites, recentTools: newRecent });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  },

  goHome: () =>
    set({ view: "home", activeCategoryId: null, activeToolId: null, searchQuery: "" }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  toggleFavorite: (toolId) => {
    const state = get();
    const newFavs = state.favorites.includes(toolId)
      ? state.favorites.filter((id) => id !== toolId)
      : [...state.favorites, toolId];
    set({ favorites: newFavs });
    persist({ favorites: newFavs, recentTools: state.recentTools });

    // Sync to cloud if user logged in
    if (state.user?.email) {
      fetch("/api/user/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: state.user.email, favorites: newFavs }),
      }).catch(() => {});
    }
  },

  addRecent: (toolId) => {
    const state = get();
    const newRecent = [
      toolId,
      ...state.recentTools.filter((id) => id !== toolId),
    ].slice(0, 8);
    set({ recentTools: newRecent });
    persist({ favorites: state.favorites, recentTools: newRecent });
  },

  clearRecent: () => {
    const state = get();
    set({ recentTools: [] });
    persist({ favorites: state.favorites, recentTools: [] });
  },

  openFavorites: () =>
    set({ view: "favorites", activeCategoryId: null, activeToolId: null }),

  openRecent: () =>
    set({ view: "recent", activeCategoryId: null, activeToolId: null }),

  openStats: () =>
    set({ view: "stats", activeCategoryId: null, activeToolId: null }),

  openBlog: () =>
    set({ view: "blog", activeCategoryId: null, activeToolId: null }),

  openCompare: () =>
    set({ view: "compare", activeCategoryId: null, activeToolId: null }),

  openContact: () =>
    set({ view: "contact", activeCategoryId: null, activeToolId: null }),

  openAdmin: () =>
    set({ view: "admin", activeCategoryId: null, activeToolId: null }),

  toggleCompare: (toolId) => {
    const state = get();
    const newCompare = state.compareList.includes(toolId)
      ? state.compareList.filter((id) => id !== toolId)
      : state.compareList.length >= 4
        ? [...state.compareList.slice(1), toolId]
        : [...state.compareList, toolId];
    set({ compareList: newCompare });
  },

  clearCompare: () => set({ compareList: [] }),
}));
