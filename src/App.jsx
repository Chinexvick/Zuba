import React, { useEffect, useRef, useState } from 'react'
import { Logo, Bag } from './components/Art'

const HERO_VIDEO = '/assets/hero.mp4' // drop a clip here; hero falls back to the animated scene if absent

const candles = [
  { img: 'c-jar', name: 'Noir Signature Jar', note: 'Fig leaf · cedar · smoked musk', price: '$72' },
  { img: 'c-sphere', name: 'Golden Orb', note: 'Vanilla bean · honey · saffron', price: '$84' },
  { img: 'c-tiered', name: 'Rose Cascade', note: 'Damask rose · peony · white tea', price: '$96' },
  { img: 'c-heart', name: 'Amour Heart', note: 'Strawberry champagne · jasmine', price: '$62' },
  { img: 'c-pillar', name: 'Midnight Taper', note: 'Sandalwood · violet · tonka', price: '$54' },
  { img: 'candles', name: 'The Velvet Collection', note: 'Twist · orb · heart · cake — set of 4', price: '$210' },
]

const soaps = [
  { img: 's-grape', name: 'Wild Grape', note: 'Concord grape · shea butter' },
  { img: 's-strawberry', name: 'Strawberry Kiss', note: 'Crushed berries · rose clay' },
  { img: 's-orange', name: 'Golden Orange', note: 'Blood orange · turmeric glow' },
  { img: 's-lemon', name: 'Lemon Sorbet', note: 'Lemon zest · coconut milk' },
  { img: 's-watermelon', name: 'Melon Splash', note: 'Watermelon · cucumber · mint' },
  { img: 's-apple', name: 'Candy Apple', note: 'Green apple · vanilla caramel' },
]

const bags = [
  ['#ffffff', '#ffffff'], ['#ff8fb8', '#ff5c9a'], ['#c8102e', '#8a0a1f'], ['#16121c', '#ffc94a', true],
  ['#f6e7a2', '#fff3c4'], ['#a8683a', '#d99a5b'], ['#17bdb0', '#8fe4f0'],
]

const reviews = [
  ['“I lit the Golden Orb and my whole flat smelled like a five-star spa. I’ve already reordered twice.”', 'Amara O.', 'Lagos'],
  ['“The grape soap is almost too pretty to wash with. My guests keep asking where I got it.”', 'Sofia M.', 'London'],
  ['“Gifted the bag set to my sister — she cried, then lit every candle. Pure joy.”', 'Chidinma E.', 'Abuja'],
]

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 })
    const scan = () => document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el))
    scan()
    const t = setTimeout(scan, 400)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [])
}

function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const links = [['Candles', '#candles'], ['Fruit Soaps', '#soaps'], ['Our Story', '#story'], ['Gifting', '#gifting'], ['Love Notes', '#love']]
  return (
    <header className={`hdr ${solid ? 'solid' : ''}`}>
      <a href="#top" className="brand"><Logo /><span><b>GLOW THEORY</b><i>Candles • Lifestyle • More</i></span></a>
      <nav className={open ? 'open' : ''}>
        {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a href="#shop" className="btn btn-gold sm" onClick={() => setOpen(false)}>Shop Now</a>
      </nav>
      <button className={`burger ${open ? 'x' : ''}`} aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /><span /></button>
    </header>
  )
}

const slides = ['duo', 'soaps', 'candles']

function Hero() {
  const [video, setVideo] = useState(true)
  const [k, setK] = useState(0)
  useEffect(() => { const t = setInterval(() => setK((v) => (v + 1) % slides.length), 6000); return () => clearInterval(t) }, [])
  return (
    <section className="hero" id="top">
      <div className="hero-slides" aria-hidden="true">
        {slides.map((s, i) => <div key={s} className={`slide ${i === k ? 'on' : ''}`} style={{ backgroundImage: `url(/assets/${s}.jpg)` }} />)}
      </div>
      {video && <video className="hero-video" src={HERO_VIDEO} autoPlay muted loop playsInline onError={() => setVideo(false)} />}
      <div className="hero-shade" />
      <div className="sparks" aria-hidden="true">{Array.from({ length: 26 }).map((_, i) => <span key={i} style={{ left: `${(i * 41) % 100}%`, animationDelay: `${(i % 9) * 0.8}s`, animationDuration: `${8 + (i % 6) * 2}s` }} />)}</div>
      <div className="hero-copy">
        <span className="kicker fade">LUXURY CANDLES &amp; FRUIT SOAPS</span>
        <h1 className="fade d1">Glow<br /><em>Theory</em></h1>
        <p className="fade d2">Big, sculpted luxury candles and fruit-shaped soaps so pretty you’ll smile every time you wash. Candles • Lifestyle • More.</p>
        <div className="cta fade d3">
          <a href="#candles" className="btn btn-gold">Shop Candles</a>
          <a href="#soaps" className="btn btn-ghost">Meet the Fruit Soaps</a>
        </div>
      </div>
      <div className="hero-dots">{slides.map((s, i) => <button key={s} aria-label={`Slide ${i + 1}`} className={i === k ? 'on' : ''} onClick={() => setK(i)} />)}</div>
      <a href="#marquee" className="scroll-cue">SCROLL</a>
    </section>
  )
}

const Marquee = () => (
  <div className="marquee" id="marquee" aria-hidden="true">
    <div>{Array.from({ length: 2 }).map((_, k) => <span key={k}>{['Hand-poured', 'Fruit-shaped soaps', 'Luxury scents', 'Gift ready', 'Candles • Lifestyle • More', 'Clean burn'].map((t) => <b key={t}>✦ {t}</b>)}</span>)}</div>
  </div>
)

