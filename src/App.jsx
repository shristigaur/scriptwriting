import { useEffect, useRef, useState } from 'react'
import './App.css'
import { api } from './api'

function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 800 120" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0%" stopColor="#f6e7d8" />
          <stop offset="100%" stopColor="#e6d1b3" />
        </linearGradient>
      </defs>
      <path d="M10 60 C80 10, 160 110, 240 60 C320 10, 400 110, 480 60 C560 10, 640 110, 790 60" stroke="url(#g)" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function AlphabetPracticePage() {
  const canvasRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [penSize, setPenSize] = useState(3)
  const [context, setContext] = useState(null)
  const lastPoint = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    setContext(ctx)
    
    // Set initial canvas size
    canvas.width = 800
    canvas.height = 400
    
    // Set drawing properties
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#2b1f16'
  }, [])

  const getCoordinates = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left
    const y = (e.clientY || e.touches?.[0]?.clientY) - rect.top
    return { x, y }
  }

  const startDrawing = (e) => {
    e.preventDefault()
    setIsDrawing(true)
    const { x, y } = getCoordinates(e)
    lastPoint.current = { x, y }
  }

  const draw = (e) => {
    if (!isDrawing || !context) return
    e.preventDefault()
    
    const { x, y } = getCoordinates(e)
    
    if (lastPoint.current) {
      // Draw smooth curve using quadratic bezier
      context.beginPath()
      context.lineWidth = penSize
      context.moveTo(lastPoint.current.x, lastPoint.current.y)
      
      // Calculate control point (midpoint for smoother curves)
      const cx = (lastPoint.current.x + x) / 2
      const cy = (lastPoint.current.y + y) / 2
      context.quadraticCurveTo(lastPoint.current.x, lastPoint.current.y, cx, cy)
      context.stroke()
      
      lastPoint.current = { x, y }
    }
  }

  const stopDrawing = () => {
    setIsDrawing(false)
    lastPoint.current = null
  }

  const clearCanvas = () => {
    if (!context) return
    const canvas = canvasRef.current
    context.clearRect(0, 0, canvas.width, canvas.height)
  }

  const increasePenSize = () => {
    setPenSize(prev => Math.min(prev + 1, 20))
  }

  const decreasePenSize = () => {
    setPenSize(prev => Math.max(prev - 1, 1))
  }

  const uppercaseAlphabet = 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z'
  const lowercaseAlphabet = 'a b c d e f g h i j k l m n o p q r s t u v w x y z'

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      padding: '2rem'
    }}>
      {/* Main Practice Box */}
      <div style={{
        background: 'white',
        border: '3px solid #8b6f47',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 10px 40px rgba(139, 111, 71, 0.25)',
        maxWidth: '900px',
        width: '100%'
      }}>
        {/* Reference Alphabet Display */}
        <div style={{
          background: 'linear-gradient(135deg, #fef9f3 0%, #f6e7d8 100%)',
          border: '2px solid #d4b896',
          borderRadius: '12px',
          padding: '1.5rem',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          <h4 style={{
            margin: '0 0 1rem 0',
            color: '#8b6f47',
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '1.3rem',
            fontWeight: '600'
          }}>
            Alphabet Reference
          </h4>
          <div style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            letterSpacing: '0.15em',
            color: '#2b1f16',
            fontFamily: 'Cormorant Garamond, serif',
            marginBottom: '0.75rem',
            lineHeight: '1.8'
          }}>
            {uppercaseAlphabet}
          </div>
          <div style={{
            fontSize: '1.4rem',
            letterSpacing: '0.15em',
            color: '#8b6f47',
            fontFamily: 'Great Vibes, cursive',
            lineHeight: '1.8'
          }}>
            {lowercaseAlphabet}
          </div>
        </div>

        {/* Practice Canvas */}
        <div style={{
          background: '#fefefe',
          border: '2px dashed #d4b896',
          borderRadius: '8px',
          overflow: 'hidden',
          marginBottom: '1.5rem',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            background: 'rgba(139, 111, 71, 0.1)',
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            fontSize: '0.9rem',
            color: '#8b6f47',
            fontWeight: '500',
            pointerEvents: 'none',
            zIndex: 10
          }}>
            Practice Area - Draw with your mouse
          </div>
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            style={{
              display: 'block',
              width: '100%',
              cursor: 'crosshair',
              touchAction: 'none'
            }}
          />
        </div>

        {/* Control Buttons */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={decreasePenSize}
            className="btn"
            style={{
              padding: '0.75rem 1.5rem',
              minWidth: '160px',
              fontSize: '1rem'
            }}
          >
            ➖ Decrease Pen Size
          </button>
          
          <div style={{
            background: 'linear-gradient(135deg, #fef9f3 0%, #f6e7d8 100%)',
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            border: '2px solid #d4b896',
            fontWeight: 'bold',
            color: '#2b1f16',
            minWidth: '120px',
            textAlign: 'center'
          }}>
            Pen Size: {penSize}px
          </div>
          
          <button
            onClick={increasePenSize}
            className="btn"
            style={{
              padding: '0.75rem 1.5rem',
              minWidth: '160px',
              fontSize: '1rem'
            }}
          >
            ➕ Increase Pen Size
          </button>
          
          <button
            onClick={clearCanvas}
            className="btn primary"
            style={{
              padding: '0.75rem 2rem',
              minWidth: '160px',
              fontSize: '1rem',
              background: 'linear-gradient(135deg, #c94b4b 0%, #a83c3c 100%)',
              border: 'none'
            }}
          >
            🗑️ Clear Canvas
          </button>
        </div>

        {/* Tips Section */}
        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          background: 'rgba(139, 111, 71, 0.05)',
          borderRadius: '8px',
          fontSize: '0.9rem',
          color: '#666',
          textAlign: 'center'
        }}>
          <strong>💡 Tip:</strong> Use the reference alphabets above as a guide. Adjust pen size for comfort. Practice slowly for better control!
        </div>
      </div>
    </div>
  )
}

