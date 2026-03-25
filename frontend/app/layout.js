"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Agrisense - Smart Agriculture Insights</title>
        <meta name="description" content="AI-driven crop and fertilizer recommendations for modern farming." />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {mounted && (
          <nav className="navbar">
            <Link href="/" className="logo">Agrisense</Link>
            <div className="nav-links">
              <Link href="/hub">Hub</Link>
              <Link href="/prices">Prices</Link>
              <Link href="/info">Info</Link>
              <Link href="/contact">Contact</Link>
              <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
                {theme === "light" ? "🌙" : "☀️"}
              </button>
            </div>
          </nav>
        )}
        <main>{children}</main>
      </body>
    </html>
  );
}
