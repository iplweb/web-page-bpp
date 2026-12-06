"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"

type NavItem = {
  name: string
  href: string
  description: string
  badge?: string
}

type NavEntry = { name: string; href: string } | { name: string; items: NavItem[] }

const navigation: NavEntry[] = [
  {
    name: "O systemie",
    items: [
      { name: "Strona główna", href: "/", description: "BPP w skrócie i najnowsze zmiany" },
      { name: "Opis systemu", href: "/o-systemie", description: "Czym jest BPP i dla kogo powstał" },
      {
        name: "Przykłady wdrożeń",
        href: "/wdrozenia",
        description: "Kto korzysta: uczelnie i instytuty korzystające z systemu",
      },
      { name: "Wymagania systemowe", href: "/wymagania", description: "Serwer, system operacyjny, przeglądarka" },
    ],
  },
  {
    name: "Możliwości",
    items: [
      {
        name: "Przegląd możliwości",
        href: "/mozliwosci",
        description: "Wszystkie funkcje systemu w jednym miejscu",
      },
      {
        name: "Odczyt danych z PDF",
        href: "/odczyt-pdf",
        description: "Tytuł, autorzy i DOI prosto z pliku pracy",
        badge: "nowość",
      },
      {
        name: "Metryki ewaluacyjne",
        href: "/metryki-ewaluacyjne",
        description: "Punkty, sloty i optymalizacja ewaluacji",
        badge: "nowość",
      },
      {
        name: "Kreator wyglądu",
        href: "/kreator-wygladu",
        description: "Kolory, czcionki i logo Twojej uczelni",
        badge: "nowość",
      },
      { name: "BPP-CRIS", href: "/bpp-cris", description: "Ewolucja w system informacji o nauce", badge: "nowość" },
      { name: "AI w BPP", href: "/bpp-ai", description: "Serwer MCP i asystent sztucznej inteligencji", badge: "nowość" },
    ],
  },
  {
    name: "Wsparcie",
    items: [
      { name: "Kontakt", href: "/kontakt", description: "Napisz do nas w sprawie wdrożenia" },
      { name: "Wsparcie techniczne", href: "/wsparcie", description: "Pomoc, utrzymanie i rozwój instalacji" },
      {
        name: "Wsparcie społeczności",
        href: "https://github.com/iplweb/bpp/discussions",
        description: "Pytania i pomysły na GitHub Discussions",
      },
    ],
  },
  {
    name: "Pobierz",
    items: [
      { name: "Pobierz BPP", href: "/zrodla", description: "Instalacja: Windows, Linux, macOS, VirtualBox" },
      { name: "Pobierz dane z PBN", href: "/dane-z-pbn", description: "Publikacje, autorzy i źródła z PBN w Twoim BPP" },
      { name: "Zasoby dla deweloperów", href: "/deweloperzy", description: "Kod źródłowy, biblioteki i dokumentacja" },
    ],
  },
  {
    name: "Wdrożenie",
    items: [
      { name: "Demo", href: "/demo", description: "Wypróbuj system lub zamów serwis demo" },
      { name: "Cennik", href: "/cennik", description: "Jaki masz budżet na BPP?" },
      { name: "Przetargi i wnioski", href: "/przetargi", description: "Wzór opisu zamówienia, kryteria, fragmenty do wniosków" },
      { name: "Bezpieczeństwo i RODO", href: "/bezpieczenstwo", description: "Gdzie są dane, kopie, logowanie, dane osobowe" },
      { name: "Harmonogram wdrożenia", href: "/harmonogram", description: "Jak przebiega wdrożenie krok po kroku" },
      { name: "Migracja z innego systemu", href: "/migracja", description: "Expertus, PBN i inne systemy" },
      { name: "Kwestionariusz", href: "/kwestionariusz", description: "Kilka pytań przed wyceną wdrożenia" },
      { name: "Pierwszy miesiąc z BPP", href: "/pierwszy-miesiac", description: "Kolejne kroki dla biblioteki po wdrożeniu" },
      { name: "Często zadawane pytania", href: "/pytania", description: "Koszty, wdrożenie, dane, utrzymanie" },
    ],
  },
]

