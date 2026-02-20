import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 bg-black/40 backdrop-blur-md border-b border-gray-700 text-white">

      <Link
        to="/"
        className="text-xl font-semibold tracking-wide hover:text-blue-400 transition cursor-pointer"
      >
        ScreenShare
      </Link>

      <div className="flex gap-6 items-center">
        <button className="text-gray-300 hover:text-white transition cursor-pointer">
          About
        </button>

        <button className="text-gray-300 hover:text-white transition cursor-pointer">
          Contact
        </button>

        <button className="px-4 py-1.5 border border-gray-500 rounded-lg hover:bg-gray-700 transition cursor-pointer">
          Login
        </button>
      </div>
    </nav>
  )
}

export default Navbar