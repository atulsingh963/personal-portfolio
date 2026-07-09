"use client"

import * as React from "react"
import Link from "next/link"
import { ModeToggle } from "./mode-toggle"
import { buttonVariants } from "@/components/ui/button"

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "glass shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tighter">
          Atul<span className="text-muted-foreground">Singh</span>
        </Link>
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
          <Link href="#skills" className="text-sm font-medium hover:text-primary transition-colors">Skills</Link>
          <Link href="#projects" className="text-sm font-medium hover:text-primary transition-colors">Projects</Link>
          <Link href="#experience" className="text-sm font-medium hover:text-primary transition-colors">Experience</Link>
          <ModeToggle />
          <Link href="#contact" className={buttonVariants({ className: "rounded-full" })}>Hire Me</Link>
        </nav>
      </div>
    </header>
  )
}
