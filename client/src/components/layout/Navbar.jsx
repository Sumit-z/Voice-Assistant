import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="h-14 w-full flex items-center justify-between px-6
                    border-b border-white/10 backdrop-blur-md bg-black/20">
      
      {/* Logo / Title */}
      <div className="text-lg font-semibold tracking-wide text-cyan-300">
        VoicePilot
      </div>

      {/* Nav links */}
      <div className="flex gap-6 text-sm text-white/80">
        <Link
          to="/"
          className="hover:text-cyan-300 transition-colors"
        >
          Home
        </Link>
      </div>

    </nav>
  );
}