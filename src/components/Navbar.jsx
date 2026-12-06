import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { profile } from '../data/profile'
import profilePhoto from '../assets/profile.jpg'
import ThemeToggle from './ThemeToggle'
import './Navbar.css'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__brand" onClick={closeMenu}>
  <img className="navbar__avatar" src={profilePhoto} alt="" />
  <span>{profile.name}</span>
</NavLink>

        <div className="navbar__actions">
          <nav
            id="main-menu"
            className={`navbar__links ${isOpen ? 'navbar__links--open' : ''}`}
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className="navbar__link"
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <ThemeToggle />

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="main-menu"
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  )
}