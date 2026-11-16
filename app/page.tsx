'use client'

import { useEffect, useState } from 'react'
import { events, sermons, initialPrayers, type EventItem } from './data'

const PAGES = ['home', 'about', 'events', 'sermons', 'prayer', 'give', 'visit'] as const
type PageId = (typeof PAGES)[number]

function isPage(v: string): v is PageId {
  return (PAGES as readonly string[]).includes(v)
}

function EventRow({ e }: { e: EventItem }) {
  return (
    <div className="item">
      <div className="date">
        {e.month}
        <b>{e.day}</b>
      </div>
      <div>
        <h3>{e.title}</h3>
        <p>{e.detail}</p>
      </div>
    </div>
  )
}

function Band({ title }: { title: string }) {
  return (
    <div className="band">
      <h1>{title}</h1>
    </div>
  )
}

export default function Page() {
  const [page, setPage] = useState<PageId>('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDd, setOpenDd] = useState<string | null>(null)
  const [prayers, setPrayers] = useState<string[]>(initialPrayers)
  const [name, setName] = useState('')
  const [request, setRequest] = useState('')
  const [visibility, setVisibility] = useState<'p' | 'c'>('p')
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    const route = () => {
      const h = window.location.hash.slice(1)
      setPage(isPage(h) ? h : 'home')
      setMenuOpen(false)
      setOpenDd(null)
      window.scrollTo(0, 0)
    }
    route()
    window.addEventListener('hashchange', route)
    return () => window.removeEventListener('hashchange', route)
  }, [])

  const toggleDd = (id: string) => setOpenDd((cur) => (cur === id ? null : id))
  const cur = (id: PageId) => (page === id ? 'page' : undefined)

  const sendPrayer = () => {
    const text = request.trim()
    if (!text) {
      setMessage('Write your request first, then select Send request.')
      return
    }
    if (visibility === 'c') setPrayers((p) => [text, ...p])
    setMessage('Request sent. We are praying with you.')
    setRequest('')
    setName('')
  }

  return (
    <>
      <header>
        <div id="scrim" className={menuOpen ? 'show' : ''} onClick={() => setMenuOpen(false)} />
        <div className="bar">
          <a className="brand" href="#home">
            <img alt="" src="/logo.jpg" />
            <div>
              <b>AFRICA INLAND CHURCH</b>
              <span>FELLOWSHIP ITEN</span>
            </div>
          </a>
          <button id="menu" aria-expanded={menuOpen} aria-controls="nav" onClick={() => setMenuOpen((o) => !o)}>
            Menu
          </button>
          <nav id="nav" aria-label="Main" className={menuOpen ? 'show' : ''}>
            <button id="xbtn" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              &times;
            </button>
            <ul>
              <li><a href="#home" aria-current={cur('home')}>Home</a></li>
              <li className={'dd' + (openDd === 'about' ? ' open' : '')}>
                <button type="button" aria-haspopup="true" onClick={() => toggleDd('about')}>About us &#9662;</button>
                <div className="sub">
                  <a href="#about">Our story</a>
                  <a href="#visit">Visit us</a>
                </div>
              </li>
              <li><a href="#events" aria-current={cur('events')}>Events</a></li>
              <li><a href="#sermons" aria-current={cur('sermons')}>Sermons</a></li>
              <li className={'dd' + (openDd === 'connect' ? ' open' : '')}>
                <button type="button" aria-haspopup="true" onClick={() => toggleDd('connect')}>Connect &#9662;</button>
                <div className="sub">
                  <a href="#prayer">Prayer requests</a>
                  <a href="#visit">Contact</a>
                </div>
              </li>
              <li><a href="#give" aria-current={cur('give')}>Give</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {page === 'home' && (
          <section className="on">
            <div className="hero">
              <div>
                <p className="w">WELCOME TO</p>
                <h1>AFRICA INLAND CHURCH</h1>
                <p className="s">
                  Fellowship Iten
                  <br />
                  Worship with us Sundays at 9:00 AM
                </p>
                <div className="btns">
                  <a className="btn" href="#visit">Visit Us</a>
                  <a className="btn o" href="#about">About Us</a>
                </div>
              </div>
            </div>
            <div className="tri">
              <div><b>Sunday worship</b>9:00 AM</div>
              <div><b>Sunday school</b>8:00 AM</div>
              <div><b>Midweek prayer</b>Wednesday, 5:30 PM</div>
            </div>
            <div className="wrap">
              <h2>Coming up</h2>
              {events.slice(0, 3).map((e) => <EventRow key={e.title} e={e} />)}
            </div>
          </section>
        )}

        {page === 'about' && (
          <section className="on">
            <Band title="Our story" />
            <div className="wrap">
              <p className="lead">We are a family of believers in Iten, worshipping Christ together and serving our community.</p>
              <p>Add your church’s history, beliefs and leadership here.</p>
            </div>
          </section>
        )}

        {page === 'events' && (
          <section className="on">
            <Band title="Events" />
            <div className="wrap">{events.map((e) => <EventRow key={e.title} e={e} />)}</div>
          </section>
        )}

        {page === 'sermons' && (
          <section className="on">
            <Band title="Sermons" />
            <div className="wrap">
              {sermons.map((s) => (
                <div className="item" key={s.title}>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.date} · {s.passage}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === 'prayer' && (
          <section className="on">
            <Band title="Prayer requests" />
            <div className="wrap">
              <p className="lead">Share a need. Our prayer team will lift it up.</p>
              <form onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="pn">Your name (optional)</label>
                <input id="pn" value={name} onChange={(e) => setName(e.target.value)} />
                <label htmlFor="pt">Your request</label>
                <textarea id="pt" rows={4} value={request} onChange={(e) => setRequest(e.target.value)} />
                <label htmlFor="pv">Who can see it?</label>
                <select id="pv" value={visibility} onChange={(e) => setVisibility(e.target.value as 'p' | 'c')}>
                  <option value="p">Prayer team only</option>
                  <option value="c">Share with the congregation</option>
                </select>
                <button type="button" onClick={sendPrayer}>Send request</button>
              </form>
              {message && <div className="ok" role="status">{message}</div>}
              <h2>Prayer wall</h2>
              <ul className="pw">
                {prayers.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          </section>
        )}

        {page === 'give' && (
          <section className="on">
            <Band title="Give" />
            <div className="wrap">
              <p className="lead">Your offerings support worship, outreach and those in need in our community.</p>
              <div className="times">
                <div><b>M-Pesa Paybill</b><span>000000</span></div>
                <div><b>Account</b><span>Your name + Offering / Tithe / Building</span></div>
              </div>
              <p style={{ color: 'var(--mut)', fontSize: '.95rem' }}>
                Placeholder numbers: replace with the church’s official details.
              </p>
            </div>
          </section>
        )}

        {page === 'visit' && (
          <section className="on">
            <Band title="Visit us" />
            <div className="wrap">
              <p className="lead">Africa Inland Church Fellowship, Iten, Elgeyo Marakwet County, Kenya.</p>
              <div className="times">
                <div><b>Phone</b><span>+254 700 000 000</span></div>
                <div><b>Email</b><span>info@example.org</span></div>
              </div>
              <p>First time? Arrive a little early and a greeter will help you find a seat and Sunday school for the children.</p>
            </div>
          </section>
        )}
      </main>

      <footer>© Africa Inland Church Fellowship Iten</footer>
    </>
  )
}
