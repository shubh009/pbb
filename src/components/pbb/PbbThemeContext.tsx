import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type PbbTheme = "ivory" | "midnight";
export type PbbModalType = "brochure" | "concierge" | "share" | null;

interface PbbThemeContextValue {
  theme: PbbTheme;
  setTheme: (theme: PbbTheme) => void;
  toggleTheme: () => void;
  activeModal: PbbModalType;
  openModal: (modal: Exclude<PbbModalType, null>) => void;
  closeModal: () => void;
}

const PbbThemeContext = createContext<PbbThemeContextValue | null>(null);

const STORAGE_KEY = "pbb-ui-theme-v2";

export function PbbThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<PbbTheme>(() => {
    if (typeof window === "undefined") return "midnight";
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "ivory" ? "ivory" : "midnight";
  });

  const [activeModal, setActiveModal] = useState<PbbModalType>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const setTheme = (next: PbbTheme) => setThemeState(next);
  const toggleTheme = () =>
    setThemeState((prev) => (prev === "ivory" ? "midnight" : "ivory"));
  const openModal = (modal: Exclude<PbbModalType, null>) => setActiveModal(modal);
  const closeModal = () => setActiveModal(null);

  return (
    <PbbThemeContext.Provider
      value={{ theme, setTheme, toggleTheme, activeModal, openModal, closeModal }}
    >
      <div
        data-pbb-theme={theme}
        className="min-h-screen bg-[var(--pbb-bg)] text-[var(--pbb-ink)] transition-colors duration-300"
      >
        {children}
      </div>
    </PbbThemeContext.Provider>
  );
}

export function usePbbTheme() {
  const ctx = useContext(PbbThemeContext);
  if (!ctx) {
    throw new Error("usePbbTheme must be used within PbbThemeProvider");
  }
  return ctx;
}

