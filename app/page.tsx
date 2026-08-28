'use client'

import { useMemo, useState } from 'react'
import { CalendarDays, ChevronDown, ExternalLink, MapPin, Menu, Music2, Plane, Send, X } from 'lucide-react'

const events = [
  { title: 'Welcome drinks', date: 'Friday, September 18', time: '6:00 – 9:00 PM', place: 'The Garden Room', detail: 'An easy first hello over cocktails and small plates.', tone: 'sage' },
  { title: 'The ceremony', date: 'Saturday, September 19', time: '4:30 PM', place: 'Oak & Ivy Estate', detail: 'Please be seated by 4:15 PM. Outdoor ceremony, weather permitting.', tone: 'rose' },
  { title: 'Dinner & dancing', date: 'Saturday, September 19', time: '6:00 – 11:00 PM', place: 'The Glasshouse', detail: 'Dinner, toasts, cake, and a dance floor that stays open late.', tone: 'clay' },
  { title: 'Farewell brunch', date: 'Sunday, September 20', time: '10:30 AM – 1:00 PM', place: 'The Garden Room', detail: 'One more meal together before everyone heads home.', tone: 'sand' },
]

const faq = [
  ['Are children invited?', 'We love your little ones, but our wedding weekend will be adults-only apart from immediate family members.'],
  ['What should I wear?', 'Garden formal: suits and dresses welcome, with comfortable shoes for the lawn and cobblestones.'],
  ['Can I take photos?', 'Please keep phones tucked away during the ceremony. We have a wonderful photo team capturing the day.'],
  ['Is there parking?', 'Yes. Complimentary parking is available at Oak & Ivy Estate, with a shuttle running from the recommended hotels.'],
]

function Countdown() {
  const target = useMemo(() => new Date('2026-09-19T16:30:00'), [])
  const [now] = useState(() => new Date())
  const diff = Math.max(0, target.getTime() - now.getTime())
  const days = Math.floor(diff / 86400000)
  return <div className="countdown" aria-label={`${days} days until the wedding`}><span>{days}</span><small>days to go</small></div>
}