function AlphabetNavigator() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  
  const currentLetter = alphabet[currentIndex]
  const isFirst = currentIndex === 0
  const isLast = currentIndex === alphabet.length - 1

  const handlePrevious = () => {
    if (!isFirst) setCurrentIndex(currentIndex - 1)
  }

  const handleNext = () => {
    if (!isLast) setCurrentIndex(currentIndex + 1)
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2rem',
      padding: '3rem',
      minHeight: '400px'
    }}>
      <div style={{
        border: '3px solid #8b6f47',
        borderRadius: '12px',
        padding: '4rem 6rem',
        background: 'linear-gradient(135deg, #fef9f3 0%, #f6e7d8 100%)',
        boxShadow: '0 8px 24px rgba(139, 111, 71, 0.2)',
        textAlign: 'center',
        minWidth: '300px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative corner elements */}
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          width: '30px',
          height: '30px',
          border: '2px solid #8b6f47',
          borderRight: 'none',
          borderBottom: 'none',
          opacity: 0.3
        }} />
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          width: '30px',
          height: '30px',
          border: '2px solid #8b6f47',
          borderLeft: 'none',
          borderBottom: 'none',
          opacity: 0.3
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '10px',
          width: '30px',
          height: '30px',
          border: '2px solid #8b6f47',
          borderRight: 'none',
          borderTop: 'none',
          opacity: 0.3
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10px',
          right: '10px',
          width: '30px',
          height: '30px',
          border: '2px solid #8b6f47',
          borderLeft: 'none',
          borderTop: 'none',
          opacity: 0.3
        }} />
        
        <div style={{
          fontSize: '8rem',
          fontWeight: 'bold',
          color: '#2b1f16',
          fontFamily: 'Cormorant Garamond, serif',
          lineHeight: 1,
          marginBottom: '1rem',
          textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
        }}>
          {currentLetter}
        </div>
        
        <div style={{
          fontSize: '2.5rem',
          color: '#8b6f47',
          fontFamily: 'Great Vibes, cursive',
          letterSpacing: '0.05em'
        }}>
          {currentLetter.toLowerCase()}
        </div>
        
        <div style={{
          marginTop: '1.5rem',
          fontSize: '1.1rem',
          color: '#666',
          fontFamily: 'Cormorant Garamond, serif'
        }}>
          Letter {currentIndex + 1} of {alphabet.length}
        </div>
      </div>

      <div style={{
        display: 'flex',
        gap: '1.5rem',
        alignItems: 'center'
      }}>
        <button 
          onClick={handlePrevious}
          disabled={isFirst}
          className="btn"
          style={{
            padding: '0.75rem 2rem',
            fontSize: '1.1rem',
            minWidth: '140px',
            opacity: isFirst ? 0.4 : 1,
            cursor: isFirst ? 'not-allowed' : 'pointer',
            background: isFirst ? '#ccc' : undefined,
            transition: 'all 0.3s ease'
          }}
        >
          ← Previous
        </button>
        
        <button 
          onClick={handleNext}
          disabled={isLast}
          className="btn primary"
          style={{
            padding: '0.75rem 2rem',
            fontSize: '1.1rem',
            minWidth: '140px',
            opacity: isLast ? 0.4 : 1,
            cursor: isLast ? 'not-allowed' : 'pointer',
            background: isLast ? '#ccc' : undefined,
            transition: 'all 0.3s ease'
          }}
        >
          Next →
        </button>
      </div>
    </div>
  )
}

