
import { useState, useEffect } from 'react'
import './Nav.css'

export default function Nav() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handler)
        return () => window.removeEventListener('scroll', handler)
    }, [])

    return (
        <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>

            <a href="#" className="nav__logo">
                <svg width={34} height={34} viewBox="0 0 40 40" fill="none">
                    <circle cx="20" cy="20" r="20" fill="#3a76f0" />
                    <path d="M20 9C13.925 9 9 13.925 9 20c0 2.317.713 4.47 1.932 6.254L9 31l4.875-1.896A10.946 10.946 0 0020 31c6.075 0 11-4.925 11-11S26.075 9 20 9z" fill="white" />
                </svg>
                <span className="nav__logo-name">Signal</span>
            </a>

            <div className="nav__links">
                {['Aide', 'Blog', 'Développeurs', 'Carrières'].map((label) => (
                    <a key={label} href="#" className="nav__link">{label}</a>
                ))}
                <a href="#" className="nav__cta">Installer Signal</a>
            </div>

        </nav>
    )
}