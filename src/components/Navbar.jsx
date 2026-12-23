import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { label: 'Gallery', to: '/gallery' },
  { label: 'Packages', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const button = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    // Keeps keyboard and screen-reader focus out of the page behind the menu
    const behind = document.querySelectorAll('main, footer')
    behind.forEach((el) => (el.inert = true))
    // Leaving phone width hides the menu, so it must also release the page
    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = () => setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      document.body.style.overflow = ''
      behind.forEach((el) => (el.inert = false))
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-20 focus:bg-paper focus:px-4 focus:py-2 focus:text-night">
        Skip to content
      </a>
      <div className="relative z-10 flex items-center justify-between px-edge py-3 md:py-6">
        <Link to="/" onClick={() => setOpen(false)} className="py-2 text-[1.5rem] leading-none tracking-[-0.01em]">
          Welstein <i>Photography</i>
        </Link>

        <nav className="hidden gap-10 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `link ${isActive ? '' : 'decoration-transparent'}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="-mr-3 px-3 py-2 leading-none md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="menu" className="fixed inset-0 flex flex-col justify-end gap-3 bg-joy px-edge pb-12 md:hidden">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className="text-giant aria-[current=page]:italic">
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
