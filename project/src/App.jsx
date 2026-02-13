import { useState, useEffect } from 'react'
import './App.css'
import Login from './pages/Login'
import Signup from './pages/Signup'

const SLIDES = {
  home: 0,
  features: 1,
  howItWorks: 2,
  testimonials: 3,
  contact: 4,
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [view, setView] = useState('home') // 'home' | 'login' | 'signup'

  useEffect(() => {
    if (view === 'home') {
      document.documentElement.classList.add('carousel-mode-active')
      document.body.classList.add('carousel-mode-active')
    } else {
      document.documentElement.classList.remove('carousel-mode-active')
      document.body.classList.remove('carousel-mode-active')
    }
    return () => {
      document.documentElement.classList.remove('carousel-mode-active')
      document.body.classList.remove('carousel-mode-active')
    }
  }, [view])

  const goToSlide = (index) => {
    setActiveSlide(index)
    setMenuOpen(false)
  }

  const features = [
    { icon: '🌾', title: 'AI Crop Advisory', desc: 'Get personalized crop recommendations based on soil, season, and market demand.', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400' },
    { icon: '🌤️', title: 'Smart Weather Alerts', desc: 'Real-time weather predictions and farming advisories to protect your harvest.', img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400' },
    { icon: '📊', title: 'Market Price Trends', desc: 'Know when to sell. AI-powered market analysis for better pricing decisions.', img: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400' },
    { icon: '🐛', title: 'Pest & Disease Detection', desc: 'Upload crop photos and get instant pest identification and treatment suggestions.', img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400' },
  ]

  const steps = [
    { num: '01', title: 'Register', text: 'Create your free farmer account in minutes' },
    { num: '02', title: 'Connect', text: 'Add your location, crops, and farm details' },
    { num: '03', title: 'Get Insights', text: 'Receive AI-powered advisories daily' },
  ]

  const testimonials = [
    { name: 'Rajesh Kumar', location: 'Punjab', quote: 'Yield increased by 35% after following the AI recommendations. This is a game-changer!', rating: 5 },
    { name: 'Sunita Devi', location: 'Uttar Pradesh', quote: 'The pest detection saved my entire tomato crop. I recommend this to every farmer.', rating: 5 },
  ]

  const isAuthView = view === 'login' || view === 'signup'

  return (
    <div className={`farmer-advisory ${view === 'home' ? 'carousel-mode' : ''}`}>
      {/* Animated background orbs - only on home */}
      {view === 'home' && (
        <>
          {/* Indian farming theme - background image */}
          <div className="bg-farming-theme" aria-hidden="true" />
          <div className="animated-bg-orbs" aria-hidden="true">
            <div className="orb orb-1" />
            <div className="orb orb-2" />
            <div className="orb orb-3" />
            <div className="orb orb-4" />
          </div>
          <div className="particles">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="particle" style={{ '--i': i }}>🌱</div>
            ))}
          </div>
        </>
      )}

      {/* Navigation */}
      <nav className="navbar scrolled">
        <div className="container nav-inner">
          <button
            onClick={() => isAuthView ? setView('home') : goToSlide(SLIDES.home)}
            className="logo"
          >
            <span className="logo-icon">🌾</span>
            GenFarm
          </button>
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? 'menu-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span><span></span><span></span>
          </button>
          {menuOpen && (
            <div
              className="nav-backdrop"
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
            />
          )}
          <ul className={`nav-menu ${menuOpen ? 'open' : ''}`}>
            {isAuthView ? (
              <>
                <li><button type="button" onClick={() => { setView('home'); setMenuOpen(false); }}>Back to Home</button></li>
                <li><button type="button" onClick={() => { setView(view === 'login' ? 'signup' : 'login'); setMenuOpen(false); }} className="btn-nav btn-animated">{view === 'login' ? 'Sign up' : 'Sign in'}</button></li>
              </>
            ) : (
              <>
                <li><button type="button" onClick={() => goToSlide(SLIDES.home)} className={activeSlide === SLIDES.home ? 'active' : ''}>Home</button></li>
                <li><button type="button" onClick={() => goToSlide(SLIDES.features)} className={activeSlide === SLIDES.features ? 'active' : ''}>Features</button></li>
                <li><button type="button" onClick={() => goToSlide(SLIDES.howItWorks)} className={activeSlide === SLIDES.howItWorks ? 'active' : ''}>How it Works</button></li>
                <li><button type="button" onClick={() => goToSlide(SLIDES.testimonials)} className={activeSlide === SLIDES.testimonials ? 'active' : ''}>Testimonials</button></li>
                <li><button type="button" onClick={() => { setView('signup'); setMenuOpen(false); }} className="btn-nav btn-animated">Get Started</button></li>
                <li><button type="button" onClick={() => { setView('login'); setMenuOpen(false); }}>Login</button></li>
                <li><button type="button" onClick={() => { setView('signup'); setMenuOpen(false); }}>Sign up</button></li>
              </>
            )}
          </ul>
        </div>
      </nav>

      {/* Auth pages */}
      {view === 'login' && <Login onBack={() => setView('home')} onSwitchToSignup={() => setView('signup')} onSuccess={() => setView('home')} />}
      {view === 'signup' && <Signup onBack={() => setView('home')} onSwitchToLogin={() => setView('login')} onSuccess={() => setView('home')} />}

      {view === 'home' && (
      <>
      {/* Carousel container */}
      <div className="carousel-container">
        <div
          className="carousel-track"
          style={{ transform: `translate3d(-${activeSlide * 100}vw, 0, 0)` }}
        >
          {/* Slide 1: Hero */}
          <section className={`carousel-slide hero-slide slide-enter ${activeSlide === 0 ? 'active' : ''}`}>
            <div className="hero-bg">
              <div className="hero-gradient"></div>
              <div className="hero-pattern"></div>
            </div>
            <div className="container hero-content">
              <span className="hero-badge animate-float">🤖 AI-Powered</span>
              <h1 className="hero-title">
                Smarter Farming,<br />
                <span className="highlight">Better Harvests</span>
              </h1>
              <p className="hero-subtitle">
                India's first AI-powered advisory system for farmers. Get crop advice, weather alerts,
                market prices, and pest detection—all in your pocket.
              </p>
              <div className="hero-cta">
                <button onClick={() => setView('signup')} className="btn-primary btn-animated">
                  Start Free Trial
                  <span className="btn-arrow">→</span>
                </button>
                <button onClick={() => goToSlide(SLIDES.features)} className="btn-outline btn-animated">See Features</button>
              </div>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-num">50K+</span>
                  <span className="stat-label">Farmers</span>
                </div>
                <div className="stat">
                  <span className="stat-num">12M+</span>
                  <span className="stat-label">Acres Covered</span>
                </div>
                <div className="stat">
                  <span className="stat-num">95%</span>
                  <span className="stat-label">Satisfaction</span>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <img
                src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500"
                alt="Farmer in field with smartphone"
                className="hero-image img-3d-hover"
              />
              <div className="phone-mockup animate-float-slow">
                <div className="phone-screen">
                  <div className="mock-content">
                    <div className="mock-header">Today's Advisory</div>
                    <div className="mock-card">
                      <span>🌾</span>
                      <div>
                        <strong>Wheat - Ready for Harvest</strong>
                        <p>Optimal window: Nov 15–22</p>
                      </div>
                    </div>
                    <div className="mock-card">
                      <span>🌤️</span>
                      <div>
                        <strong>Rain Expected</strong>
                        <p>Plan irrigation accordingly</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Slide 2: Features */}
          <section className={`carousel-slide features-slide slide-enter ${activeSlide === 1 ? 'active' : ''}`}>
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Features</span>
                <h2 className="section-title">Everything You Need to Farm Smarter</h2>
                <p className="section-desc">AI-driven insights tailored for Indian farmers</p>
              </div>
              <div className="feature-grid">
                {features.map((f, i) => (
                  <article key={i} className="feature-card card-3d" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="feature-image-wrap">
                      <img src={f.img} alt={f.title} className="feature-image" />
                    </div>
                    <div className="feature-icon">{f.icon}</div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Slide 3: How it Works */}
          <section className={`carousel-slide how-slide slide-enter ${activeSlide === 2 ? 'active' : ''}`}>
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Simple Process</span>
                <h2 className="section-title">Get Started in 3 Steps</h2>
              </div>
              <div className="steps">
                {steps.map((s, i) => (
                  <div key={i} className="step step-bounce" style={{ animationDelay: `${i * 0.15}s` }}>
                    <div className="step-num">{s.num}</div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Slide 4: Testimonials */}
          <section className={`carousel-slide testimonials-slide slide-enter ${activeSlide === 3 ? 'active' : ''}`}>
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Success Stories</span>
                <h2 className="section-title">Farmers Who Trust FarmAI</h2>
              </div>
              <div className="testimonial-grid">
                {testimonials.map((t, i) => (
                  <blockquote key={i} className="testimonial-card card-3d" style={{ animationDelay: `${i * 0.15}s` }}>
                    <div className="stars">{'★'.repeat(t.rating)}</div>
                    <p>"{t.quote}"</p>
                    <footer>
                      <strong>{t.name}</strong>
                      <span>{t.location}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          {/* Slide 5: CTA */}
          <section className={`carousel-slide cta-slide slide-enter ${activeSlide === 4 ? 'active' : ''}`}>
            <div className="cta-bg"></div>
            <div className="container cta-content">
              <h2>Ready to Transform Your Farming?</h2>
              <p>Join 50,000+ farmers already using AI to grow smarter.</p>
              <form className="cta-form" onSubmit={(e) => { e.preventDefault(); setView('signup'); }}>
                <input type="tel" placeholder="Enter your mobile number" required />
                <button type="submit" className="btn-primary btn-animated">Get Started Free</button>
              </form>
              <span className="cta-note">No credit card required · Available in Hindi & English</span>
            </div>
          </section>
        </div>
      </div>

      {/* Carousel dots */}
      <div className="carousel-dots">
        {[0, 1, 2, 3, 4].map((i) => (
          <button
            key={i}
            className={`carousel-dot ${activeSlide === i ? 'active' : ''}`}
            onClick={() => goToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
      </>
      )}
    </div>
  )
}

export default App
