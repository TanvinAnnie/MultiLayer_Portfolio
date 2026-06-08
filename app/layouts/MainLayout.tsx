import { Outlet, Link } from "react-router";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">

      {/* Navbar */}
      <nav className="border-b border-orange-200 bg-white px-8 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <h1 className="text-2xl font-bold tracking-wide text-orange-500">
            My Portfolio
          </h1>

          {/* Nav Links */}
          <div className="flex items-center gap-6 text-lg font-medium">
            <Link
              to="/"
              className="hover:text-orange-500 transition duration-300"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="hover:text-orange-500 transition duration-300"
            >
              About
            </Link>

            <Link
              to="/projects"
              className="hover:text-orange-500 transition duration-300"
            >
              Projects
            </Link>

            <Link
              to="/contact"
              className="hover:text-orange-500 transition duration-300"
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
      <footer className="border-t border-orange-200 bg-white py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-600 text-sm">
            © 2026 My Portfolio. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm text-gray-700">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange-500 transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange-500 transition"
            >
              LinkedIn
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-orange-500 transition"
            >
              Twitter
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}