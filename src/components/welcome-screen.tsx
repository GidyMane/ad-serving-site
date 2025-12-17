"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface WelcomeScreenProps {
  onLanguageSelect: (language: 'en' | 'sw') => void
}

export function WelcomeScreen({ onLanguageSelect }: WelcomeScreenProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleLanguageSelect = (language: 'en' | 'sw') => {
    setIsLoading(true)
    // Small delay to show button feedback
    setTimeout(() => {
      onLanguageSelect(language)
    }, 100)
  }

  return (
    <div className="welcome-backdrop">
      <div className="welcome-container">
        <div className="welcome-content">
          {/* Greeting Section */}
          <div className="welcome-greeting">
            <h1 className="welcome-title">
              Karibu!
            </h1>
            <p className="welcome-subtitle">
              Welcome to WSDMailer
            </p>
          </div>

          {/* Description */}
          <p className="welcome-description">
            Select your preferred language to get started
          </p>

          {/* Language Selection */}
          <div className="language-buttons">
            <Button
              size="lg"
              onClick={() => handleLanguageSelect('en')}
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg h-12 rounded-lg transition-all hover:translate-y-[-2px] hover:shadow-lg"
            >
              <span className="text-2xl mr-2">🇬🇧</span>
              English
            </Button>

            <Button
              size="lg"
              onClick={() => handleLanguageSelect('sw')}
              disabled={isLoading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold text-lg h-12 rounded-lg transition-all hover:translate-y-[-2px] hover:shadow-lg"
            >
              <span className="text-2xl mr-2">🇰🇪</span>
              Kiswahili
            </Button>
          </div>

          {/* Footer Note */}
          <p className="welcome-footer">
            Unaweza kubadilisha lugha baadaye
            <br />
            <span className="text-sm">You can change language later</span>
          </p>
        </div>

        {/* Decorative elements */}
        <div className="welcome-decoration decoration-left"></div>
        <div className="welcome-decoration decoration-right"></div>
      </div>
    </div>
  )
}
