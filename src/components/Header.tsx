import { useState } from 'react'
import { Menu, X } from 'lucide-react'
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navItems = [
    { name: 'Home', href: '#home-section' },
    { name: 'Who We Are', href: '#who-we-are-section' },
    { name: 'What We Do', href: '#what-we-do-section' },
    { name: 'Projects', href: '#our-projects-section' },
    { name: 'Join us', href: '#' },
    { name: 'Contact us', href: '#' }
  ]
  return (
    <header className="bg-white shadow-sm">
      {/* Top bar with certifications */}
      <div className="bg-gray-100 py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-end items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
            <span className="text-gray-700">Certified company</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
            <span className="text-gray-700">Qualified company</span>
          </div>
        </div>
      </div>
      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="https://www.arrab.com/assets/images/arrab_logo.png" 
              alt="Al Arrab Contracting Co" 
              className="h-12 w-auto"
            />
          </div>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-white bg-green-700 hover:bg-green-800 transition-colors text-sm font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}