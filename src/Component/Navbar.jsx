import React, { useEffect, useState, useRef } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Rooms", href: "/rooms" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef(null);

  // Detect scroll for navbar shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu with ESC key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Focus trap for accessibility
  useEffect(() => {
    if (open && drawerRef.current) {
      const focusable = drawerRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex="0"]'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      const handleTab = (e) => {
        if (e.key === "Tab") {
          if (e.shiftKey) {
            if (document.activeElement === first) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      };
      document.addEventListener("keydown", handleTab);
      first?.focus();
      return () => document.removeEventListener("keydown", handleTab);
    }
  }, [open]);

  return (
    <header
      className={`fixed w-full z-50 top-0 transition-all duration-300 ${
      scrolled ? " shadow-md" : "bg-white"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-3 text-blue-600 no-underline"
            aria-label="Paradise Hotel home"
          >
            <span className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3c.132 0 .263.002.394.006C13.12 3.05 14 3.83 14 5c0 1.105-.895 2-2 2s-2-.895-2-2c0-1.17.88-1.95 1.606-1.994A4.478 4.478 0 0112 3zM21 20a2 2 0 01-2 2H5a2 2 0 01-2-2V12c0-2.21 1.79-4 4-4h10c2.21 0 4 1.79 4 4v8z"
                />
              </svg>
            </span>
            <div className="leading-tight">
              <div className="text-lg font-bold tracking-tight">
                Paradise Hotel
              </div>
              <div className="text-xs text-gray-500 -mt-0.5">
                Comfort • Luxury • Relax
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-blue-600 transition-colors text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/booking"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition text-sm font-semibold"
            >
              Book Now
            </a>
          </nav>

          {/* Mobile button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          {/* Backdrop (no aria-hidden to avoid warning) */}
          <button
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            tabIndex="-1"
            aria-label="Close menu backdrop"
          />

          {/* Drawer Panel */}
          <div
            ref={drawerRef}
            className="relative ml-auto w-80 max-w-full bg-white h-full shadow-2xl p-6 flex flex-col transform transition-transform duration-300 ease-in-out translate-x-0 animate-slideIn"
          >
            <div className="flex items-center justify-between">
              <a href="/" className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 3c.132 0 .263.002.394.006C13.12 3.05 14 3.83 14 5c0 1.105-.895 2-2 2s-2-.895-2-2c0-1.17.88-1.95 1.606-1.994A4.478 4.478 0 0112 3z"
                    />
                  </svg>
                </span>
                <div>
                  <div className="text-base font-bold text-gray-800">
                    Paradise Hotel
                  </div>
                  <div className="text-xs text-gray-500">
                    Comfort • Luxury • Relax
                  </div>
                </div>
              </a>

              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="mt-8 flex-1">
              <ul className="space-y-6">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block text-lg font-medium text-gray-800 hover:text-blue-600 transition"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <a
                href="/booking"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                Book Now
              </a>

              <div className="mt-3 text-center">
                <a
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="text-sm text-gray-600 hover:text-gray-800"
                >
                  Contact us
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
