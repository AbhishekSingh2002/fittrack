import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Twitter, Instagram, Youtube, Github, Linkedin } from 'lucide-react'

export function CTASection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) { setSubmitted(true); setEmail('') }
  }

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 animated-gradient" />
      <div className="absolute inset-0 noise opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary-500/15 blur-[80px] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-400 text-sm font-medium mb-8">
          <Zap size={14} fill="currentColor" />
          Start your transformation today
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-6">
          Your strongest self
          <br />
          <span className="gradient-text">is waiting.</span>
        </h2>

        <p className="text-white/60 text-lg mb-10">
          Join 50,000+ athletes. No credit card needed.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-primary-500/20 border border-primary-500/30 text-primary-300 text-lg font-semibold">
            🎉 You're on the list! We'll be in touch soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email..."
              required
              className="flex-1 px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-500/60 focus:border-primary-500 backdrop-blur-sm"
            />
            <button
              type="submit"
              className="px-7 py-4 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-bold transition-all active:scale-95 shadow-glow-sm hover:shadow-glow-green flex items-center gap-2 whitespace-nowrap"
            >
              Get Started <ArrowRight size={18} />
            </button>
          </form>
        )}

        <p className="text-white/30 text-xs mt-4">
          Free forever plan available. No spam, ever.
        </p>
      </div>
    </section>
  )
}

const footerLinks = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'API Docs'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
  Support: ['Help Center', 'Community', 'Contact Us', 'Status', 'Terms'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
}

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#111] text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="h-8 w-8 rounded-lg bg-primary-500 flex items-center justify-center">
                <Zap size={18} className="text-white" fill="white" />
              </div>
              <span className="text-xl font-bold text-white">FitTrack</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-gray-500">
              The premium fitness platform for athletes who want data-driven results and beautiful UX.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: Twitter, label: 'Twitter' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Youtube, label: 'YouTube' },
                { icon: Github, label: 'GitHub' },
                { icon: Linkedin, label: 'LinkedIn' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="h-9 w-9 rounded-xl bg-[#111] border border-[#222] flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#1a1a1a] transition-all"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-white font-semibold text-sm mb-4">{group}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-[#111] pt-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-white font-semibold mb-1">Stay in the loop</h4>
              <p className="text-sm text-gray-500">Weekly tips, updates, and fitness science.</p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="you@email.com"
                className="flex-1 sm:w-64 px-4 py-2.5 rounded-xl bg-[#111] border border-[#222] text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500/50"
              />
              <button className="px-5 py-2.5 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold transition-all active:scale-95 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <span>© 2024 FitTrack Inc. All rights reserved.</span>
          <div className="flex items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-primary-500 animate-pulse" />
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
