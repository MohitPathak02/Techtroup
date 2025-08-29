import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './components/Header'

export default function App(){
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';
  return (
    <div className="app-root">
      <Header />
      <main className="site-main">
        <Outlet />
      </main>
      {!isContactPage && (
        <footer className="site-footer" style={{ background: '#000', color: '#fff', width: '100%', padding: '0', marginTop: '6rem' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '4rem 2rem 2rem 2rem', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ flex: '2 1 400px', minWidth: 320 }}>
              <p style={{ fontSize: '1.1rem', color: '#fff', margin: 0 }}>Contact</p>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 600, color: '#fff', margin: '0.5rem 0 2rem 0', lineHeight: 1.1 }}>Let's start <br/> <span>creating together</span></h1>
              <a href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'gray', color: '#000', borderRadius: '64px', padding: '0.75rem 2rem', fontWeight: 600, fontSize: '1.1rem', textDecoration: 'none', border: '1px solid #f0f0f0', transition: 'all 0.2s', marginBottom: '2rem' }}>
                Let's talk
                <span style={{ fontSize: '1.3rem' }}>↗</span>
              </a>
            </div>
            <div style={{ flex: '1 1 300px', minWidth: 220, display: 'flex', flexDirection: 'row', gap: '2rem', alignItems: 'flex-end' }}>
              <nav aria-label="Footer navigation" style={{ width: '100%' }}>
                <a href="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem', display: 'block' }}>Home</a>
                <a href="/work" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem', display: 'block' }}>Work</a>
                <a href="/about" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem', display: 'block' }}>About</a>
                <a href="/contact" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem', display: 'block' }}>Contact</a>
              </nav>
              <nav aria-label="Social media links" style={{ width: '100%' }}>
                <a href="https://twitter.com/DPietrasiak" target="_blank" rel="noopener" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  Twitter <span style={{ fontSize: '1.3rem' }}>↗</span>
                </a>
                <a href="https://dribbble.com/dawidpietrasiak" target="_blank" rel="noopener" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  Dribbble <span style={{ fontSize: '1.3rem' }}>↗</span>
                </a>
                <a href="https://www.instagram.com/dawid_pietrasiak/" target="_blank" rel="noopener" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  Instagram <span style={{ fontSize: '1.3rem' }}>↗</span>
                </a>
              </nav>
            </div>
          </div>
          <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem 2rem 2rem', opacity: 0.5,marginTop: '16rem' }}>
            <p style={{ color: '#fff', fontSize: '1rem', margin: 0 }}>
              2023 Pearl Framer template crafted with love by <a href="https://www.pietrasiak.pl/" target="_blank" rel="noopener" style={{ color: '#fff', textDecoration: 'underline' }}>Dawid Pietrasiak</a>
            </p>
          </div>
        </footer>
      )}
    </div>
  )
}