const Head = ({ kicker, title, sub }) => (
  <div className="sec-head rv"><span className="kicker">{kicker}</span><h2>{title}</h2>{sub && <p>{sub}</p>}</div>
)

function Candles() {
  return (
    <section className="sec" id="candles" style={{ '--bgx': 'radial-gradient(60% 50% at 50% 0%, rgba(106,59,209,.35), transparent)' }}>
      <Head kicker="THE CANDLE ATELIER" title="Big, bold, beautifully sculpted" sub="Six signature shapes, each hand-poured in soy-coconut wax with up to 90 hours of slow, golden light." />
      <div className="grid candles">
        {candles.map((c, i) => (
          <article key={c.name} className="card candle rv" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
            <div className="pic"><img src={`/assets/${c.img}.jpg`} alt={c.name} loading="lazy" /></div>
            <h3>{c.name}</h3><p>{c.note}</p>
            <div className="row"><b>{c.price}</b><button className="btn btn-line sm">Add to bag</button></div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Soaps() {
  return (
    <section className="sec soaps" id="soaps">
      <Head kicker="FRUIT-SHAPED SOAPS" title="Too pretty to wash with" sub="Glycerin soaps sculpted into grapes, berries, citrus and melon — each one scented, creamy and gloriously gift-able." />
      <div className="grid soap-grid">
        {soaps.map((s, i) => (
          <article key={s.name} className="card soap rv" style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
            <div className="pic sq"><img src={`/assets/${s.img}.jpg`} alt={`${s.name} fruit-shaped soap`} loading="lazy" /></div>
            <h3>{s.name}</h3><p>{s.note}</p>
            <div className="row"><b>$14</b><button className="btn btn-line sm">Add to bag</button></div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Story() {
  return (
    <section className="sec story" id="story">
      <div className="story-grid">
        <div className="collage rv">
          <img src="/assets/c-jar.jpg" alt="Luxury Glow Theory candle with gold lid" className="c1" loading="lazy" />
          <img src="/assets/macro.jpg" alt="Fruit-shaped soaps with soap bubbles" className="c2" loading="lazy" />
          <img src="/assets/candles.jpg" alt="Sculpted luxury candles glowing in the dark" className="c3" loading="lazy" />
        </div>
        <div className="story-copy rv">
          <span className="kicker">THE GLOW THEORY</span>
          <h2>Light it. Wash with it. Fall in love with it.</h2>
          <p>Our theory is simple: small luxuries change how a day feels. A candle that turns your evening golden. A soap shaped like a ripe grape that makes you smile at the sink.</p>
          <ul className="perks">
            <li><b>90h</b><span>slow, clean burn</span></li>
            <li><b>100%</b><span>hand-poured &amp; hand-shaped</span></li>
            <li><b>40+</b><span>luxury scent notes</span></li>
          </ul>
          <a href="#gifting" className="btn btn-gold">Explore gifting</a>
        </div>
      </div>
    </section>
  )
}

function Gifting() {
  return (
    <section className="sec gifting" id="gifting">
      <Head kicker="WRAPPED IN GOLD" title="Every order arrives gift-ready" sub="Our signature bags come in seven colours with satin ribbon handles and the gold GT monogram." />
      <div className="bags rv">{bags.map(([c, r, d], i) => <Bag key={i} color={c} ribbon={r} dark={d} />)}</div>
      <div className="pack-photo rv"><img src="/assets/packaging.jpg" alt="Glow Theory gift bags in white, pink, red, black, yellow, brown and teal" loading="lazy" /></div>
    </section>
  )
}

function Love() {
  return (
    <section className="sec love" id="love">
      <div className="love-grid">
        <div className="love-photo rv"><img src="/assets/woman.jpg" alt="Happy woman holding grape and strawberry soaps" loading="lazy" /><span>Join 12,000+ happy glow-getters</span></div>
        <div className="love-copy">
          <Head kicker="LOVE NOTES" title="Happy women, glowing homes" />
          {reviews.map(([q, n, c], i) => (
            <blockquote key={n} className="rv" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="stars">★★★★★</div><p>{q}</p><footer>— {n}, {c}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

function Shop() {
  const [ok, setOk] = useState(false)
  return (
    <section className="sec shop" id="shop">
      <div className="shop-card rv">
        <Logo size={64} />
        <h2>Get 15% off your first glow</h2>
        <p>Join the Glow Theory circle for early drops, new fruit-soap shapes and gifting ideas.</p>
        {ok ? <div className="thanks">✦ Welcome to the glow! Check your inbox.</div> : (
          <form onSubmit={(e) => { e.preventDefault(); setOk(true) }}>
            <input type="email" required placeholder="Your email address" aria-label="Email" />
            <button className="btn btn-gold">Join &amp; Save 15%</button>
          </form>
        )}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-top">
        <div className="brand big"><Logo size={56} /><span><b>GLOW THEORY</b><i>Candles • Lifestyle • More</i></span></div>
        <div className="cols">
          <div><h4>Shop</h4><a href="#candles">Candles</a><a href="#soaps">Fruit Soaps</a><a href="#gifting">Gift Bags</a></div>
          <div><h4>Brand</h4><a href="#story">Our Story</a><a href="#love">Love Notes</a><a href="#shop">Newsletter</a></div>
        </div>
      </div>
      <div className="ftr-bot">© {new Date().getFullYear()} Glow Theory. All rights reserved.</div>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero /><Marquee /><Candles /><Soaps /><Story /><Gifting /><Love /><Shop />
      </main>
      <Footer />
    </>
  )
}
