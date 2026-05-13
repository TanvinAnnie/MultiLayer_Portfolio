import { Outlet, Link } from "react-router";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      
      {/* Navbar */}
      <nav className="border-b border-gray-800 bg-gray-950 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <h1 className="text-2xl font-bold tracking-wide">
            My Portfolio
          </h1>

          {/* Nav Links */}
          <div className="flex items-center gap-6 text-lg">
            <Link
              to="/"
              className="hover:text-gray-400 transition duration-300"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="hover:text-gray-400 transition duration-300"
            >
              About
            </Link>

            <Link
              to="/projects"
              className="hover:text-gray-400 transition duration-300"
            >
              Projects
            </Link>

            <Link
              to="/contact"
              className="hover:text-gray-400 transition duration-300"
            >
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-950 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <p className="text-gray-400 text-sm">
            © 2026 My Portfolio. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm text-gray-300">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Twitter
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}