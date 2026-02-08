import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem('gongde-count')
    return saved ? parseInt(saved, 10) : 0
  })
  const [volume, setVolume] = useState(0.5)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [clickRipple, setClickRipple] = useState([])

  useEffect(() => {
    localStorage.setItem('gongde-count', count.toString())
  }, [count])

  useEffect(() => {
    const timer = setInterval(() => {
      setClickRipple(prev => prev.filter(ripple => Date.now() - ripple.time < 600))
    }, 50)
    return () => clearInterval(timer)
  }, [])

  const handleFishClick = () => {
    setCount(prev => prev + 1)
    setClickRipple(prev => [...prev, { id: Date.now(), time: Date.now() }])
    if (soundEnabled) {
      playKnockSound()
    }
  }

  const playKnockSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.value = 600
      oscillator.type = 'sine'

      gainNode.gain.setValueAtTime(volume, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.15)
    } catch (error) {
      console.error('播放音效失败:', error)
    }
  }

  const formatCount = (num) => {
    if (num >= 10000) {
      return (num / 10000).toFixed(1) + '万'
    }
    return num
  }

  return (
    <div className="zen-container">
      <div className="zen-card">
        <div className="ripple-container">
          {clickRipple.map(ripple => (
            <div key={ripple.id} className="ripple-effect"></div>
          ))}
        </div>

        <div className="zen-header">
          <div className="zen-title">积功累德</div>
          <div className="zen-subtitle">心如止水 · 德自生辉</div>
        </div>

        <div className="zen-count">
          <div className="count-number">{formatCount(count)}</div>
          <div className="count-unit">功德</div>
        </div>

        <div className="wooden-fish" onClick={handleFishClick}>
          <div className="fish-body">
            <div className="fish-pattern">
              <div className="fish-decoration-top"></div>
              <div className="fish-decoration-bottom"></div>
              <div className="fish-eye fish-eye-left"></div>
              <div className="fish-eye fish-eye-right"></div>
              <div className="fish-mouth"></div>
              <div className="fish-line"></div>
            </div>
            <div className="fish-shadow"></div>
          </div>
          <div className="click-hint">点击敲木鱼</div>
        </div>

        <div className="zen-controls">
          <div className="control-row">
            <button
              className="icon-button"
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? '关闭音效' : '开启音效'}
            >
              {soundEnabled ? '🔔' : '🔕'}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={volume * 100}
              onChange={(e) => setVolume(e.target.value / 100)}
              className="volume-slider"
              title="音量调节"
            />
          </div>

          <button
            className="reset-button"
            onClick={() => setCount(0)}
            title="重新开始"
          >
            重新修行
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
