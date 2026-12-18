import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/common/Icon'

import {useResource,asset} from '../../api/client'
const fallback = [
  'https://images.unsplash.com/photo-1576091358783-a212ec293ff3?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1652376252883-1e3ebe136844?auto=format&fit=crop&w=1800&q=85',
  'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1800&q=85',
]

function HeroBanner({ onBrowse }) {
  const banners=useResource('/banners')
  const slides=banners.data?.length?banners.data.map(b=>asset(b.imageUrl)):fallback
  const [activeSlide, setActiveSlide] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event) => {
      if (event.matches) setPlaying(false)
    }
    preference.addEventListener('change', handleChange)
    return () => preference.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!playing) return undefined
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 6000)
    return () => window.clearInterval(timer)
  }, [playing,slides.length])

  function showSlide(index) {
    setActiveSlide(index)
    setPlaying(false)
  }

  const current=banners.data?.[activeSlide%slides.length]
  const target=/^\/[a-zA-Z0-9]/.test(current?.link)?current.link:'/catalogue'
  return <section className="hero"  aria-label="Featured healthcare information">
    {slides.map((image, index) => <div key={image} className={`hero-image ${index === activeSlide%slides.length ? 'hero-image-active' : ''}`} style={{ backgroundImage: `url("${image}")` }} aria-hidden="true" />)}
    <div className="hero-overlay" />
    <div className="container hero-content">
      <div className="eyebrow hero-eyebrow"><span /> {current?.title||'YOUR PARTNER IN HEALTH & WELLNESS'}</div>
      <h1>Healthier Africa.<br /><em>Brighter tomorrow.</em></h1>
      <p>Trusted pharmaceutical and medical supply, supporting healthier lives and stronger healthcare across Africa.</p>
      <div className="hero-buttons"><Link className="button button-lime" to={target} onClick={onBrowse}>Browse catalogue <Icon name="arrow" size={18} /></Link><Link className="button button-outline" to="/services/wholesale#enquiry">Request wholesale quote <Icon name="arrow" size={18} /></Link></div>
      <div className="hero-note"><span className="hero-note-icon"><Icon name="shield" size={19} /></span><span>Care you can count on.<br /><strong>For every stage of life.</strong></span></div>
    </div>
    <div className="hero-aside" aria-hidden="true">
      <span className="hero-aside-icon"><Icon name="leaf" size={22} /></span>
      <span><small>ROOTED IN CARE</small><strong>Better health starts<br />with everyday care.</strong></span>
    </div>
    <div className="hero-controls" aria-label="Banner controls">
      {slides.map((image, index) => <button key={image} className={index === activeSlide%slides.length ? 'active' : ''} type="button" onClick={() => showSlide(index)} aria-label={`Show banner image ${index + 1}`} aria-pressed={index === activeSlide%slides.length}>{String(index + 1).padStart(2, '0')}</button>)}
      <button className="hero-play" type="button" onClick={() => setPlaying((current) => !current)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>{playing ? 'Ⅱ' : '▶'}</button>
    </div>
  </section>
}

export default HeroBanner