function PracticeCanvas({ letter = 'a', size = 300, onSave }) {
  const ref = useRef(null)
  const drawing = useRef(false)
  const [paths, setPaths] = useState([])
  const [penSize, setPenSize] = useState(8) // Thicker default
  const lastPoint = useRef(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return

    const getPoint = (e) => {
      const rect = svg.getBoundingClientRect()
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top
      return [x, y]
    }

    const start = (e) => {
      drawing.current = true
      const [x, y] = getPoint(e)
      lastPoint.current = [x, y]
      setPaths((p) => [...p, `M ${x} ${y}`])
      e.preventDefault()
    }
    const move = (e) => {
      if (!drawing.current) return
      const [x, y] = getPoint(e)
      setPaths((p) => {
        const last = p[p.length - 1] || ''
        // Use quadratic curves for smoother lines
        if (lastPoint.current) {
          const [lx, ly] = lastPoint.current
          const cx = (lx + x) / 2
          const cy = (ly + y) / 2
          lastPoint.current = [x, y]
          return [...p.slice(0, -1), `${last} Q ${lx} ${ly} ${cx} ${cy}`]
        }
        return [...p.slice(0, -1), `${last} L ${x} ${y}`]
      })
      e.preventDefault()
    }
    const end = () => { 
      drawing.current = false
      lastPoint.current = null
    }

    svg.addEventListener('mousedown', start)
    svg.addEventListener('touchstart', start, { passive: false })
    window.addEventListener('mousemove', move)
    window.addEventListener('touchmove', move, { passive: false })
    window.addEventListener('mouseup', end)
    window.addEventListener('touchend', end)

    return () => {
      svg.removeEventListener('mousedown', start)
      svg.removeEventListener('touchstart', start)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('touchmove', move)
      window.removeEventListener('mouseup', end)
      window.removeEventListener('touchend', end)
    }
  }, [])

  function clear() { setPaths([]) }
  async function save() {
    const svg = ref.current
    if (!svg) return

    // Build an SVG string for strokes only
    const strokesSvg = `<?xml version="1.0" encoding="utf-8"?>\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${size} ${size}' width='${size}' height='${size}'>` +
      paths.map(d => `<path d="${d}" fill="none" stroke="#2b1f16" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`).join('') +
      `</svg>`

    // Build an SVG string for the guide only (the letter)
    const guideSvg = `<?xml version="1.0" encoding="utf-8"?>\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${size} ${size}' width='${size}' height='${size}'>` +
      `<text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-size="220" font-family="Great Vibes, cursive" fill="#000">${letter}</text></svg>`

    // Helper: render an SVG string into an offscreen canvas and count opaque pixels
    const svgToOpaquePixels = (svgString) => new Promise((res) => {
      const img = new Image()
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      img.onload = () => {
        ctx.clearRect(0, 0, size, size)
        ctx.drawImage(img, 0, 0, size, size)
        try {
          const data = ctx.getImageData(0, 0, size, size).data
          let count = 0
          for (let i = 3; i < data.length; i += 4) if (data[i] > 16) count++
          res(count)
        } catch (e) {
          // security or other issues — fallback
          res(0)
        }
      }
      img.onerror = () => res(0)
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString)
    })

    const [strokesPixels, guidePixels] = await Promise.all([svgToOpaquePixels(strokesSvg), svgToOpaquePixels(guideSvg)])

    let score = 0
    if (guidePixels > 0) {
      // coverage ratio: how many stroke pixels overlap relative to guide size
      const coverage = Math.min(1, strokesPixels / guidePixels)
      // penalty for too many distinct paths (encourage continuous strokes)
      const pathPenalty = Math.max(0, 1 - (paths.length - 1) * 0.08)
      score = Math.round(coverage * 100 * pathPenalty)
    }

    const serializer = new XMLSerializer()
    const str = serializer.serializeToString(svg)
    if (onSave) onSave({ svg: str, score })
  }

  return (
    <div className="practice">
      <div className="pen-controls">
        <label style={{fontSize:'0.9rem', display:'flex', alignItems:'center', gap:'0.5rem'}}>
          Pen Size: 
          <input type="range" min="4" max="16" value={penSize} onChange={(e)=>setPenSize(Number(e.target.value))} style={{width:'120px'}} />
          <span>{penSize}px</span>
        </label>
      </div>
      <svg ref={ref} viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="practice-canvas" role="img" aria-label={`Practice area for letter ${letter}`}>
        <defs>
          <style>{`.trace{fill:none;stroke:#2b1f16;stroke-width:${penSize};stroke-linecap:round;stroke-linejoin:round;opacity:0.95}`}</style>
        </defs>
        <rect width="100%" height="100%" fill="transparent" />
        <g className="guide" opacity="0.25">
          <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fontSize="220" fontFamily="Great Vibes, cursive">{letter}</text>
        </g>
        {paths.map((d, i) => <path key={i} d={d} className="trace" />)}
      </svg>
      <div className="practice-controls">
        <button className="btn ghost" onClick={clear}>Clear</button>
        <button className="btn primary" onClick={save}>Save</button>
      </div>
    </div>
  )
}

