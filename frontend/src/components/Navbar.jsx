import { Link } from "react-router-dom";

function Navbar() {
  return (
    // ===== Navy bar, blends into the hero below =====
    <nav className="sticky top-0 z-10 border-b border-slate-800 bg-slate-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
        {/* ----- Logo ----- */}
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">L</span>
          <span className="text-xl font-bold tracking-tight text-white">LearnHub</span>
        </Link>

        {/* ----- Links ----- */}
        <div className="flex items-center gap-1 sm:gap-3">
          <a href="#features" className="hidden px-3 py-2 text-sm text-slate-300 hover:text-white md:block">Features</a>
          <a href="#how" className="hidden px-3 py-2 text-sm text-slate-300 hover:text-white md:block">How it works</a>
          <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">Log in</Link>
          <Link to="/register" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">Register</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;