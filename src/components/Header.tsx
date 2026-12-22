'use client'

import { useState, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDownIcon, MagnifyingGlassIcon, ShoppingCartIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { useCart } from '@/contexts/CartContext'

// Lazy load SearchModal (only needed when user clicks search)
const SearchModal = dynamic(() => import('./SearchModal'), {
  ssr: false,
});

interface DropdownItem {
  name: string
  href: string
  description?: string
}

interface NavigationItem {
  name: string
  href?: string
  dropdown?: DropdownItem[]
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showHeader, setShowHeader] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null)
  const [mobileOpenSections, setMobileOpenSections] = useState<string[]>([])
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)
  const searchButtonRef = useRef<HTMLButtonElement>(null)
  const { itemCount, openCart } = useCart()

  // Use refs for scroll tracking to avoid re-renders
  const lastScrollY = useRef(0)
  const ticking = useRef(false)
  const dropdownCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isScrolledRef = useRef(false)
  const showHeaderRef = useRef(true)
  const isMobileMenuOpenRef = useRef(false)

  // Keyboard nav refs
  const triggerRefs = useRef<Map<string, HTMLElement>>(new Map())
  const dropdownRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  // Whether the pointer can hover. On a tablet wide enough to show this nav
  // it cannot, and the hover handlers below were still wired: a tap fired
  // the emulated mouseenter and opened the menu, and the tap that should
  // have closed it navigated instead, because the trigger is a link. Nothing
  // closed on a tap elsewhere either. Jade, 25 Sep 2026: pressing Shop
  // again does not close it. Without hover the trigger toggles and a tap
  // outside closes, the same as the phone menu.
  const [hoverCapable, setHoverCapable] = useState(true)
  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setHoverCapable(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // A tap or click outside an open menu closes it.
  useEffect(() => {
    if (!activeDropdown) return
    const close = (e: PointerEvent) => {
      const target = e.target as Node
      const trigger = triggerRefs.current.get(activeDropdown)
      const menu = dropdownRefs.current.get(activeDropdown)
      if (trigger?.contains(target) || menu?.contains(target)) return
      setActiveDropdown(null)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [activeDropdown])

  // Steering Law: delayed close prevents accidental dismissal during diagonal movement
  const handleNavEnter = (name: string) => {
    if (dropdownCloseTimer.current) {
      clearTimeout(dropdownCloseTimer.current)
      dropdownCloseTimer.current = null
    }
    setActiveDropdown(name)
  }

  const handleNavLeave = () => {
    dropdownCloseTimer.current = setTimeout(() => {
      setActiveDropdown(null)
      dropdownCloseTimer.current = null
    }, 150)
  }

  // Navigation structure. All hrefs use trailing slashes to match
  // next.config.ts trailingSlash:true — without them every click
  // triggers a 308 redirect that adds the slash.
  //
  // Five items, selling first, Field Manual and Trade last (the restructure
  // order in docs/plans/2026-08-28-proposition-and-site-restructure.md,
  // revised 24 Sep 2026). Shop and Gifts are the two reasons people arrive,
  // for themselves or for someone else, so gifting gets its own item with
  // the budget pages under it instead of three lines inside Shop. Our Rum
  // carries the bottle and the story behind it: those pages exist to sell
  // the bottle, so they sit under it rather than as an item of their own.
  // Reviews, Stockists, Contact and the About long tail live in the footer.
  // Apparel earned its slot on 26 Oct 2026 with the first T-shirt; before
  // that it was a coming-soon page. No page was deleted.
  const navigation: NavigationItem[] = [
    {
      name: 'Shop',
      href: '/shop/',
      dropdown: [
        { name: 'Expedition Spiced Rum', href: '/shop/spiced-rum/', description: 'Small-batch British rum, real spices' },
        { name: 'Cocktail Making Kits', href: '/shop/cocktail-making-kits/', description: 'Bar tools & spiced rum' },
        { name: 'Bar Accessories', href: '/shop/bar-accessories/', description: 'Shakers, jiggers, glassware' },
        { name: 'Rum Glasses', href: '/shop/rum-glasses/', description: 'The right glass makes a difference' },
        { name: 'Expedition Gear & Apparel', href: '/shop/clothing/', description: 'T-shirts, printed to order' },
        { name: 'New Releases', href: '/shop/new-releases/', description: 'The latest from the range' },
        { name: 'Browse All', href: '/shop/', description: 'All collections' },
        { name: 'Stockists', href: '/stockists/', description: 'Find us near you' },
        { name: 'Reviews', href: '/reviews/', description: 'What customers say' },
      ]
    },
    {
      name: 'Gifts',
      href: '/shop/rum-gifts/',
      dropdown: [
        { name: 'Rum Gifts', href: '/shop/rum-gifts/', description: 'Gifts for people who drink properly' },
        { name: 'Christmas Rum Gifts', href: '/shop/christmas-gifts/', description: 'The boxed bottle or the gift pack' },
        { name: 'Under £20', href: '/shop/gifts-under-20/', description: 'Barware and glassware' },
        { name: 'Under £50', href: '/shop/gifts-under-50/', description: 'The bottle, or the glasses' },
        { name: 'Under £100', href: '/shop/gifts-under-100/', description: 'The gift pack' },
        { name: 'Gift Sets', href: '/shop/gift-sets/', description: 'Boxed and ready to give' },
        { name: 'Rum Gifts for Him', href: '/shop/gifts-for-him/', description: 'Gift ideas for men' },
        { name: 'Rum Gifts for Her', href: '/shop/gifts-for-her/', description: 'Gift ideas for women' },
        { name: 'Corporate and Regimental Gifts', href: '/corporate-gifts/', description: 'Twelve bottles or more, one invoice' },
        { name: 'How to Choose a Rum Gift', href: '/guides/how-to-choose-a-rum-gift/', description: 'A short guide' },
      ]
    },
    // The bottle first, one click from anywhere, with the story behind it
    // underneath.
    {
      name: 'Our Rum',
      href: '/shop/product/jerry-can-spirits-expedition-spiced-rum/',
      dropdown: [
        { name: 'Expedition Spiced Rum', href: '/shop/product/jerry-can-spirits-expedition-spiced-rum/', description: 'The bottle' },
        { name: 'What’s In It', href: '/ingredients/', description: 'Every ingredient, named' },
        { name: 'Check Your Bottle', href: '/batch/', description: 'Look up your batch' },
        { name: 'Our Story', href: '/about/story/', description: 'Brand heritage & mission' },
        { name: 'Meet the Team', href: '/about/team/', description: 'The veterans behind the brand' },
        { name: 'Where the 5% Goes', href: '/giving/', description: 'Combat Stress contributions' },
        { name: 'The Expedition Log', href: '/expedition-log/', description: 'Where the bottles end up' },
        { name: 'FAQ', href: '/faq/', description: 'Common questions answered' },
      ]
    },
    {
      name: 'Field Manual',
      href: '/field-manual/',
      dropdown: [
        { name: 'Cocktails', href: '/field-manual/cocktails/', description: 'Classic & signature recipes' },
        { name: "What's in my bar", href: '/field-manual/whats-in-my-bar/', description: 'What you can pour tonight' },
        { name: 'Equipment', href: '/field-manual/equipment/', description: 'Bar tools & glassware' },
        { name: 'Ingredients', href: '/field-manual/ingredients/', description: 'Quality spirits guide' },
        { name: 'Guides', href: '/guides/', description: 'Long-form articles & techniques' },
        { name: 'Dispatches', href: '/field-manual/dispatches/', description: 'Notes from the founders' },
      ]
    },
    { name: 'Trade', href: '/trade/' },
  ]

  // Scroll behavior with improved smoothness - optimised to reduce re-renders
  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return

      ticking.current = true
      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY
        const prevScrollY = lastScrollY.current

        const shouldBeScrolled = currentScrollY > 20
        const scrollDifference = Math.abs(currentScrollY - prevScrollY)

        let newShowHeader = showHeaderRef.current
        if (!isMobileMenuOpenRef.current && scrollDifference > 5) {
          if (currentScrollY > prevScrollY && currentScrollY > 150) {
            newShowHeader = false
          } else if (currentScrollY < prevScrollY) {
            newShowHeader = true
          }
          lastScrollY.current = currentScrollY
        }

        if (shouldBeScrolled !== isScrolledRef.current) {
          isScrolledRef.current = shouldBeScrolled
          setIsScrolled(shouldBeScrolled)
        }
        if (newShowHeader !== showHeaderRef.current) {
          showHeaderRef.current = newShowHeader
          setShowHeader(newShowHeader)
        }

        ticking.current = false
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // SectionNav pins itself under the header, so it needs to know when the
  // header slides away on scroll and when it comes back.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('jcs:header-visibility', { detail: showHeader }))
  }, [showHeader])

  // Keep ref in sync with state so scroll handler doesn't need isMobileMenuOpen in its dep array
  useEffect(() => {
    isMobileMenuOpenRef.current = isMobileMenuOpen
  }, [isMobileMenuOpen])

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false)
        setMobileOpenSections([])
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // GA4 navigation tracking — consent-gated to match the rest of the site.
  // Consent Mode v2 redacts these server-side, but pre-config events still
  // hit dataLayer and may leak through any GTM custom triggers added later.
  const trackMenuClick = (itemName: string) => {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function' && window.Cookiebot?.consent?.statistics) {
      window.gtag('event', 'navigation_click', {
        menu_item: itemName,
        navigation_type: 'header',
      })
    }
  }

  const trackCTAClick = (action: string) => {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function' && window.Cookiebot?.consent?.statistics) {
      window.gtag('event', 'cta_click', {
        cta_action: action,
        cta_location: 'header',
      })
    }
  }

  const openDropdownAndFocusFirst = (name: string) => {
    setActiveDropdown(name)
    setTimeout(() => {
      const menu = dropdownRefs.current.get(name)
      menu?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()
    }, 0)
  }

  const handleTriggerKeyDown = (e: React.KeyboardEvent, item: NavigationItem) => {
    if (e.key === 'Escape') {
      setActiveDropdown(null)
      return
    }
    if (!item.dropdown) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      openDropdownAndFocusFirst(item.name)
    } else if (!item.href && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      if (activeDropdown === item.name) setActiveDropdown(null)
      else openDropdownAndFocusFirst(item.name)
    }
  }

  const handleDropdownKeyDown = (e: React.KeyboardEvent, itemName: string) => {
    const menu = dropdownRefs.current.get(itemName)
    if (!menu) return
    const items = Array.from(menu.querySelectorAll<HTMLElement>('[role="menuitem"]'))
    if (items.length === 0) return
    const currentIndex = items.indexOf(document.activeElement as HTMLElement)

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      items[(currentIndex + 1) % items.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      items[(currentIndex - 1 + items.length) % items.length]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      items[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      items[items.length - 1]?.focus()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setActiveDropdown(null)
      triggerRefs.current.get(itemName)?.focus()
    } else if (e.key === 'Tab') {
      setActiveDropdown(null)
    }
  }

  return (
    <>
      {/* Subtle Map Texture Background */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-5">
        <div
          className="absolute inset-0 bg-repeat opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23384724' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <header
        onFocus={() => setShowHeader(true)}
        style={{ top: 'var(--announcement-height, 0px)' }}
        className={`fixed w-full z-50 transition-all duration-300 ease-out ${
          showHeader ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {/* Glass Effect Background */}
        <div 
          className={`absolute inset-0 transition-all duration-300 ${
            isScrolled 
              ? 'bg-jerry-green-900/80 backdrop-blur-lg shadow-lg' 
              : 'bg-jerry-green-900/60 backdrop-blur-sm'
          }`}
        />
        
        <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20">
          <div className="flex items-center justify-between h-full">
            
            {/* Logo */}
            <div className="shrink-0 z-10">
              <Link 
                href="/" 
                className="flex items-center group"
                onClick={() => trackMenuClick('Logo')}
              >
                <div className="relative">
                  <Image
                    src="https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/images-logo-webp/public"
                    alt="Jerry Can Spirits®"
                    width={160}
                    height={60}
                    className="h-12 w-auto transition-transform duration-200 group-hover:scale-105"
                    sizes="160px"
                    priority
                  />
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              {navigation.map((item) => (
                <div 
                  key={item.name} 
                  className="relative group"
                  onMouseEnter={() => hoverCapable && item.dropdown && handleNavEnter(item.name)}
                  onMouseLeave={() => hoverCapable && item.dropdown && handleNavLeave()}
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      ref={(el) => {
                        if (el) triggerRefs.current.set(item.name, el)
                        else triggerRefs.current.delete(item.name)
                      }}
                      className={`flex items-center space-x-1 whitespace-nowrap text-parchment-100 hover:text-parchment-50 px-3 py-2 text-sm font-semibold uppercase tracking-wide transition-all duration-200 hover:scale-105 relative focus:outline-hidden focus:ring-2 focus:ring-gold-400 rounded ${
                        activeDropdown === item.name ? 'text-parchment-50' : ''
                      }`}
                      onClick={(e) => {
                        // No hover: the first tap opens, the next closes. The
                        // hub itself is reachable from inside the menu.
                        if (!hoverCapable && item.dropdown) {
                          e.preventDefault()
                          setActiveDropdown(activeDropdown === item.name ? null : item.name)
                          return
                        }
                        trackMenuClick(item.name)
                      }}
                      onKeyDown={(e) => handleTriggerKeyDown(e, item)}
                      aria-expanded={item.dropdown ? activeDropdown === item.name : undefined}
                      aria-haspopup={item.dropdown ? 'menu' : undefined}
                    >
                      <span className="relative">
                        {item.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-jerry-green-400 transition-all duration-200 group-hover:w-full"></span>
                      </span>
                      {item.dropdown && (
                        <ChevronDownIcon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:rotate-180" />
                      )}
                    </Link>
                  ) : (
                    <button
                      ref={(el) => {
                        if (el) triggerRefs.current.set(item.name, el)
                        else triggerRefs.current.delete(item.name)
                      }}
                      className={`flex items-center space-x-1 whitespace-nowrap text-parchment-100 hover:text-parchment-50 px-3 py-2 text-sm font-semibold uppercase tracking-wide transition-all duration-200 cursor-pointer relative focus:outline-hidden focus:ring-2 focus:ring-gold-400 rounded ${
                        activeDropdown === item.name ? 'text-parchment-50' : ''
                      }`}
                      onClick={() => {
                        if (activeDropdown === item.name) setActiveDropdown(null)
                        else openDropdownAndFocusFirst(item.name)
                      }}
                      onKeyDown={(e) => handleTriggerKeyDown(e, item)}
                      aria-expanded={activeDropdown === item.name}
                      aria-haspopup="menu"
                    >
                      <span className="relative">
                        {item.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-jerry-green-400 transition-all duration-200 group-hover:w-full"></span>
                      </span>
                      {item.dropdown && (
                        <ChevronDownIcon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:rotate-180" />
                      )}
                    </button>
                  )}

                  {/* Dropdown Menu */}
                  {item.dropdown && (
                    <div
                      className={`absolute top-full left-0 pt-2 w-64 transition-all duration-200 ${
                        activeDropdown === item.name
                          ? 'opacity-100 visible translate-y-0'
                          : 'opacity-0 invisible -translate-y-2'
                      }`}
                      onMouseEnter={() => hoverCapable && handleNavEnter(item.name)}
                      onMouseLeave={() => hoverCapable && handleNavLeave()}
                    >
                      <div
                        role="menu"
                        aria-label={`${item.name} submenu`}
                        ref={(el) => {
                          if (el) dropdownRefs.current.set(item.name, el)
                          else dropdownRefs.current.delete(item.name)
                        }}
                        onKeyDown={(e) => handleDropdownKeyDown(e, item.name)}
                        className="bg-jerry-green-800/95 backdrop-blur-lg rounded-lg shadow-2xl border border-jerry-green-600/20 p-2"
                      >
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            role="menuitem"
                            tabIndex={-1}
                            className="block px-4 py-3 text-parchment-100 hover:text-parchment-50 hover:bg-jerry-green-700/50 rounded-md transition-all duration-200 hover:scale-105 focus:outline-hidden focus:bg-jerry-green-700/50"
                            onClick={() => {
                              setActiveDropdown(null)
                              trackMenuClick(`${item.name} > ${subItem.name}`)
                            }}
                          >
                            <div className="font-medium">{subItem.name}</div>
                            {subItem.description && (
                              <div className="text-xs text-parchment-300 mt-1">{subItem.description}</div>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">

              {/* Contact: a utility destination, not a brand pillar, so it
                  lives with the actions rather than as a sixth primary. */}
              <Link
                href="/contact/"
                className="hidden md:block text-parchment-100 hover:text-parchment-50 text-sm font-medium transition-colors duration-200"
              >
                Contact
              </Link>

              {/* Search */}
              <button
                ref={searchButtonRef}
                onClick={() => setIsSearchModalOpen(true)}
                className="text-parchment-100 hover:text-parchment-50 p-3 transition-all duration-200 hover:scale-110"
                aria-label="Search"
                title="Search (⌘K)"
              >
                <MagnifyingGlassIcon className="w-5 h-5" />
              </button>

              {/* Cart */}
              <button
                onClick={() => {
                  trackCTAClick('Cart')
                  openCart()
                }}
                className="relative text-parchment-100 hover:text-parchment-50 p-3 transition-all duration-200 hover:scale-110"
                aria-label={itemCount > 0 ? `Open basket, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}` : 'Open basket'}
              >
                <ShoppingCartIcon className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold-500 text-jerry-green-900 text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {itemCount}
                  </span>
                )}
              </button>

              {/* Social Links */}
              <div className="hidden lg:flex items-center space-x-3">
                <a
                  href="https://www.facebook.com/jerrycanspirits"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="text-parchment-100 hover:text-parchment-50 transition-all duration-200 hover:scale-110"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/jerrycanspirits"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="text-parchment-100 hover:text-parchment-50 transition-all duration-200 hover:scale-110"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>

              {/* Primary CTA */}
              <Link
                href="/first-pour/"
                className="hidden sm:block bg-jerry-green-700 hover:bg-jerry-green-600 text-parchment-50 px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wide transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
                onClick={() => trackCTAClick('Join the Expedition')}
              >
                Join the Expedition
              </Link>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button
                  ref={mobileMenuButtonRef}
                  onClick={() => {
                    const opening = !isMobileMenuOpen
                    setIsMobileMenuOpen(opening)
                    if (!opening) setMobileOpenSections([])
                  }}
                  className="text-parchment-100 hover:text-parchment-50 p-3 transition-all duration-200"
                  aria-label="Toggle menu"
                  aria-expanded={isMobileMenuOpen}
                  aria-controls="mobile-menu"
                >
                  {isMobileMenuOpen ? (
                    <XMarkIcon className="w-6 h-6" />
                  ) : (
                    <Bars3Icon className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          inert={!isMobileMenuOpen || undefined}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setIsMobileMenuOpen(false)
              setMobileOpenSections([])
              mobileMenuButtonRef.current?.focus()
            }
          }}
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ maxHeight: isMobileMenuOpen ? 'calc(100vh - 5rem - var(--announcement-height, 0px))' : '0' }}
        >
          <div
            className="overflow-y-auto overscroll-y-contain"
            style={{ maxHeight: 'calc(100vh - 5rem - var(--announcement-height, 0px))' }}
          >
          <div className="bg-jerry-green-800/95 backdrop-blur-lg border-t border-jerry-green-600/20 px-4 py-6 space-y-4">
            {navigation.map((item) => (
              <div key={item.name}>
                {/* A heading with a page works as on desktop: the name goes to
                    the page (the Field Manual hub was unreachable on mobile),
                    and the arrow beside it opens the dropdown (Dan, 8 Oct 2026). */}
                {item.dropdown && item.href ? (
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className="flex-1 text-parchment-100 hover:text-parchment-50 py-3 text-lg font-medium transition-colors duration-200"
                      onClick={() => {
                        setIsMobileMenuOpen(false)
                        setMobileOpenSections([])
                        trackMenuClick(`Mobile > ${item.name}`)
                      }}
                    >
                      {item.name}
                    </Link>
                    <button
                      className="flex items-center justify-center w-11 h-11 -mr-2 text-parchment-100 hover:text-parchment-50 transition-colors duration-200"
                      onClick={() => setMobileOpenSections(prev =>
                        prev.includes(item.name) ? prev.filter(n => n !== item.name) : [...prev, item.name]
                      )}
                      aria-expanded={mobileOpenSections.includes(item.name)}
                      aria-controls={`mobile-menu-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                      aria-label={`${item.name} links`}
                    >
                      <ChevronDownIcon className={`w-5 h-5 transition-transform duration-200 ${mobileOpenSections.includes(item.name) ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                ) : item.dropdown ? (
                  <button
                    className="flex items-center justify-between w-full text-parchment-100 hover:text-parchment-50 py-3 text-lg font-medium transition-colors duration-200"
                    onClick={() => setMobileOpenSections(prev =>
                      prev.includes(item.name) ? prev.filter(n => n !== item.name) : [...prev, item.name]
                    )}
                    aria-expanded={mobileOpenSections.includes(item.name)}
                  >
                    <span>{item.name}</span>
                    <ChevronDownIcon className={`w-5 h-5 transition-transform duration-200 ${mobileOpenSections.includes(item.name) ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    href={item.href!}
                    className="block text-parchment-100 hover:text-parchment-50 py-3 text-lg font-medium transition-colors duration-200"
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                      setMobileOpenSections([])
                      trackMenuClick(`Mobile > ${item.name}`)
                    }}
                  >
                    {item.name}
                  </Link>
                )}
                {item.dropdown && mobileOpenSections.includes(item.name) && (
                  <div
                    id={`mobile-menu-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="ml-2 border-l border-jerry-green-700/50 pl-4 pb-2"
                  >
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className="block text-parchment-200 hover:text-parchment-50 py-2 text-sm transition-colors duration-200"
                        onClick={() => {
                          setIsMobileMenuOpen(false)
                          setMobileOpenSections([])
                          trackMenuClick(`Mobile > ${item.name} > ${subItem.name}`)
                        }}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {/* Contact: mirrors the desktop utility link, which is hidden on
                mobile, so the destination stays one tap away everywhere. */}
            <Link
              href="/contact/"
              className="block text-parchment-100 hover:text-parchment-50 py-3 font-medium transition-colors duration-200"
              onClick={() => {
                setIsMobileMenuOpen(false)
                trackMenuClick('Mobile > Contact')
              }}
            >
              Contact
            </Link>

            {/* Mobile CTA */}
            <div className="pt-4 border-t border-jerry-green-600/20">
              <Link
                href="/first-pour/"
                className="block w-full bg-jerry-green-700 hover:bg-jerry-green-600 text-parchment-50 text-center px-6 py-3 rounded-full font-semibold uppercase tracking-wide transition-all duration-200"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  trackCTAClick('Mobile Join the Expedition')
                }}
              >
                Join the Expedition
              </Link>
            </div>
          </div>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => {
          setIsSearchModalOpen(false)
          setTimeout(() => searchButtonRef.current?.focus(), 0)
        }}
      />
    </>
  )
}