const isGroup = (entry: NavEntry): entry is { name: string; items: NavItem[] } => "items" in entry
// Links to other sites open in a new tab.
const externalProps = (href: string) =>
  href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {}
const lastGroup = navigation.filter(isGroup).at(-1)

export function Navigation() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-[100px] backdrop-saturate-200">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 no-animation">
            <Image
              src="/images/logo-bpp.webp"
              alt="Bibliografia Publikacji Pracowników"
              width={200}
              height={40}
              className="h-10 w-auto"
            />
          </Link>

          <div className="hidden md:flex items-center">
            <NavigationMenu>
              <NavigationMenuList>
                {navigation.map((entry) => {
                  if (!isGroup(entry)) {
                    return (
                      <NavigationMenuItem key={entry.href}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={entry.href}
                            className={cn(
                              navigationMenuTriggerStyle,
                              pathname === entry.href && "bg-primary text-primary-foreground hover:bg-primary/90",
                            )}
                          >
                            {entry.name}
                          </Link>
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    )
                  }

                  const isActiveGroup = entry.items.some((item) => item.href === pathname)

                  return (
                    <NavigationMenuItem key={entry.name}>
                      <NavigationMenuTrigger
                        className={cn(isActiveGroup && "bg-primary text-primary-foreground hover:bg-primary/90")}
                      >
                        {entry.name}
                      </NavigationMenuTrigger>
                      {/* the last group sits near the right edge: a centred panel would leave the screen */}
                      <NavigationMenuContent
                        className={cn(entry === lastGroup && "left-auto right-0 translate-x-0")}
                      >
                        <ul className="w-[320px] p-2">
                          {entry.items.map((item) => (
                            <li key={item.href}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={item.href}
                                  {...externalProps(item.href)}
                                  className={cn(
                                    "group/item block rounded-md p-3 transition-colors focus:outline-none",
                                    "hover:bg-accent hover:text-accent-foreground",
                                    "focus-visible:bg-accent focus-visible:text-accent-foreground",
                                    pathname === item.href && "bg-accent/10",
                                  )}
                                >
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium leading-none">{item.name}</span>
                                    {item.badge && (
                                      <Badge
                                        variant="secondary"
                                        className={cn(
                                          "px-1.5 py-0 text-[10px] font-medium uppercase tracking-wide transition-colors",
                                          "group-hover/item:bg-accent-foreground/20 group-hover/item:text-accent-foreground",
                                          "group-focus-visible/item:bg-accent-foreground/20 group-focus-visible/item:text-accent-foreground",
                                        )}
                                      >
                                        {item.badge}
                                      </Badge>
                                    )}
                                  </div>
                                  <p
                                    className={cn(
                                      "mt-1.5 text-xs leading-snug text-muted-foreground transition-colors",
                                      "group-hover/item:text-accent-foreground/85",
                                      "group-focus-visible/item:text-accent-foreground/85",
                                    )}
                                  >
                                    {item.description}
                                  </p>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  )
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2"
              aria-label={isMobileMenuOpen ? "Zamknij menu" : "Otwórz menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-background/90 backdrop-blur-[100px] backdrop-saturate-200">
            <nav className="flex flex-col gap-1 p-4">
              {navigation.map((entry) => {
                if (!isGroup(entry)) {
                  return (
                    <Link key={entry.href} href={entry.href} onClick={() => setIsMobileMenuOpen(false)}>
                      <Button
                        variant={pathname === entry.href ? "default" : "ghost"}
                        size="sm"
                        className="w-full justify-start text-sm font-medium"
                      >
                        {entry.name}
                      </Button>
                    </Link>
                  )
                }

                return (
                  <div key={entry.name} className="mt-2 first:mt-0">
                    <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {entry.name}
                    </p>
                    {entry.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        {...externalProps(item.href)}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Button
                          variant={pathname === item.href ? "default" : "ghost"}
                          size="sm"
                          className="w-full justify-start text-sm font-medium"
                        >
                          {item.name}
                          {item.badge && (
                            <Badge variant="secondary" className="ml-2 px-1.5 py-0 text-[10px] uppercase">
                              {item.badge}
                            </Badge>
                          )}
                        </Button>
                      </Link>
                    ))}
                  </div>
                )
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