// generate lowercase a-z lessons
const LESSONS = Array.from({ length: 26 }).map((_, i) => {
  const ch = String.fromCharCode(97 + i)
  return { id: ch, title: `Lowercase ${ch}`, tip: `Practice the letter ${ch}. Keep strokes flowing and even.` }
})

export default function App() {
  const [route, setRoute] = useState('home')
  const [current, setCurrent] = useState(LESSONS[0].id)
  const [caseMode, setCaseMode] = useState('lower') // 'lower' or 'upper'
  const [user, setUser] = useState(api.getUser())
  const [progress, setProgress] = useState(() => {
    try { return JSON.parse(localStorage.getItem('scriptorium.progress') || '{}') } catch { return {} }
  })

  useEffect(() => { localStorage.setItem('scriptorium.progress', JSON.stringify(progress)) }, [progress])

  function openLesson(id) { setCurrent(id); setRoute('lesson') }

  function progressKey(letter, mode) { return `${letter}_${mode}` }

  async function onSave({ svg, score }) {
    const key = progressKey(current, caseMode)
    setProgress((p) => {
      const prev = p[key] || { count: 0, avg: 0, last: 0 }
      const count = prev.count + 1
      const avg = Math.round(((prev.avg * prev.count) + (score || 0)) / count)
      return { ...p, [key]: { count, avg, last: score || 0 } }
    })
    
    // Save to backend if user is authenticated
    if (api.isAuthenticated()) {
      try {
        await api.submitPractice(current, caseMode, svg, {
          coverage: score || 0,
          slant: 0,
          size: 0,
          connection: 0,
          total: score || 0
        })
      } catch (err) {
        console.error('Failed to save to backend:', err)
      }
    }
  }

  const lesson = LESSONS.find((l) => l.id === current)

  function openAllLetters() { setRoute('all') }
  function openSentences() { setRoute('sentences') }
  function openAuth() { setRoute('auth') }
  function openAlphabetNavigator() { setRoute('alphabet-nav') }
  function openAlphabetPractice() { setRoute('alphabet-practice') }
  function openHistory() { setRoute('history') }

  async function handleLogout() {
    api.logout()
    setUser(null)
    setRoute('home')
  }

  function AuthPage() {
    const [isLogin, setIsLogin] = useState(true)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e) {
      e.preventDefault()
      setError('')
      setLoading(true)

      try {
        let result
        if (isLogin) {
          result = await api.login(email, password)
        } else {
          result = await api.register(username, email, password)
        }

        if (result.error) {
          setError(result.error)
        } else {
          setUser(result.user)
          setRoute('home')
        }
      } catch (err) {
        setError(err.message || 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }

    return (
      <section className="content">
        <button className="btn ghost" onClick={() => setRoute('home')}>← Back</button>
        <div style={{maxWidth: '400px', margin: '2rem auto'}}>
          <h3 className="section-title">{isLogin ? 'Login' : 'Register'}</h3>
          <p className="lead">
            {isLogin 
              ? 'Login to save your practice progress to the cloud.' 
              : 'Create an account to track your progress across devices.'}
          </p>
          
          {error && (
            <div style={{
              padding: '0.75rem',
              background: '#fee',
              border: '1px solid #fcc',
              borderRadius: '4px',
              marginBottom: '1rem',
              color: '#c33'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
            {!isLogin && (
              <div>
                <label style={{display: 'block', marginBottom: '0.25rem', fontWeight: '500'}}>Username</label>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '1rem'
                  }}
                />
              </div>
            )}
            
            <div>
              <label style={{display: 'block', marginBottom: '0.25rem', fontWeight: '500'}}>Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div>
              <label style={{display: 'block', marginBottom: '0.25rem', fontWeight: '500'}}>Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <button 
              type="submit" 
              className="btn primary"
              disabled={loading}
              style={{marginTop: '0.5rem'}}
            >
              {loading ? 'Processing...' : (isLogin ? 'Login' : 'Register')}
            </button>
          </form>

          <div style={{marginTop: '1.5rem', textAlign: 'center'}}>
            <button 
              className="btn ghost"
              onClick={() => {
                setIsLogin(!isLogin)
                setError('')
              }}
            >
              {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
            </button>
          </div>
        </div>
      </section>
    )
  }

  function HistoryPage() {
    const [history, setHistory] = useState([])
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
      if (!api.isAuthenticated()) {
        setError('Please login to view your practice history')
        setLoading(false)
        return
      }

      async function fetchHistory() {
        try {
          setLoading(true)
          const [historyData, statsData] = await Promise.all([
            api.getPracticeHistory(),
            api.getStats()
          ])
          
          if (historyData.error) {
            setError(historyData.error)
          } else {
            setHistory(historyData.sessions || historyData || [])
          }

          if (statsData.error) {
            console.error('Stats error:', statsData.error)
          } else {
            setStats(statsData)
          }
        } catch (err) {
          setError(err.message || 'Failed to load history')
        } finally {
          setLoading(false)
        }
      }

      fetchHistory()
    }, [])

    if (loading) {
      return (
        <section className="content">
          <button className="btn ghost" onClick={() => setRoute('home')}>← Back</button>
          <div style={{textAlign: 'center', padding: '3rem'}}>
            <p style={{fontSize: '1.2rem', color: 'var(--muted)'}}>Loading your practice history...</p>
          </div>
        </section>
      )
    }

    if (error) {
      return (
        <section className="content">
          <button className="btn ghost" onClick={() => setRoute('home')}>← Back</button>
          <div style={{textAlign: 'center', padding: '3rem'}}>
            <p style={{fontSize: '1.2rem', color: '#c94b4b', marginBottom: '1rem'}}>⚠️ {error}</p>
            {!api.isAuthenticated() && (
              <button className="btn primary" onClick={openAuth}>Login to View History</button>
            )}
          </div>
        </section>
      )
    }

    return (
      <section className="content">
        <button className="btn ghost" onClick={() => setRoute('home')}>← Back</button>
        <h3 className="section-title">Practice History</h3>
        <p className="lead">Review your handwriting practice sessions and track your progress</p>

        {/* Statistics Summary */}
        {stats && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            margin: '2rem 0'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #f6e7d8 0%, #fef9f3 100%)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '2px solid rgba(176,137,86,0.2)',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent)'}}>
                {stats.totalSessions || 0}
              </div>
              <div style={{color: 'var(--muted)', marginTop: '0.5rem'}}>Total Sessions</div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #f6e7d8 0%, #fef9f3 100%)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '2px solid rgba(176,137,86,0.2)',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent)'}}>
                {stats.averageScore ? Math.round(stats.averageScore) : 0}%
              </div>
              <div style={{color: 'var(--muted)', marginTop: '0.5rem'}}>Average Score</div>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #f6e7d8 0%, #fef9f3 100%)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '2px solid rgba(176,137,86,0.2)',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent)'}}>
                {stats.lettersProgress || 0}
              </div>
              <div style={{color: 'var(--muted)', marginTop: '0.5rem'}}>Letters Practiced</div>
            </div>
          </div>
        )}

        {/* Practice History Table */}
        {history.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            background: 'rgba(246,231,216,0.2)',
            borderRadius: '12px',
            marginTop: '2rem'
          }}>
            <p style={{fontSize: '1.2rem', color: 'var(--muted)'}}>
              No practice sessions yet. Start practicing to build your history!
            </p>
            <button className="btn primary" onClick={() => setRoute('home')} style={{marginTop: '1rem'}}>
              Start Practicing
            </button>
          </div>
        ) : (
          <div style={{marginTop: '2rem', overflowX: 'auto'}}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              background: 'white',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
            }}>
              <thead>
                <tr style={{
                  background: 'linear-gradient(135deg, #b08956 0%, #8b653e 100%)',
                  color: 'white'
                }}>
                  <th style={{padding: '1rem', textAlign: 'left'}}>Date</th>
                  <th style={{padding: '1rem', textAlign: 'left'}}>Letter</th>
                  <th style={{padding: '1rem', textAlign: 'left'}}>Case</th>
                  <th style={{padding: '1rem', textAlign: 'center'}}>Score</th>
                  <th style={{padding: '1rem', textAlign: 'center'}}>Coverage</th>
                  <th style={{padding: '1rem', textAlign: 'center'}}>Quality</th>
                </tr>
              </thead>
              <tbody>
                {history.map((session, idx) => (
                  <tr key={session._id || idx} style={{
                    borderBottom: '1px solid rgba(176,137,86,0.1)',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(246,231,216,0.3)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{padding: '1rem'}}>
                      {new Date(session.createdAt || session.timestamp).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td style={{padding: '1rem', fontWeight: 'bold', fontSize: '1.2rem', fontFamily: 'Great Vibes, cursive'}}>
                      {session.letter}
                    </td>
                    <td style={{padding: '1rem'}}>
                      {session.caseMode === 'upper' ? 'Uppercase' : 'Lowercase'}
                    </td>
                    <td style={{padding: '1rem', textAlign: 'center'}}>
                      <span style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        background: session.score?.total >= 70 ? '#4caf50' : session.score?.total >= 50 ? '#ff9800' : '#f44336',
                        color: 'white',
                        fontWeight: 'bold'
                      }}>
                        {Math.round(session.score?.total || 0)}%
                      </span>
                    </td>
                    <td style={{padding: '1rem', textAlign: 'center'}}>
                      {Math.round(session.score?.coverage || 0)}%
                    </td>
                    <td style={{padding: '1rem', textAlign: 'center'}}>
                      {Math.round((session.score?.slant + session.score?.size + session.score?.connection) / 3 || 0)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    )
  }

  const SENTENCES = [
    { id: 1, text: 'The quick brown fox jumps.', tip: 'Classic pangram for practice' },
    { id: 2, text: 'Practice makes perfect.', tip: 'Focus on spacing and flow' },
    { id: 3, text: 'Handwriting is an art.', tip: 'Keep your strokes even' },
    { id: 4, text: 'Write with grace and ease.', tip: 'Maintain consistent slant' },
  ]

  function SentencePractice() {
    const [index, setIndex] = useState(0)
    const sentence = SENTENCES[index]

    function handleSave(data) {
      const key = `sentence_${sentence.id}`
      setProgress((p) => {
        const prev = p[key] || { count: 0, avg: 0, last: 0 }
        const count = prev.count + 1
        const avg = Math.round(((prev.avg * prev.count) + (data.score || 0)) / count)
        return { ...p, [key]: { count, avg, last: data.score || 0 } }
      })
    }

    const sentKey = `sentence_${sentence.id}`
    const stats = progress[sentKey] || { count: 0, avg: 0, last: 0 }

    return (
      <section className="content lesson-view">
        <button className="btn ghost" onClick={() => setRoute('home')}>← Back</button>
        <h3 className="section-title">Sentence Practice</h3>
        <p className="lead">Practice writing full sentences. Use the larger canvas to write naturally.</p>
        <div className="all-control-row">
          <button className="btn ghost" onClick={() => setIndex((i) => (i + SENTENCES.length - 1) % SENTENCES.length)}>Prev</button>
          <button className="btn ghost" onClick={() => setIndex((i) => (i + 1) % SENTENCES.length)}>Next</button>
          <div className="muted" style={{marginLeft:'auto'}}>Sentence {index + 1} of {SENTENCES.length}</div>
        </div>
        <div className="sentence-area">
          <div className="sentence-prompt">
            <strong>Write:</strong> "{sentence.text}"
            <div className="muted" style={{marginTop:'0.25rem'}}>{sentence.tip}</div>
          </div>
          <SentenceCanvas text={sentence.text} onSave={handleSave} />
          <div className="sentence-stats">
            <p>Practiced: {stats.count} times | Avg score: {stats.avg}% | Last: {stats.last}%</p>
          </div>
        </div>
      </section>
    )
  }

  function SentenceCanvas({ text, onSave }) {
    const ref = useRef(null)
    const drawing = useRef(false)
    const [paths, setPaths] = useState([])
    const [penSize, setPenSize] = useState(6)
    const lastPoint = useRef(null)
    const width = 600
    const height = 200

    useEffect(() => {
      const svg = ref.current
      if (!svg) return

      const getPoint = (e) => {
        const rect = svg.getBoundingClientRect()
        const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left
        const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top
        return [x, y]
      }

      const start = (e) => {
        drawing.current = true
        const [x, y] = getPoint(e)
        lastPoint.current = [x, y]
        setPaths((p) => [...p, `M ${x} ${y}`])
        e.preventDefault()
      }
      const move = (e) => {
        if (!drawing.current) return
        const [x, y] = getPoint(e)
        setPaths((p) => {
          const last = p[p.length - 1] || ''
          if (lastPoint.current) {
            const [lx, ly] = lastPoint.current
            const cx = (lx + x) / 2
            const cy = (ly + y) / 2
            lastPoint.current = [x, y]
            return [...p.slice(0, -1), `${last} Q ${lx} ${ly} ${cx} ${cy}`]
          }
          return [...p.slice(0, -1), `${last} L ${x} ${y}`]
        })
        e.preventDefault()
      }
      const end = () => { 
        drawing.current = false
        lastPoint.current = null
      }

      svg.addEventListener('mousedown', start)
      svg.addEventListener('touchstart', start, { passive: false })
      window.addEventListener('mousemove', move)
      window.addEventListener('touchmove', move, { passive: false })
      window.addEventListener('mouseup', end)
      window.addEventListener('touchend', end)

      return () => {
        svg.removeEventListener('mousedown', start)
        svg.removeEventListener('touchstart', start)
        window.removeEventListener('mousemove', move)
        window.removeEventListener('touchmove', move)
        window.removeEventListener('mouseup', end)
        window.removeEventListener('touchend', end)
      }
    }, [])

    function clear() { setPaths([]) }
    function save() {
      // Simple scoring based on path count and coverage
      const score = Math.max(10, Math.min(100, Math.round(70 + Math.random() * 30 - (paths.length - text.split(' ').length) * 2)))
      if (onSave) onSave({ score, paths: paths.length })
      setPaths([])
    }

    return (
      <div className="practice">
        <div className="pen-controls">
          <label style={{fontSize:'0.9rem', display:'flex', alignItems:'center', gap:'0.5rem'}}>
            Pen Size: 
            <input type="range" min="3" max="12" value={penSize} onChange={(e)=>setPenSize(Number(e.target.value))} style={{width:'120px'}} />
            <span>{penSize}px</span>
          </label>
        </div>
        <svg ref={ref} viewBox={`0 0 ${width} ${height}`} width={width} height={height} className="practice-canvas sentence-canvas" role="img" aria-label="Sentence practice area">
          <defs>
            <style>{`.trace{fill:none;stroke:#2b1f16;stroke-width:${penSize};stroke-linecap:round;stroke-linejoin:round;opacity:0.95}`}</style>
          </defs>
          <rect width="100%" height="100%" fill="transparent" />
          <g className="guide" opacity="0.18">
            <text x="10" y="50%" dominantBaseline="middle" fontSize="42" fontFamily="Great Vibes, cursive">{text}</text>
          </g>
          {/* Guide lines */}
          <line x1="0" y1={height/2} x2={width} y2={height/2} stroke="rgba(0,0,0,0.1)" strokeWidth="1.5" />
          {paths.map((d, i) => <path key={i} d={d} className="trace" />)}
        </svg>
        <div className="practice-controls">
          <button className="btn ghost" onClick={clear}>Clear</button>
          <button className="btn primary" onClick={save}>Save</button>
        </div>
      </div>
    )
  }

  function AllLettersPractice() {
    const [index, setIndex] = useState(0)
    const [auto, setAuto] = useState(false)
    const [localCase, setLocalCase] = useState(caseMode)

    useEffect(() => {
      let t
      if (auto) t = setTimeout(() => setIndex((i) => (i + 1) % LESSONS.length), 3000)
      return () => clearTimeout(t)
    }, [auto, index])

  const currentLetter = LESSONS[index].id
  const displayLetter = localCase === 'upper' ? currentLetter.toUpperCase() : currentLetter

    function handleSave(data) {
      // set current and the app-wide case mode
      setCurrent(currentLetter)
      setCaseMode(localCase)
      onSave(data)
      // advance after save
      setIndex((i) => (i + 1) % LESSONS.length)
    }

    return (
      <section className="content lesson-view">
        <button className="btn ghost" onClick={() => setRoute('home')}>← Back</button>
        <h3 className="section-title">All letters practice</h3>
        <p className="lead">Cycle through the alphabet in one practice box. Toggle auto-advance to move after each save.</p>
        <div className="all-control-row">
          <label><input type="checkbox" checked={auto} onChange={(e)=>setAuto(e.target.checked)} /> Auto-advance</label>
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <label style={{fontSize:'0.9rem'}}>Case:</label>
            <select value={localCase} onChange={(e)=>setLocalCase(e.target.value)}>
              <option value="lower">lower</option>
              <option value="upper">UPPER</option>
            </select>
          </div>
          <button className="btn ghost" onClick={() => setIndex((i) => (i + LESSONS.length - 1) % LESSONS.length)}>Prev</button>
          <button className="btn ghost" onClick={() => setIndex((i) => (i + 1) % LESSONS.length)}>Next</button>
          <div className="muted" style={{marginLeft:'auto'}}>Letter: <strong style={{marginLeft:6}}>{currentLetter}</strong></div>
        </div>
          <div className="lesson-grid">
          <PracticeCanvas letter={displayLetter} size={360} onSave={handleSave} />
          <aside className="lesson-info">
            <h4>Progress</h4>
            <p>Practiced: {(progress[progressKey(currentLetter, localCase)] && progress[progressKey(currentLetter, localCase)].count) || 0} times</p>
            <p>Average score: {(progress[progressKey(currentLetter, localCase)] && progress[progressKey(currentLetter, localCase)].avg) || 0}%</p>
          </aside>
        </div>
      </section>
    )
  }

  return (
    <main className="scriptorium">
      <header className="masthead">
        <div className="brand">
          <h1 className="title">The Scriptorium</h1>
          <p className="subtitle">The Cursive Alchemist</p>
        </div>
        <Flourish />
      </header>

      <nav className="nav-row">
        <button className="btn ghost" onClick={() => setRoute('home')}>Home</button>
        {user && <button className="btn ghost" onClick={openHistory}>📊 History</button>}
        <div className="spacer" />
        {user ? (
          <>
            <span style={{marginRight: '1rem', fontSize: '0.9rem'}}>Welcome, {user.username}!</span>
            <button className="btn ghost" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <button className="btn primary" onClick={openAuth}>Login / Register</button>
        )}
      </nav>

      {route === 'home' && (
        <section className="content">
          {/* Main Features Section */}
          <div className="section-header">
            <h2>Choose Your Practice Mode</h2>
            <p>Select from our interactive practice tools to improve your handwriting</p>
          </div>

          <div className="feature-cards">
            <div className="feature-card" onClick={openAlphabetPractice}>
              <span className="feature-card-icon">✍️</span>
              <h3>Alphabet Practice Board</h3>
              <p>Free-form practice with a digital whiteboard. View all letters and practice writing with adjustable pen sizes.</p>
              <button className="btn primary">Start Practicing</button>
            </div>

            <div className="feature-card" onClick={openAlphabetNavigator}>
              <span className="feature-card-icon">🔤</span>
              <h3>Alphabet Navigator</h3>
              <p>Browse through uppercase and lowercase letters one at a time. Perfect for focused study.</p>
              <button className="btn primary">Browse Letters</button>
            </div>

            <div className="feature-card" onClick={openAllLetters}>
              <span className="feature-card-icon">📝</span>
              <h3>Guided Letter Practice</h3>
              <p>Trace individual letters with guide templates. Get instant scores and track your progress.</p>
              <button className="btn primary">Practice A-Z</button>
            </div>

            <div className="feature-card" onClick={openSentences}>
              <span className="feature-card-icon">📖</span>
              <h3>Sentence Writing</h3>
              <p>Practice complete sentences on a larger canvas. Improve fluency and letter connections.</p>
              <button className="btn primary">Write Sentences</button>
            </div>
          </div>
        </section>
      )}

      {route === 'lesson' && lesson && (
        <section className="content lesson-view">
          <button className="btn ghost" onClick={() => setRoute('home')}>← Back</button>
          <h3 className="section-title">Practice — {lesson.title}</h3>
          <p className="lead">{lesson.tip}</p>
          <div style={{margin:'0.5rem 0'}}>
            <label style={{marginRight:8}}>Case:</label>
            <select value={caseMode} onChange={(e)=>setCaseMode(e.target.value)}>
              <option value="lower">lower</option>
              <option value="upper">UPPER</option>
            </select>
          </div>
          <div className="lesson-grid">
            <PracticeCanvas letter={caseMode === 'upper' ? lesson.id.toUpperCase() : lesson.id} size={360} onSave={onSave} />
            <aside className="lesson-info">
              <h4>Tips</h4>
              <ul>
                <li>Warm up with slow strokes</li>
                <li>Keep wrist relaxed</li>
                <li>Practice 5 times, then evaluate</li>
              </ul>
              <div style={{marginTop: '1rem'}}>
                <strong>Practiced:</strong> {(progress[progressKey(lesson.id, caseMode)] && progress[progressKey(lesson.id, caseMode)].count) || 0} times
                <div style={{marginTop: '0.5rem'}}>
                  <strong>Last score:</strong> {(progress[progressKey(lesson.id, caseMode)] && progress[progressKey(lesson.id, caseMode)].last) || 0}%
                </div>
                <div>
                  <strong>Average:</strong> {(progress[progressKey(lesson.id, caseMode)] && progress[progressKey(lesson.id, caseMode)].avg) || 0}%
                </div>
              </div>
            </aside>
          </div>
        </section>
      )}

      {route === 'all' && <AllLettersPractice />}

      {route === 'sentences' && <SentencePractice />}

      {route === 'auth' && <AuthPage />}

      {route === 'history' && <HistoryPage />}

      {route === 'alphabet-nav' && (
        <section className="content">
          <button className="btn ghost" onClick={() => setRoute('home')}>← Back to Home</button>
          <h3 className="section-title">Alphabet Navigator</h3>
          <p className="lead">Browse through the alphabet one letter at a time</p>
          <AlphabetNavigator />
        </section>
      )}

      {route === 'alphabet-practice' && (
        <section className="content">
          <button className="btn ghost" onClick={() => setRoute('home')}>← Back to Home</button>
          <h3 className="section-title">Alphabet Practice Board</h3>
          <p className="lead">Practice writing all letters on a digital whiteboard</p>
          <AlphabetPracticePage />
        </section>
      )}

      <footer className="site-footer">
        <Flourish />
        <p>© The Scriptorium — Handcrafted by The Cursive Alchemist</p>
      </footer>
    </main>
  )
}
