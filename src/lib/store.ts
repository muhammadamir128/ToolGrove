import { create } from "zustand";
import { categoryPath, navigate, toolPath } from "@/lib/routes";
import { getToolById } from "@/lib/tools-data";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: string;
  avatar: string;
  createdAt?: string | Date;
}

interface AppState {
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

  hydrate: () => void;
  openSearch: (query: string) => void;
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

const knownTools = (ids: string[]) => ids.filter((id) => getToolById(id));

function saveFavorites(favorites: string[]) {
  fetch("/api/user/favorites", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ favorites }),
  }).catch(() => {});
}

async function fetchFavorites(): Promise<string[] | null> {
  try {
    const data = await (await fetch("/api/user/favorites")).json();
    return data.success && Array.isArray(data.favorites) ? data.favorites : null;
  } catch {
    return null;
  }
}

export const useStore = create<AppState>((set, get) => ({
  searchQuery: "",
  favorites: [],
  recentTools: [],
  compareList: [],
  user: null,
  authModalOpen: false,
  authModalTab: "login",
  profileModalOpen: false,
  requestToolModalOpen: false,
  signOutModalOpen: false,

  openSignOutModal: () => set({ signOutModalOpen: true }),
  closeSignOutModal: () => set({ signOutModalOpen: false }),

  // Runs once on the client. The session cookie, not localStorage, decides who is signed in.
  hydrate: () => {
    const saved = loadPersisted();
    const params = new URLSearchParams(window.location.search);
    set({
      favorites: knownTools(saved.favorites),
      recentTools: knownTools(saved.recentTools),
      user: saved.user,
      searchQuery: params.get("q") ?? "",
    });
    // Redirects from old ?tool= / ?category= links keep the parameter; drop it.
    if (params.has("tool") || params.has("category")) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then(async (data) => {
        if (!data) return;
        const user: UserProfile | null = data.authenticated ? data.user : null;
        set({ user });
        persistUser(user);
        if (!user) return;
        const favorites = await fetchFavorites();
        if (favorites) {
          set({ favorites: knownTools(favorites) });
          persist({ favorites: get().favorites, recentTools: get().recentTools });
        }
      })
      .catch(() => {});
  },

  // Called after signing in: favorites saved while signed out are merged into the account.
  setUser: (user) => {
    set({ user });
    persistUser(user);
    if (!user) return;
    fetchFavorites().then((remote) => {
      if (!remote) return;
      const merged = knownTools(Array.from(new Set([...get().favorites, ...remote])));
      set({ favorites: merged });
      persist({ favorites: merged, recentTools: get().recentTools });
      if (merged.length !== remote.length) saveFavorites(merged);
    });
  },

  logout: () => {
    set({ user: null, profileModalOpen: false });
    persistUser(null);
    fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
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

  openCategory: (categoryId) => navigate(categoryPath(categoryId)),

  openTool: (toolId) => navigate(toolPath(toolId)),

  goHome: () => {
    set({ searchQuery: "" });
    navigate("/");
  },

  openSearch: (query) => {
    set({ searchQuery: query });
    navigate(`/search?q=${encodeURIComponent(query)}`);
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  toggleFavorite: (toolId) => {
    const state = get();
    const newFavs = state.favorites.includes(toolId)
      ? state.favorites.filter((id) => id !== toolId)
      : [...state.favorites, toolId];
    set({ favorites: newFavs });
    persist({ favorites: newFavs, recentTools: state.recentTools });

    if (state.user) saveFavorites(newFavs);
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

  openFavorites: () => navigate("/favorites"),
  openRecent: () => navigate("/recent"),
  openStats: () => navigate("/stats"),
  openBlog: () => navigate("/blog"),
  openCompare: () => navigate("/compare"),
  openContact: () => navigate("/contact"),
  openAdmin: () => navigate("/admin"),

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
