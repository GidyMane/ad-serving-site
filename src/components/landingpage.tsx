"use client"

import { useEffect, useState } from 'react'
import { WelcomeScreen } from './welcome-screen'
import { VideoAdPlayer } from './video-ad-player'
import { KenyanLanding } from './kenyan-landing'

type FlowStage = 'welcome' | 'video-ad' | 'landing'

export function LandingPage() {
  const [stage, setStage] = useState<FlowStage>('welcome')
  const [language, setLanguage] = useState<'en' | 'sw'>('en')
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleLanguageSelect = (selectedLanguage: 'en' | 'sw') => {
    setLanguage(selectedLanguage)
    // Store language preference in localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferredLanguage', selectedLanguage)
    }
    // Immediately show video ad
    setStage('video-ad')
  }

  const handleAdClose = () => {
    setStage('landing')
  }

  const handleAdContinue = () => {
    setStage('landing')
  }

  // Don't render until client-side to avoid hydration mismatch
  if (!isClient) {
    return null
  }

  // Default video URL - use a free video from public sources
  const videoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4'

  if (stage === 'welcome') {
    return <WelcomeScreen onLanguageSelect={handleLanguageSelect} />
  }

  if (stage === 'video-ad') {
    return (
      <VideoAdPlayer
        videoUrl={videoUrl}
        language={language}
        onClose={handleAdClose}
        onContinue={handleAdContinue}
      />
    )
  }

  return <KenyanLanding language={language} />
}
