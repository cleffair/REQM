import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, MessageSquare, X } from 'lucide-react';
import { ORGANIZATION } from '../../data/organization';
import { PRIMARY_NAV } from '../../data/navigation';
import { useScrolled } from '../../hooks/useScrolled';
import { CINEMATIC_EASE } from '../../lib/motion';
import { Button } from '../common/Button';
import { Container } from '../common/Container';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled(20);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  // Close drawer on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const discordUrl = ORGANIZATION.discordInviteUrl;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-cinematic ${
        scrolled || mobileOpen
          ? 'bg-[#080609]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#080609]/85 via-[#080609]/40 to-transparent border-b border-transparent'
      }`}
    >
      <Container size="wide">
        <div className="flex h-[4.5rem] items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3 focus-visible:outline-none"
            aria-label={`${ORGANIZATION.fullName} — Home`}
          >
            <img
              src={ORGANIZATION.logoPath}
              alt={`${ORGANIZATION.fullName} logo`}
              className="h-9 w-auto object-contain transition-transform duration-300 ease-cinematic group-hover:scale-[1.03]"
            />
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-[0.18em] text-[#F2F0F5]">
                {ORGANIZATION.shortName}
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#A5A0AB]">
                {ORGANIZATION.fullName}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-2"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `group relative whitespace-nowrap px-3 py-2 font-display text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 xl:px-3.5 ${
                    isActive
                      ? 'text-[#F2F0F5]'
                      : 'text-[#A5A0AB] hover:text-[#F2F0F5]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[2px] h-[2px] origin-left scale-x-0 bg-white/30 transition-transform duration-300 ease-cinematic group-hover:scale-x-100 xl:inset-x-3.5"
                    />
                    {isActive && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : 'nav-active-indicator'}
                        transition={{ duration: 0.32, ease: CINEMATIC_EASE }}
                        className="absolute inset-x-3 -bottom-[2px] h-[2px] bg-gradient-to-r from-[#D71936] via-[#D9D9E0] to-[#FF2A45] xl:inset-x-3.5"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <div className="ml-3 pl-3 border-l border-white/10 xl:ml-4 xl:pl-4">
              {discordUrl ? (
                <Button
                  href={discordUrl}
                  external
                  variant="neon"
                  size="sm"
                  icon={<MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />}
                  iconPosition="left"
                >
                  Discord
                </Button>
              ) : (
                <Button
                  variant="neon"
                  size="sm"
                  disabled
                  title="Discord invite URL not configured yet in src/data/organization.ts"
                  ariaLabel="Discord server invite unavailable"
                  icon={<MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />}
                  iconPosition="left"
                >
                  Discord Soon
                </Button>
              )}
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.03] text-[#F2F0F5] transition-colors duration-200 hover:border-white/35 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
            className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto bg-[#080609]/98 backdrop-blur-xl border-t border-white/10 lg:hidden"
          >
            <Container className="flex min-h-full flex-col justify-between py-10">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {PRIMARY_NAV.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * idx,
                      duration: 0.3,
                      ease: CINEMATIC_EASE,
                    }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center justify-between border-b border-white/10 py-5 font-display text-3xl font-bold uppercase tracking-[0.06em] transition-colors ${
                          isActive
                            ? 'text-[#F2F0F5]'
                            : 'text-[#A5A0AB] hover:text-[#F2F0F5]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          {isActive && (
                            <span
                              className="h-2 w-2 bg-[#D71936] shadow-[0_0_12px_rgba(215,25,54,0.8)]"
                              aria-hidden="true"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="pt-10 space-y-4">
                {discordUrl ? (
                  <Button
                    href={discordUrl}
                    external
                    variant="neon"
                    size="lg"
                    className="w-full"
                    icon={<MessageSquare className="h-4 w-4" aria-hidden="true" />}
                    iconPosition="left"
                  >
                    Join Discord
                  </Button>
                ) : (
                  <Button
                    variant="neon"
                    size="lg"
                    disabled
                    className="w-full"
                    title="Discord invite URL not configured yet"
                    icon={<MessageSquare className="h-4 w-4" aria-hidden="true" />}
                    iconPosition="left"
                  >
                    Discord Coming Soon
                  </Button>
                )}

                <p className="text-center text-xs uppercase tracking-[0.2em] text-[#6F6A77]">
                  {ORGANIZATION.tagline}
                </p>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