function RSVP() {
  const [name, setName] = useState('')
  const [found, setFound] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [diet, setDiet] = useState('')
  const [song, setSong] = useState('')
  const people = ['Alex Morgan', 'Jamie Morgan']
  return <section id="rsvp" className="section rsvp-section"><div className="section-head"><p className="eyebrow">Your place at the table</p><h2>Will you join us?</h2><p>Search your name to find your household and let us know about each part of the weekend.</p></div>{submitted ? <div className="confirmation"><span className="confirmation-mark">✓</span><h3>Thank you, {name || 'friend'}.</h3><p>Your RSVP is safely with us. We&apos;ll see you under the oak trees.</p><a href="#top" className="text-link">Back to the top</a></div> : <div className="rsvp-card"><label htmlFor="guest-name">Guest name</label><div className="search-row"><input id="guest-name" placeholder="First and last name" value={name} onChange={e => setName(e.target.value)} /><button className="button dark" onClick={() => setFound(Boolean(name.trim()))}>Find my invitation</button></div>{found && <div className="guest-form"><p className="form-intro">We found a household for <strong>{name}</strong>.</p>{people.map(person => <div className="person-row" key={person}><span>{person}</span><div className="pills"><button className="pill active">Joyfully accepts</button><button className="pill">Declines</button></div></div>)}<label htmlFor="diet">Dietary notes</label><input id="diet" placeholder="Allergies or preferences" value={diet} onChange={e => setDiet(e.target.value)} /><label htmlFor="song">Song request</label><div className="input-with-icon"><Music2 size={17} /><input id="song" placeholder="The song that gets you dancing" value={song} onChange={e => setSong(e.target.value)} /></div><button className="button terracotta" onClick={() => setSubmitted(true)}><Send size={16} /> Send my RSVP</button></div>}</div>}</section>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  return <main id="top"><header className="site-header"><a className="wordmark" href="#top">E + L <span>September 19, 2026</span></a><button className="menu-button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button><nav className={menuOpen ? 'nav open' : 'nav'}>{['Story', 'Schedule', 'Venue', 'RSVP', 'Registry', 'FAQ'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}</nav></header><section className="hero"><div className="hero-image" role="img" aria-label="A sunlit garden wedding table beneath an oak tree" /><div className="hero-copy"><p className="eyebrow">We&apos;re getting married</p><h1>Elizabeth <i>&</i> Leo</h1><p className="hero-date">Saturday, September 19, 2026 <span>·</span> Hudson Valley, NY</p><Countdown /><a href="#rsvp" className="button light">RSVP now <span>→</span></a></div></section><section id="story" className="section story-section"><div className="section-head"><p className="eyebrow">Our story</p><h2>It was always you.</h2><p>From a missed train in Brooklyn to a life we can&apos;t wait to keep building, here are a few favorite chapters.</p></div><div className="timeline"><div><span>2018</span><h3>A missed train</h3><p>One rainy September evening, a missed train led to a shared cab — and a first date.</p></div><div><span>2021</span><h3>Westward bound</h3><p>We found our favorite neighborhood, adopted Juniper, and made a home of our little corner of Brooklyn.</p></div><div><span>2024</span><h3>The big question</h3><p>Under the same oak tree where we&apos;ll say “I do,” Leo asked Elizabeth to make it forever.</p></div></div></section><section id="schedule" className="section schedule-section"><div className="section-head"><p className="eyebrow">The weekend</p><h2>Come for the vows,<br />stay for the dancing.</h2></div><div className="event-grid">{events.map(event => <article className={`event-card ${event.tone}`} key={event.title}><span className="event-number">0{events.indexOf(event) + 1}</span><h3>{event.title}</h3><p className="event-date">{event.date}</p><p>{event.time}<br />{event.place}</p><button className="calendar-link"><CalendarDays size={15} /> Add to calendar</button></article>)}</div></section><section id="venue" className="section venue-section"><div className="venue-photo" role="img" aria-label="The Oak and Ivy Estate gardens" /><div className="venue-copy"><p className="eyebrow">The setting</p><h2>Oak & Ivy Estate</h2><p>A 19th-century orchard and glasshouse tucked into the Hudson Valley, about 90 minutes north of New York City.</p><div className="venue-facts"><p><MapPin size={18} /><span><strong>Address</strong> 18 Orchard Lane, Hudson Valley</span></p><p><Plane size={18} /><span><strong>Getting there</strong> Shuttle service from hotel blocks</span></p></div><a className="text-link" href="https://maps.google.com" target="_blank" rel="noreferrer">Open in Google Maps <ExternalLink size={14} /></a></div></section><section id="registry" className="section registry-section"><div className="section-head"><p className="eyebrow">If you&apos;d like</p><h2>Your presence is enough.</h2><p>But if you&apos;re feeling generous, we&apos;ve gathered a few things for the home we&apos;re making together.</p></div><div className="registry-grid"><a href="#rsvp" className="registry-card"><span>01</span><h3>Our home fund</h3><p>Help us fill our first home with the pieces we&apos;ll keep forever.</p><strong>View fund →</strong></a><a href="https://www.zola.com" target="_blank" rel="noreferrer" className="registry-card"><span>02</span><h3>Zola registry</h3><p>Kitchen, garden, and everyday things we love.</p><strong>Visit Zola →</strong></a><a href="https://www.amazon.com" target="_blank" rel="noreferrer" className="registry-card"><span>03</span><h3>Amazon list</h3><p>A handful of practical favorites for our next chapter.</p><strong>Visit Amazon →</strong></a></div></section><RSVP /><section id="faq" className="section faq-section"><div className="section-head"><p className="eyebrow">Good to know</p><h2>Questions, answered.</h2></div><div className="faq-list">{faq.map(([question, answer], index) => <div className="faq-item" key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{question}</span><ChevronDown className={openFaq === index ? 'rotate' : ''} /></button>{openFaq === index && <p>{answer}</p>}</div>)}</div></section><footer><a className="wordmark" href="#top">E + L <span>With love, always.</span></a><p>Made for our favorite people.</p></footer></main>
}

export default App
