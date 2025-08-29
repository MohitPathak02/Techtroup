import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        
        <div className="header-left">
          <div className="logo-container">
            <div className="logo-text">
              <img src="https://framerusercontent.com/images/VnmWiLvkdrZefHxWLfUAJSjAk.jpg" alt="logo" />

            </div>
          </div>
        </div>

        <div className="header-right">
          <nav className="main-nav">
            <NavLink to="/work" className={({ isActive }) => isActive ? 'navlink active' : 'navlink'}>Work</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'navlink active' : 'navlink'}>About</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? 'navlink active' : 'navlink'}>Contact</NavLink>
          </nav>
        </div>

        <a
          href="https://login.framer.com/?origin=framer-web&redirect=https%3A%2F%2Fframer.com%2Fprojects%2Fnew%3Fduplicate%3DZ7D4Y2ypAczRKN1T3YSt%26via%3Ddpietrasiak&via=dpietrasiak"
          // target="_blank" 
          rel="noopener noreferrer"

          className="remix-btn"
        >
          Remix
        </a>
      </div>
    </header>
  )
}
