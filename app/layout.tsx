"use client";

import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import { useState } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <header className="globalHeader">
          <nav className="nav">
            <a className="logo" href="/" onClick={() => setMenuOpen(false)}>
              <img src="/images/logo.png" alt="RECO Foundation Logo" />
              <span>RECO Foundation</span>
            </a>

            <button
              type="button"
              className="mobileMenuBtn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>

            <div className={menuOpen ? "navLinks open" : "navLinks"}>
              <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="/about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="/services" onClick={() => setMenuOpen(false)}>Services</a>
              <a href="/process" onClick={() => setMenuOpen(false)}>Process</a>
              <a href="/stories" onClick={() => setMenuOpen(false)}>Stories</a>
              <a href="/questionnaire" onClick={() => setMenuOpen(false)}>Questionnaire</a>
              <a href="/contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </div>

            <a
              className="navBtn"
              href="https://wa.me/260972145856"
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </nav>
        </header>

        {children}

        <a
          className="whatsappFloat"
          href="https://wa.me/260972145856"
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>

        <footer className="premiumFooter">
          <div className="footerTop">
            <div className="footerBrand">
              <img src="/images/logo.png" alt="RECO Foundation Logo" />

              <div>
                <h3>RECO Foundation</h3>
                <p>
                  Bridging hearts, restoring peace, and reuniting people through
                  guided reconciliation and healing conversations.
                </p>

                <div className="footerSocials">
                  <a href="https://wa.me/260972145856" target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                  <a href="#">Facebook</a>
                  <a href="#">Instagram</a>
                </div>
              </div>
            </div>

            <div className="footerLinks">
              <div>
                <h4>Navigation</h4>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/services">Services</a>
                <a href="/process">Process</a>
                <a href="/stories">Stories</a>
              </div>

              <div>
                <h4>Support</h4>
                <a href="/questionnaire">Questionnaire</a>
                <a href="/contact">Contact</a>
                <a href="https://wa.me/260972145856" target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </div>

              <div>
                <h4>Contact</h4>
                <span>Livingstone, Zambia</span>
                <span>+260 972 145 856</span>
                <span>recofoundation@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="footerBottom">
            <p>© 2026 RECO Foundation. All rights reserved.</p>
            <span>Built with dignity, compassion, and peace.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}