"use client"

import { Button } from "@/components/ui/button"
import { Mail } from 'lucide-react'
import { LoginLink } from "@kinde-oss/kinde-auth-nextjs"

interface KenyanLandingProps {
  language: 'en' | 'sw'
}

export function KenyanLanding({ language }: KenyanLandingProps) {
  const currentYear = new Date().getFullYear()

  const content = {
    en: {
      headerGreeting: 'Welcome back',
      headerButton: 'Log In',
      mainTitle: 'WSDMailer',
      mainTitleHighlight: 'Dashboard',
      description: 'Track, monitor, and analyze your email campaigns with comprehensive analytics. Get insights into delivery rates, open rates, click rates, and audience engagement all in one powerful dashboard.',
      ctaButton: 'Access Dashboard',
      footerRight: `© ${currentYear} WSDMailer. All rights reserved.`,
    },
    sw: {
      headerGreeting: 'Karibu tena',
      headerButton: 'Ingia',
      mainTitle: 'WSDMailer',
      mainTitleHighlight: 'Dashboard',
      description: 'Fuatilia, nyatia, na uchanganuzi wa kampeni zako za barua pepe na analytics kamili. Pata maarifa juu ya viwango vya uwasilishaji, viwango vya kufungua, viwango vya kupigia, na mgombezi wa hadhira yote katika dashboard moja wenye nguvu.',
      ctaButton: 'Ingia kwenye Dashboard',
      footerRight: `© ${currentYear} WSDMailer. Haki zote zimehifadhiwa.`,
    },
  }

  const t = content[language]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Mail className="size-4" />
            </div>
            <span className="text-xl font-bold">WSDMailer</span>
          </div>

          <LoginLink>
            <Button className="bg-blue-600 hover:bg-blue-700">
              {t.headerButton}
            </Button>
          </LoginLink>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col items-center text-center space-y-8 max-w-2xl mx-auto">
            {/* Logo */}
            <div className="flex aspect-square size-16 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Mail className="size-8" />
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {t.mainTitle}
              <span className="text-blue-600"> {t.mainTitleHighlight}</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              {t.description}
            </p>

            {/* Login Button */}
            <LoginLink>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
                {t.ctaButton}
              </Button>
            </LoginLink>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center gap-2">
              <div className="flex aspect-square size-6 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Mail className="size-3" />
              </div>
              <span className="font-semibold">WSDMailer</span>
            </div>

            <p className="text-sm text-muted-foreground">
              {t.footerRight}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
