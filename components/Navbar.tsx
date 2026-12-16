'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Globe, Heart, Menu, Sparkles, User, X } from 'lucide-react';
import { useAppState } from '@/components/AppStateProvider';
import { UI_COPY, type LanguageCode } from '@/lib/data';

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'EN', label: 'English' },
  { code: 'AR', label: 'العربية' },
  { code: 'FR', label: 'Français' },
];

export function Navbar() {
  const pathname = usePathname();
  const {
    shortlistIds,
    language,
    setLanguage,
    setShortlistOpen,
    setListPropertyOpen,
    setSignInOpen,
    user,
    isAuthenticated,
    loading
  } = useAppState();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [buyMenuOpen, setBuyMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);

  const copy = UI_COPY[language];
  const isListingsRoute = pathname?.startsWith('/properties');

  const userShortlistCount = shortlistIds.filter(
    (item) => item.userId === user?.id
  ).length;

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
      if (buyRef.current && !buyRef.current.contains(event.target as Node)) {
        setBuyMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          {/* Left: Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <span className="w-10 h-10 rounded bg-primary text-accent flex items-center justify-center border border-primary font-headline text-xl font-semibold tracking-tight">
              A
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-primary tracking-wide whitespace-nowrap">
                AURELIA
              </span>
              <span className="font-label text-label-sm uppercase text-text-subtle whitespace-nowrap">
                Dubai Estates
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            <div
              ref={buyRef}
              className="relative"
              onMouseEnter={() => setBuyMenuOpen(true)}
              onMouseLeave={() => setBuyMenuOpen(false)}
            >
              <button
                type="button"
                aria-expanded={buyMenuOpen}
                onClick={() => setBuyMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 font-label text-label-lg transition-colors duration-150 py-2 whitespace-nowrap shrink-0 ${isListingsRoute
                    ? 'text-primary border-b-2 border-accent'
                    : 'text-text-charcoal hover:text-primary'
                  }`}
              >
                <span className='cursor-pointer'>{copy.navBuy}</span>
                <ChevronDown className="w-4 h-4 text-text-subtle" aria-hidden="true" />
              </button>
              {buyMenuOpen && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50">
                  <div className="bg-surface border border-border-soft rounded-md p-2 flex flex-col gap-1 hero-panel-shadow">
                    <Link
                      href="/properties?purpose=Buy&type=Apartment"
                      onClick={() => setBuyMenuOpen(false)}
                      className="px-3 py-2 rounded-sm font-body text-body-md text-text-charcoal hover:bg-surface-ivory hover:text-primary transition-colors duration-150 whitespace-nowrap"
                    >
                      Apartments for Sale
                    </Link>
                    <Link
                      href="/properties?purpose=Buy&type=Villa"
                      onClick={() => setBuyMenuOpen(false)}
                      className="px-3 py-2 rounded-sm font-body text-body-md text-text-charcoal hover:bg-surface-ivory hover:text-primary transition-colors duration-150 whitespace-nowrap"
                    >
                      Luxury Villas
                    </Link>
                    <Link
                      href="/properties?purpose=Buy&type=Penthouse"
                      onClick={() => setBuyMenuOpen(false)}
                      className="px-3 py-2 rounded-sm font-body text-body-md text-text-charcoal hover:bg-surface-ivory hover:text-primary transition-colors duration-150 whitespace-nowrap"
                    >
                      Penthouses
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/properties?purpose=Rent"
              className="font-label text-label-lg text-text-charcoal hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {copy.navRent}
            </Link>
            {/* <Link
              href="/#off-plan"
              className="font-label text-label-lg text-text-charcoal hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {copy.navOffPlan}
            </Link> */}
            <Link
              href="/properties?type=Commercial"
              className="font-label text-label-lg text-text-charcoal hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {copy.navCommercial}
            </Link>
            <Link
              href="/#popular-locations"
              className="font-label text-label-lg text-text-charcoal hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {copy.navExplore}
            </Link>
            <Link
              href="/ask-ai"
              onClick={() => setMobileOpen(false)}
              className="font-label flex items-center gap-1 text-label-lg text-text-charcoal hover:text-primary py-1"
            >
              Ask AI  <Sparkles className="w-3.5 h-3.5 text-accent" />
            </Link>
          </nav>

          {/* Right: Language, CTA, Shortlist, Profile & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div ref={langRef} className="hidden sm:relative sm:block">
              <button
                type="button"
                aria-label="Select Language"
                aria-expanded={langOpen}
                onClick={() => setLangOpen((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 rounded border border-border-soft bg-surface text-text-charcoal hover:border-border-strong font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Globe className="w-4 h-4 text-text-subtle" aria-hidden="true" />
                <span>{language}</span>
                <ChevronDown className="w-3.5 h-3.5 text-text-subtle" aria-hidden="true" />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-36 bg-surface border border-border-soft rounded-md p-1.5 z-50 hero-panel-shadow flex flex-col gap-0.5">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangOpen(false);
                      }}
                      className={`w-full cursor-pointer text-left px-3 py-1.5 rounded-sm font-body text-body-md transition-colors ${language === lang.code
                          ? 'text-primary bg-surface-ivory font-medium'
                          : 'text-text-charcoal hover:bg-surface-ivory'
                        }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setListPropertyOpen(true)}
              className="hidden cursor-pointer md:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-primary bg-surface text-primary font-label text-label-lg hover:bg-surface-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>{copy.listProperty}</span>
            </button>

            <button
              type="button"
              aria-label="View shortlisted properties"
              onClick={() => setShortlistOpen(true)}
              className="relative cursor-pointer inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border-soft text-primary hover:border-accent transition-colors duration-150 shrink-0"
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              {userShortlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-on-accent font-label text-label-sm flex items-center justify-center tabular-nums">
                  {userShortlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label={isAuthenticated ? `Account: ${user?.name}` : 'Sign in or user profile'}
              onClick={() => setSignInOpen(true)}
              className="cursor-pointer inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border-soft text-primary hover:border-primary transition-colors duration-150 shrink-0"
            >
              {isAuthenticated ? (
                <span className="font-label text-label-sm uppercase text-primary">
                  {user?.name.slice(0, 2)}
                </span>
              ) : (
                <User className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-border-soft text-primary hover:bg-surface-ivory transition-colors duration-150 shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-primary-deep/60"
            aria-hidden="true"
          />
          <aside className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-surface border-l border-border-soft p-6 pb-10 flex flex-col gap-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-border-soft">
              <span className="font-headline text-title-md text-primary">AURELIA ESTATES</span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 rounded-full border border-border-soft flex items-center justify-center text-primary hover:bg-surface-ivory"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
              <Link
                href="/properties?purpose=Buy"
                onClick={() => setMobileOpen(false)}
                className="font-label text-label-lg text-text-charcoal hover:text-primary py-1"
              >
                {copy.navBuy}
              </Link>
              <Link
                href="/properties?purpose=Rent"
                onClick={() => setMobileOpen(false)}
                className="font-label text-label-lg text-text-charcoal hover:text-primary py-1"
              >
                {copy.navRent}
              </Link>
              {/* <Link
                href="/#off-plan"
                onClick={() => setMobileOpen(false)}
                className="font-label text-label-lg text-text-charcoal hover:text-primary py-1"
              >
                {copy.navOffPlan}
              </Link> */}
              <Link
                href="/properties?type=Commercial"
                onClick={() => setMobileOpen(false)}
                className="font-label text-label-lg text-text-charcoal hover:text-primary py-1"
              >
                {copy.navCommercial}
              </Link>
              <Link
                href="/#popular-locations"
                onClick={() => setMobileOpen(false)}
                className="font-label text-label-lg text-text-charcoal hover:text-primary py-1"
              >
                {copy.navExplore}
              </Link>
              <Link
                href="/#popular-locations"
                onClick={() => setMobileOpen(false)}
                className="font-label text-label-lg flex items-center gap-1 text-text-charcoal hover:text-primary py-1"
              >
                Ask AI <Sparkles className="w-3.5 h-3.5 text-accent" />
              </Link>
            </nav>

            <div className="flex items-center gap-2 pt-2 border-t border-border-soft">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`flex-1 py-2 rounded text-center font-label text-label-sm ${language === lang.code
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-ivory text-text-charcoal border border-border-soft'
                    }`}
                >
                  {lang.code}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-border-soft flex flex-col gap-3 mt-auto">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setListPropertyOpen(true);
                }}
                className="w-full px-5 py-3 rounded border border-primary text-primary font-label text-label-lg hover:bg-surface-ivory"
              >
                {copy.listProperty}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSignInOpen(true);
                }}
                className="w-full px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover"
              >
                {isAuthenticated ? user?.name : 'Sign In'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
