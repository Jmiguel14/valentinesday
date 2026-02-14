import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const [showQuestion, setShowQuestion] = useState(true)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const noButtonRef = useRef<HTMLDivElement>(null)

  const handleYesClick = () => {
    setShowQuestion(false)
    if (audioRef.current) {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  const handleNoHover = (e: React.MouseEvent) => {
    const button = noButtonRef.current
    if (!button) return

    // Add more padding for mobile to ensure button stays visible
    const padding = 20
    const minX = padding
    const minY = padding
    const maxX = window.innerWidth - button.offsetWidth - padding
    const maxY = window.innerHeight - button.offsetHeight - padding

    // Generate random position within safe boundaries
    const newX = Math.max(minX, Math.min(maxX, minX + Math.random() * (maxX - minX)))
    const newY = Math.max(minY, Math.min(maxY, minY + Math.random() * (maxY - minY)))

    setNoButtonPosition({ x: newX, y: newY })
  }

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  useEffect(() => {
    if (noButtonRef.current) {
      // Calculate safe initial position
      const padding = 20
      const buttonWidth = 120 // approximate button width
      const buttonHeight = 50 // approximate button height
      
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      
      // Position to the right of center, but within safe bounds
      let initialX = centerX + 150
      let initialY = centerY - 25
      
      // Ensure it's within viewport
      const maxX = window.innerWidth - buttonWidth - padding
      const maxY = window.innerHeight - buttonHeight - padding
      
      initialX = Math.min(Math.max(padding, initialX), maxX)
      initialY = Math.min(Math.max(padding, initialY), maxY)
      
      setNoButtonPosition({ x: initialX, y: initialY })
    }
  }, [])

  return (
    <div className="app">
      <audio ref={audioRef} loop>
        <source src="/New West - Those Eyes (Lyrics).mp3" type="audio/mpeg" />
      </audio>

      {showQuestion ? (
        <div className="question-page">
          <div className="floating-avocado avocado-1">🥑</div>
          <div className="floating-avocado avocado-2">🥑</div>
          <div className="floating-avocado avocado-3">🥑</div>
          <div className="floating-avocado avocado-4">🥑</div>
          <div className="floating-avocado avocado-5">🥑</div>
          <div className="floating-avocado avocado-6">🥑</div>

          <div className="heart-container">
            <div className="heart">💚</div>
          </div>

          <h1 className="question-title">
            Will you be my Valentine? 💚
          </h1>

          <div className="buttons-container">
            <button className="yes-button" onClick={handleYesClick}>
              ¡Sí, mi amor! 🥑
            </button>

            <div
              ref={noButtonRef}
              className="no-button"
              style={{
                position: 'fixed',
                left: `${noButtonPosition.x}px`,
                top: `${noButtonPosition.y}px`,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
            >
              No
            </div>
          </div>
        </div>
      ) : (
        <div className="photos-page">
          <div className="floating-avocado avocado-1">🥑</div>
          <div className="floating-avocado avocado-2">🥑</div>
          <div className="floating-avocado avocado-3">🥑</div>
          <div className="floating-avocado avocado-4">🥑</div>

          <button className="music-control" onClick={toggleAudio}>
            {isPlaying ? '⏸️' : '▶️'} {isPlaying ? 'Pause' : 'Play'} Music
          </button>

          <h1 className="photos-title">Our Beautiful Moments 💚</h1>

          <div className="photos-grid">
            <div className="photo-card">
              <img src="/MigueAndMajo.jpeg" alt="Us together" />
              <div className="photo-overlay">
                <span className="avocado-heart">🥑💚</span>
              </div>
            </div>
            <div className="photo-card">
              <img src="/MigueAndMajo2.jpeg" alt="Us together" />
              <div className="photo-overlay">
                <span className="avocado-heart">🥑💚</span>
              </div>
            </div>
            <div className="photo-card">
              <img src="/MigueAndMajo3.jpeg" alt="Us together" />
              <div className="photo-overlay">
                <span className="avocado-heart">🥑💚</span>
              </div>
            </div>
            <div className="photo-card">
              <img src="/MigueAndMajo4.jpeg" alt="Us together" />
              <div className="photo-overlay">
                <span className="avocado-heart">🥑💚</span>
              </div>
            </div>
            <div className="photo-card">
              <img src="/MigueAndMajo5.jpeg" alt="Us together" />
              <div className="photo-overlay">
                <span className="avocado-heart">🥑💚</span>
              </div>
            </div>
            <div className="photo-card">
              <img src="/MigueAndMajo6.jpeg" alt="Us together" />
              <div className="photo-overlay">
                <span className="avocado-heart">🥑💚</span>
              </div>
            </div>
          </div>

          <p className="love-message">
            You're the avocado to my toast 🥑🍞<br />
            Forever and always 💚
          </p>
        </div>
      )}
    </div>
  )
}

export default App
