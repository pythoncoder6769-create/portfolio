import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

export function CapsuleFilm() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const attempt = video.play()
            if (attempt) attempt.catch(() => setPlaying(false))
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.35 },
    )

    observer.observe(video)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [])

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      const attempt = video.play()
      if (attempt) attempt.catch(() => setPlaying(false))
    } else {
      video.pause()
    }
  }

  return (
    <figure className="frame film-frame">
      <div className="frame-bar">
        <span>Capsule / Launch preview</span>
        <span className="opacity-50">00:44</span>
      </div>

      <div className="film-stage">
        <video
          ref={videoRef}
          className="film-video"
          muted
          loop
          playsInline
          preload="metadata"
          poster="/projects/capsule/discover.webp"
          width={960}
          height={540}
          aria-label="Capsule official launch preview"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/projects/capsule/capsule-preview.webm" type="video/webm" />
          <source src="/projects/capsule/capsule-preview.mp4" type="video/mp4" />
        </video>
      </div>

      <figcaption className="frame-bar film-caption">
        <span className="normal-case tracking-[0.08em] opacity-70">Launch film</span>
        <button
          type="button"
          className="film-toggle"
          onClick={togglePlayback}
          aria-label={playing ? 'Pause Capsule launch preview' : 'Play Capsule launch preview'}
        >
          {playing ? (
            <Pause size={12} strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Play size={12} strokeWidth={1.8} aria-hidden="true" />
          )}
          <span>{playing ? 'Pause' : 'Play'}</span>
        </button>
      </figcaption>
    </figure>
  )
}
