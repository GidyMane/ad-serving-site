"use client"

import { useEffect, useRef, useState } from 'react'
import { X, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface VideoAdPlayerProps {
  videoUrl: string
  language: 'en' | 'sw'
  onClose: () => void
  onContinue: () => void
}

export function VideoAdPlayer({
  videoUrl,
  language,
  onClose,
  onContinue,
}: VideoAdPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [showControls, setShowControls] = useState(false)

  useEffect(() => {
    // Autoplay the video immediately
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // If autoplay is blocked, show play button
        setIsPlaying(false)
      })
    }
  }, [])

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const handlePause = () => {
    setIsPlaying(false)
  }

  const handlePlay = () => {
    setIsPlaying(true)
  }

  const adTitle = language === 'en' 
    ? 'Discover Your Email Marketing Power'
    : 'Tukuza Nguvu ya Kampeni Yako ya Email'

  const closeText = language === 'en' ? 'Close' : 'Funga'
  const continueText = language === 'en' ? 'Proceed to Dashboard' : 'Endelea kwenye Dashboard'

  return (
    <div className="video-ad-backdrop">
      <div className="video-ad-container">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="video-ad-close"
          aria-label={closeText}
          title={closeText}
        >
          <X className="size-6" />
        </button>

        {/* Video Player */}
        <div className="video-player-wrapper">
          <video
            ref={videoRef}
            src={videoUrl}
            className="video-player"
            onPause={handlePause}
            onPlay={handlePlay}
            controls={false}
            playsInline
            muted
          />

          {!isPlaying && (
            <button
              onClick={handlePlayClick}
              className="video-play-overlay"
              aria-label="Play video"
            >
              <Play className="size-16 text-white" fill="white" />
            </button>
          )}
        </div>

        {/* Content Section */}
        <div className="video-ad-content">
          <h2 className="video-ad-title">{adTitle}</h2>

          {/* Action Buttons */}
          <div className="video-ad-actions">
            <Button
              onClick={onClose}
              variant="outline"
              size="lg"
              className="flex-1 min-w-[150px]"
            >
              {closeText}
            </Button>

            <Button
              onClick={onContinue}
              size="lg"
              className="flex-1 min-w-[150px] bg-blue-600 hover:bg-blue-700 text-white"
            >
              {continueText}
            </Button>
          </div>

          {/* Ad Duration Indicator */}
          <p className="video-ad-note">
            {language === 'en'
              ? '15 second advertisement'
              : 'Tangazo la sekunde 15'}
          </p>
        </div>
      </div>
    </div>
  )
}
