"use client"
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-green-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Name */}
        <Link href="/" className="text-2xl font-extrabold tracking-wide">
          Intazar Khan
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-lg font-medium">
          <Link href="/" className="hover:text-yellow-300">Home</Link>
          <Link href="/about" className="hover:text-yellow-300">About</Link>
          <Link href="/services" className="hover:text-yellow-300">Services</Link>
          <Link href="/portfolio" className="hover:text-yellow-300">Portfolio</Link>
          <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-800 px-6 py-4 space-y-4 text-lg">
          <Link href="/" className="block hover:text-yellow-300" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" className="block hover:text-yellow-300" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/services" className="block hover:text-yellow-300" onClick={() => setIsOpen(false)}>Services</Link>
          <Link href="/portfolio" className="block hover:text-yellow-300" onClick={() => setIsOpen(false)}>Portfolio</Link>
          <Link href="/contact" className="block hover:text-yellow-300" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  )
}
