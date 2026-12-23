'use client';

import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import CartographicBackground from './CartographicBackground';
import { detectCountry } from '@/lib/geo';
import { AGE_VERIFIED_ATTR, AGE_VERIFIED_GLOBAL } from '@/lib/age-gate';

// Before paint, not after. The gate has to go while React is still committing,
// or a verified visitor watches it appear and disappear on every navigation.
// useEffect on the server is a no-op and warns, so fall back there.
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const regions = [
  { code: 'GB', name: 'United Kingdom', minAge: 18 },
  { code: 'US', name: 'United States', minAge: 21 },
  { code: 'CA', name: 'Canada', minAge: 19 },
  { code: 'AU', name: 'Australia', minAge: 18 },
  { code: 'DE', name: 'Germany', minAge: 18 },
  { code: 'FR', name: 'France', minAge: 18 },
  { code: 'NL', name: 'Netherlands', minAge: 18 },
  { code: 'BE', name: 'Belgium', minAge: 18 },
  { code: 'ES', name: 'Spain', minAge: 18 },
  { code: 'IT', name: 'Italy', minAge: 18 },
];

interface AgeGateProps {
  onVerified?: () => void;
}

// Rendered into every gated page's HTML, so an unverified visitor sees the
// gate in the first paint with no JavaScript needed. The inline script in
// app/layout.tsx has already decided for anyone who need not see it, and
// globals.css hides the gate for the first paint; the layout effect below
// unmounts it before the next one. The region starts at the first entry on
// both server and client (a cached country would differ between the two and
// break hydration); detectCountry() corrects it once mounted.
export default function AgeGate({ onVerified }: AgeGateProps) {
  const [selectedRegion, setSelectedRegion] = useState(regions[0]);
  const [isVisible, setIsVisible] = useState(true);
  const [showRejectionMessage, setShowRejectionMessage] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null)
  const enterButtonRef = useRef<HTMLButtonElement>(null)
  const rejectionButtonRef = useRef<HTMLButtonElement>(null)
  const noButtonRef = useRef<HTMLButtonElement>(null)

  // Already decided before paint: verified visitor or listed crawler. Read the
  // window flag, not the <html> attribute — React has just stripped that while
  // hydrating. Put it back first, so the CSS keeps the gate hidden through the
  // render this schedules and there is nothing to see either way.
  useBeforePaint(() => {
    if ((window as unknown as Record<string, unknown>)[AGE_VERIFIED_GLOBAL]) {
      document.documentElement.setAttribute(AGE_VERIFIED_ATTR, '');
      setIsVisible(false);
    }
  }, []);

  useEffect(() => {
    if ((window as unknown as Record<string, unknown>)[AGE_VERIFIED_GLOBAL]) return;

    // Prevent body scrolling when age gate is visible
    document.body.style.overflow = 'hidden';

    // Auto-detect region via the geo API (stores nothing)
    detectCountry().then((country) => {
      if (country) {
        const detected = regions.find((r) => r.code === country);
        if (detected) setSelectedRegion(detected);
      }
    });

    return () => {
      // Clean up: restore body scrolling
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    // Also handle scroll prevention when visibility changes
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isVisible]);

  const handleAgeVerification = (isOfAge: boolean) => {
    if (isOfAge) {
      try {
        localStorage.setItem('ageVerified', 'true');
        localStorage.setItem('selectedRegion', JSON.stringify(selectedRegion));
        // SameSite=Lax, not Strict: the cookie must be sent on cross-site
        // top-level navigations (a tap from a Facebook/Instagram link) so a
        // returning, already-verified visitor isn't re-gated on entry. Strict
        // only guards CSRF on state-changing cookies; an age flag is neither.
        document.cookie = 'ageVerified=true; path=/; max-age=31536000; SameSite=Lax; Secure';
      } catch {
        // Storage may be blocked by browser tracking prevention — proceed anyway
      }
      document.documentElement.setAttribute(AGE_VERIFIED_ATTR, '');
      (window as unknown as Record<string, unknown>)[AGE_VERIFIED_GLOBAL] = true;
      setIsVisible(false);
      onVerified?.();
    } else {
      // Show branded rejection message
      setShowRejectionMessage(true);
    }
  };

  // Focus the dialog itself on mount, not the "Yes, Enter" button. Auto-
  // focusing the affirmative button caused screen readers to announce it
  // before users had a chance to read the heading and the legal warning.
  useEffect(() => {
    dialogRef.current?.focus()
  }, [])

  // Focus the rejection close button when it appears
  useEffect(() => {
    if (showRejectionMessage) rejectionButtonRef.current?.focus()
  }, [showRejectionMessage])

  // Focus trap — Escape is intentionally suppressed (gate is mandatory)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      if (!focusable || focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  if (!isVisible) return null;

  return (
    <div
      ref={dialogRef}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="agegate-heading"
      aria-describedby="agegate-desc"
      tabIndex={-1}
      className="age-gate fixed inset-0 z-9999 bg-jerry-green-900 overflow-y-auto focus:outline-hidden"
      style={{ height: '100vh', width: '100vw' }}
    >
      {/* Real Cartographic Background */}
      <CartographicBackground
        opacity={0.8}
        showCoordinates={true}
        showCompass={true}
        className="absolute inset-0 z-0"
      />

      {/* Background image - visible on larger screens */}
      <div className="hidden md:block absolute inset-0 z-1">
        <div className="absolute inset-0 bg-linear-to-r from-jerry-green-900 via-jerry-green-900/80 to-transparent z-10"></div>
        <Image
          src="https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/shoot-2026-12/c5-old-standard-tiled-wall-02/public"
          alt="A bottle of Expedition Spiced Rum beside an Old Standard on a bar ledge"
          fill
          className="object-cover object-right"
          quality={65}
          sizes="100vw"
        />
      </div>

      {/* Centered content - full screen */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-6 sm:p-8">
        <div className="max-w-md w-full space-y-6 sm:space-y-8">
          {/* Logo */}
          <div className="text-center">
            <div className="w-28 h-28 sm:w-36 sm:h-36 mx-auto mb-6 sm:mb-8">
              <Image
                src="https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/images-logo-webp/public"
                alt="Jerry Can Spirits®"
                width={150}
                height={150}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Main question */}
          <div className="text-center">
            <p id="agegate-heading" className="text-2xl sm:text-3xl font-serif font-bold text-gold-300 mb-6 sm:mb-8">
              WELCOME, EXPLORER
            </p>
            <p id="agegate-desc" className="text-gold-400 text-base sm:text-lg mb-2">
              Please confirm you are of legal drinking age in your region.
            </p>
          </div>

          {/* Region selector */}
          <div className="space-y-3">
            <label htmlFor="region-selector" className="block text-gold-300 font-medium text-base sm:text-lg">
              Your Region
            </label>
            <select
              id="region-selector"
              value={selectedRegion.code}
              onChange={(e) => {
                const region = regions.find(r => r.code === e.target.value);
                if (region) setSelectedRegion(region);
              }}
              className="w-full p-3 sm:p-4 bg-jerry-green-800 border-2 border-gold-400 rounded-lg text-gold-300 font-medium text-base sm:text-lg focus:outline-hidden focus:border-gold-300 focus:ring-2 focus:ring-gold-300/20"
            >
              {regions.map((region) => (
                <option key={region.code} value={region.code} className="bg-jerry-green-800">
                  {region.name} ({region.minAge}+)
                </option>
              ))}
            </select>
          </div>

          {/* Age verification buttons */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <button
              ref={enterButtonRef}
              onClick={() => handleAgeVerification(true)}
              className="bg-gold-500 hover:bg-gold-400 text-jerry-green-900 font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg text-base sm:text-lg"
            >
              Yes, Enter
            </button>
            <button
              ref={noButtonRef}
              onClick={() => handleAgeVerification(false)}
              className="border-2 border-jerry-green-600 hover:border-jerry-green-500 bg-transparent hover:bg-jerry-green-800/50 text-parchment-300 hover:text-parchment-100 font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg transition-all duration-200 text-base sm:text-lg"
            >
              No, Exit
            </button>
          </div>

          {/* Legal disclaimer */}
          <div className="text-center pt-2">
            <p className="text-gold-400 text-xs sm:text-sm leading-relaxed">
              By entering, you accept our{' '}
              <Link href="/terms-of-service/" className="underline hover:text-gold-300 transition-colors">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy-policy/" className="underline hover:text-gold-300 transition-colors">
                Privacy Policy
              </Link>.
            </p>
          </div>
        </div>
      </div>

      {/* Branded Rejection Message Modal */}
      {showRejectionMessage && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="rejection-heading"
          className="absolute inset-0 bg-jerry-green-900/95 flex items-center justify-center z-20"
        >
          <div className="bg-jerry-green-800 border-2 border-gold-400 rounded-lg p-8 max-w-md mx-4 text-center">
            <h3 id="rejection-heading" className="text-2xl font-serif font-bold text-gold-300 mb-4">
              Every Great Expedition Has Its Time
            </h3>
            <p className="text-gold-400 text-lg mb-6 leading-relaxed">
              We'll be here when you're of age.
            </p>
            <button
              ref={rejectionButtonRef}
              onClick={() => {
                setShowRejectionMessage(false)
                noButtonRef.current?.focus()
              }}
              className="bg-gold-500 hover:bg-gold-400 text-jerry-green-900 font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              Understood, Explorer
            </button>
          </div>
        </div>
      )}

    </div>
  );
}