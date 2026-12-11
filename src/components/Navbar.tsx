import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CaretDown, List, X } from "@phosphor-icons/react";
import { navProjects, pastDevelopments } from "@/lib/projects";
import { site } from "@/lib/site.config";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/story", label: "Our Story" },
  { to: "/leadership", label: "Leadership" },
  { to: "/our-community", label: "Life At ADC" },
  { to: "/contact", label: "Contact" },
] as const;

/**
 * Slim nav: ADC mark with the tagline beneath it, primary links + a Projects
 * dropdown (live pages, then past developments as names only). Transparent
 * over the hero, ivory veil once the page scrolls. Mobile → full-screen overlay.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropOpen(false);
    setMobileProjectsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Header always sits on its own ivory band so it never covers the hero film.
  const dark = false;


  const openDrop = () => {
    window.clearTimeout(closeTimer.current);
    setDropOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setDropOpen(false), 160);
  };

  const projectActive = navProjects.some((p) => pathname === `/${p.slug}`);

  const linkCls = (active: boolean) =>
    cn(
      "relative font-ui text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300",
      dark ? "text-pearl/85 hover:text-pearl" : "text-charcoal/75 hover:text-charcoal",
      active && (dark ? "text-pearl" : "text-charcoal"),
      "after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-saffron after:transition-all after:duration-500",
      active ? "after:w-full" : "after:w-0 hover:after:w-full"
    );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-all duration-500",
          "border-b border-charcoal/8 bg-ivory/95 backdrop-blur-md"
        )}
      >
        <div className="container-x flex h-[66px] sm:h-[78px] md:h-[86px] items-center justify-between">
          {/* logo mark */}
          <Link to="/" className="group flex flex-col items-start" aria-label={`${site.name} — home`}>
            <img
              src="/logos/Wbsite Logo_Header Logo220X60.png"
              alt={`${site.name} — ${site.legalName}`}
              className="h-[34px] sm:h-[42px] md:h-[50px] w-auto shrink-0 object-contain object-left"
            />
          </Link>

          {/* desktop nav */}
          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {navLinks.slice(0, 2).map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => linkCls(isActive)}>
                {l.label}
              </NavLink>
            ))}

            {/* Projects dropdown */}
            <div className="relative" onMouseEnter={openDrop} onMouseLeave={scheduleClose}>
              <button
                className={cn(linkCls(projectActive), "flex items-center gap-1.5")}
                aria-expanded={dropOpen}
                aria-haspopup="true"
                onClick={() => setDropOpen((v) => !v)}
              >
                Projects
                <CaretDown
                  size={11}
                  className={cn("transition-transform duration-300", dropOpen && "rotate-180")}
                />
              </button>
              <AnimatePresence>
                {dropOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 top-full min-w-[330px] -translate-x-1/2 pt-5"
                  >
                    <div className="border border-charcoal/8 bg-pearl p-2 shadow-[0_24px_60px_-24px_rgba(42,42,42,0.28)]">
                      {navProjects.map((p) => (
                        <Link
                          key={p.slug}
                          to={`/${p.slug}`}
                          className="group/item flex items-baseline justify-between gap-6 px-5 py-3 transition-colors duration-300 hover:bg-ivory"
                        >
                          <span className="font-body text-[0.95rem] font-medium text-charcoal transition-colors group-hover/item:text-saffron">
                            {p.name}
                          </span>
                          {p.status && p.slug === "ananta-enclave" && (
                            <span className="font-ui text-[0.52rem] uppercase tracking-[0.18em] text-warmgrey">
                              {p.status}
                            </span>
                          )}
                        </Link>
                      ))}

                      <div className="mt-2 border-t border-charcoal/10 px-5 pb-2 pt-3">
                        <Link
                          to="/communities"
                          className="group/deliv flex items-center justify-between py-2 transition-colors duration-300"
                        >
                          <span className="font-ui text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-saffron transition-colors group-hover/deliv:text-charcoal">
                            Delivered Communities
                          </span>
                          <span className="font-ui text-[0.68rem] text-saffron transition-transform duration-300 group-hover/deliv:translate-x-1">
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.slice(2).map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => linkCls(isActive)}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* mobile menu toggle */}
          <button
            className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal/5 p-2 text-charcoal transition-colors hover:bg-charcoal/10 active:scale-95 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
          </button>
        </div>
      </header>

      {/* mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[75] flex flex-col justify-between overflow-y-auto bg-pearl/98 backdrop-blur-xl pb-8 pt-24 md:hidden"
          >
            <div className="container-x flex-1 space-y-6">
              {/* Primary Links */}
              <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
                {/* 1. Home */}
                <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 }}>
                  <NavLink
                    to="/"
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between py-2 font-display text-xl uppercase tracking-[0.06em] transition-colors",
                        isActive ? "text-saffron font-semibold" : "text-charcoal active:text-saffron"
                      )
                    }
                  >
                    <span>Home</span>
                  </NavLink>
                </motion.div>

                {/* 2. Our Story */}
                <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.09 }}>
                  <NavLink
                    to="/story"
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between py-2 font-display text-xl uppercase tracking-[0.06em] transition-colors",
                        isActive ? "text-saffron font-semibold" : "text-charcoal active:text-saffron"
                      )
                    }
                  >
                    <span>Our Story</span>
                  </NavLink>
                </motion.div>

                {/* 3. Projects Accordion */}
                <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.13 }} className="border-y border-charcoal/8 py-1 my-1">
                  <button
                    onClick={() => setMobileProjectsOpen((v) => !v)}
                    className="flex w-full items-center justify-between py-2 font-display text-xl uppercase tracking-[0.06em] text-charcoal active:text-saffron cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      Projects
                      <CaretDown
                        size={16}
                        className={cn("text-saffron transition-transform duration-300", mobileProjectsOpen && "rotate-180")}
                      />
                    </span>
                  </button>

                  <AnimatePresence>
                    {mobileProjectsOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden pl-2"
                      >
                        <div className="my-2 space-y-2 border-l-2 border-saffron/40 pl-4 py-1">
                          {navProjects.map((p) => (
                            <Link
                              key={p.slug}
                              to={`/${p.slug}`}
                              onClick={() => setMenuOpen(false)}
                              className="flex items-center justify-between py-1.5 font-display text-base uppercase text-charcoal active:text-saffron transition-colors"
                            >
                              <span>{p.name}</span>
                              <span className="font-ui text-[0.65rem] text-saffron">→</span>
                            </Link>
                          ))}

                          {/* Horizontal Divider */}
                          <div className="my-3 border-t border-charcoal/10 pt-3">
                            <Link
                              to="/communities"
                              onClick={() => setMenuOpen(false)}
                              className="flex items-center justify-between rounded-lg bg-saffron/10 px-3.5 py-2.5 font-ui text-[0.72rem] font-bold uppercase tracking-[0.16em] text-saffron active:bg-saffron active:text-pearl transition-all"
                            >
                              <span>Delivered Communities</span>
                              <span className="font-bold">→</span>
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* 4. Leadership */}
                <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.17 }}>
                  <NavLink
                    to="/leadership"
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between py-2 font-display text-xl uppercase tracking-[0.06em] transition-colors",
                        isActive ? "text-saffron font-semibold" : "text-charcoal active:text-saffron"
                      )
                    }
                  >
                    <span>Leadership</span>
                  </NavLink>
                </motion.div>

                {/* 5. Community */}
                <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.21 }}>
                  <NavLink
                    to="/our-community"
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between py-2 font-display text-xl uppercase tracking-[0.06em] transition-colors",
                        isActive ? "text-saffron font-semibold" : "text-charcoal active:text-saffron"
                      )
                    }
                  >
                    <span>Life At ADC</span>
                  </NavLink>
                </motion.div>



                {/* 6. Contact */}
                <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}>
                  <NavLink
                    to="/contact"
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between py-2 font-display text-xl uppercase tracking-[0.06em] transition-colors",
                        isActive ? "text-saffron font-semibold" : "text-charcoal active:text-saffron"
                      )
                    }
                  >
                    <span>Contact</span>
                  </NavLink>
                </motion.div>
              </nav>
            </div>

            {/* Bottom Enquire Action Bar */}
            <div className="container-x mt-6 pt-5 border-t border-charcoal/8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center justify-between"
              >
                <div>
                  <p className="font-ui text-[0.58rem] uppercase tracking-[0.24em] text-warmgrey">{site.legalName}</p>
                  <p className="font-ui text-[0.68rem] text-charcoal/70">{site.city}</p>
                </div>
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg bg-saffron px-4 py-2 font-ui text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-pearl shadow-sm transition-transform active:scale-95"
                >
                  Enquire
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileLink({ to, label, index }: { to: string; label: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.06 + index * 0.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={to} className="block py-2 font-display text-[2rem] uppercase tracking-[0.05em] text-charcoal">
        {label}
      </Link>
    </motion.div>
  );
}
