'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Linkedin, Youtube } from 'lucide-react';
import { useAppState } from '@/components/AppStateProvider';

export function Footer() {
  const { setListPropertyOpen, setContactOpen } = useAppState();

  return (
    <footer className="bg-primary text-on-primary pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand & Social */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <span className="w-9 h-9 rounded bg-on-primary/10 border border-accent/40 flex items-center justify-center font-headline text-lg font-semibold text-accent">
                A
              </span>
              <span className="font-headline text-title-md text-on-primary tracking-wide">
                AURELIA ESTATES
              </span>
            </Link>
            <p className="font-body text-body-md text-on-primary/90 max-w-sm text-pretty">
              A curated luxury real estate marketplace connecting discerning buyers, residents, and global investors with Dubai&apos;s finest homes.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#top"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-on-primary/30 flex items-center justify-center text-on-primary hover:border-accent hover:text-accent transition-colors duration-150"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#top"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-on-primary/30 flex items-center justify-center text-on-primary hover:border-accent hover:text-accent transition-colors duration-150"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#top"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-on-primary/30 flex items-center justify-center text-on-primary hover:border-accent hover:text-accent transition-colors duration-150"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-accent-tint">Explore</h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="/properties?purpose=Buy"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  Buy Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?purpose=Rent"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  Rent Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/#off-plan"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  Off-Plan Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?type=Commercial"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  Commercial Properties
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Popular Areas */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-accent-tint">Popular Areas</h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="/properties?location=Downtown+Dubai"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  Downtown Dubai
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?location=Dubai+Marina"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  Dubai Marina
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?location=Palm+Jumeirah"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  Palm Jumeirah
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?location=Business+Bay"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  Business Bay
                </Link>
              </li>
              <li>
                <Link
                  href="/properties?location=Dubai+Hills+Estate"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  Dubai Hills Estate
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-accent-tint">Company</h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="/#why-aurelia"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  About Us
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150 text-left"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setListPropertyOpen(true)}
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150 text-left"
                >
                  List Your Property
                </button>
              </li>
              <li>
                <Link
                  href="/#market-insights"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  Market Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/properties"
                  className="font-body text-body-md text-on-primary/90 hover:text-on-primary transition-colors duration-150"
                >
                  All Dubai Listings
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-on-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-md text-on-primary/90">
            © 2026 Aurelia Estates Dubai. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-body text-body-md text-on-primary/90">
              DIFC Gate Village · RERA ORN 29481
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
