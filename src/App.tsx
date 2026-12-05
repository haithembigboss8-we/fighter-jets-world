
import { useState } from 'react'
import './App.css'

const aircraft = [
  { name: 'F-22 Raptor', country: 'United States', type: 'Stealth Fighter', icon: '✈️' },
  { name: 'F-35 Lightning II', country: 'United States', type: 'Multirole Fighter', icon: '🛩️' },
  { name: 'Dassault Rafale', country: 'France', type: 'Multirole Fighter', icon: '✈️' },
  { name: 'Su-57 Felon', country: 'Russia', type: 'Stealth Fighter', icon: '🛩️' },
  { name: 'F-16 Fighting Falcon', country: 'United States', type: 'Fighter Aircraft', icon: '✈️' },
  { name: 'B-2 Spirit', country: 'United States', type: 'Stealth Bomber', icon: '🛫' },
  { name: 'F-117 Nighthawk', country: 'United States', type: 'Stealth Aircraft', icon: '✈️' },
]

function App() {
  const [selected, setSelected] = useState(aircraft[0])
  const [mode, setMode] = useState('Free Flight')
  const [started, setStarted] = useState(false)

  return (
    <main style={{ minHeight: '100vh', background: '#f5f7fa', color: '#142238', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ background: 'white', borderBottom: '1px solid #e5eaf0', padding: '18px 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <h2 style={{ margin: 0, letterSpacing: 1 }}>✈ FIGHTER JETS <span style={{ color: '#2878d0' }}>WORLD</span></h2>
        <nav style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
          <a href="#fleet">Aircraft</a>
          <a href="#bases">Airbases</a>
          <a href="#modes">Game modes</a>
        </nav>
        <span style={{ color: '#2878d0', fontWeight: 'bold' }}>ONLINE WORLD</span>
      </header>

      <section style={{ padding: '65px 7%', background: 'linear-gradient(120deg, #ffffff, #eaf3ff)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 35 }}>
        <div style={{ flex: '1 1 320px' }}>
          <p style={{ color: '#2878d0', fontWeight: 'bold', letterSpacing: 3 }}>THE NEXT GENERATION OF FLIGHT</p>
          <h1 style={{ fontSize: 'clamp(38px, 6vw, 68px)', lineHeight: 1.05, margin: '15px 0' }}>TAKE THE<br />SKIES.</h1>
          <p style={{ color: '#617187', fontSize: 18, lineHeight: 1.7 }}>Discover aircraft from around the world. Explore airbases, fly over oceans and experience a new aviation world.</p>
          <button onClick={() => document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' })} style={{ background: '#2878d0', color: 'white', border: 0, borderRadius: 8, padding: '15px 28px', fontSize: 16, fontWeight: 'bold', cursor: 'pointer' }}>EXPLORE AIRCRAFT →</button>
        </div>
        <div style={{ flex: '1 1 280px', minHeight: 250, borderRadius: 20, background: 'linear-gradient(145deg, #dcecff, #a8c9ed)', display: 'grid', placeItems: 'center', fontSize: 110 }}>🛩️</div>
      </section>

      <section id="fleet" style={{ padding: '55px 5%' }}>
        <p style={{ color: '#2878d0', fontWeight: 'bold', letterSpacing: 2 }}>AIRCRAFT COLLECTION</p>
        <h2 style={{ fontSize: 32 }}>Choose your aircraft</h2>
        <p style={{ color: '#68778a' }}>Select an aircraft to see it in your flight profile.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18, marginTop: 28 }}>
          {aircraft.map((plane) => (
            <button key={plane.name} onClick={() => { setSelected(plane); setStarted(false) }} style={{ textAlign: 'left', padding: 20, background: selected.name === plane.name ? '#eaf3ff' : 'white', border: selected.name === plane.name ? '2px solid #2878d0' : '1px solid #e2e8f0', borderRadius: 14, cursor: 'pointer', color: '#142238' }}>
              <div style={{ fontSize: 42, marginBottom: 15 }}>{plane.icon}</div>
              <strong style={{ fontSize: 18 }}>{plane.name}</strong>
              <p style={{ color: '#68778a', marginBottom: 4 }}>{plane.country}</p>
              <small style={{ color: '#2878d0' }}>{plane.type}</small>
            </button>
          ))}
        </div>
      </section>

      <section id="bases" style={{ padding: '45px 5%', background: 'white' }}>
        <p style={{ color: '#2878d0', fontWeight: 'bold', letterSpacing: 2 }}>WORLD LOCATIONS</p>
        <h2 style={{ fontSize: 32 }}>Explore the world</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 18 }}>
          {['Land Airbases 🛫', 'Aircraft Carriers ⚓', 'Desert Airports 🏜️', 'Mountain Bases ⛰️'].map((place) => (
            <div key={place} style={{ padding: 25, background: '#f5f7fa', borderRadius: 12, fontWeight: 'bold', fontSize: 19 }}>{place}<p style={{ color: '#68778a', fontSize: 13, fontWeight: 'normal' }}>Location coming soon</p></div>
          ))}
        </div>
      </section>

      <section id="modes" style={{ padding: '55px 5%' }}>
        <p style={{ color: '#2878d0', fontWeight: 'bold', letterSpacing: 2 }}>YOUR EXPERIENCE</p>
        <h2 style={{ fontSize: 32 }}>Choose your game mode</h2>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '25px 0' }}>
          {['Free Flight', 'Solo Missions', 'Play with Friends'].map((item) => (
            <button key={item} onClick={() => setMode(item)} style={{ padding: '14px 20px', borderRadius: 9, border: mode === item ? '2px solid #2878d0' : '1px solid #dce2ea', background: mode === item ? '#eaf3ff' : 'white', color: '#142238', cursor: 'pointer' }}>{item}</button>
          ))}
        </div>
        <div style={{ background: 'white', padding: 25, borderRadius: 14, border: '1px solid #e2e8f0' }}>
          <p style={{ color: '#68778a' }}>SELECTED AIRCRAFT</p>
          <h2>{selected.name}</h2>
          <p>{selected.country} · {selected.type}</p>
          <p>Selected mode: <strong>{mode}</strong></p>
          <button onClick={() => setStarted(true)} style={{ background: '#2878d0', color: 'white', border: 0, borderRadius: 8, padding: '14px 24px', cursor: 'pointer', fontWeight: 'bold' }}>START EXPERIENCE</button>
          {started && <p style={{ color: '#2878d0', fontWeight: 'bold' }}>Your flight profile is ready! The 3D flight simulator is coming next.</p>}
        </div>
      </section>

      <footer style={{ textAlign: 'center', padding: 28, background: 'white', color: '#68778a', borderTop: '1px solid #e5eaf0' }}>
        FIGHTER JETS WORLD · A WORLD OF AVIATION
      </footer>
    </main>
  )
}

export default App
