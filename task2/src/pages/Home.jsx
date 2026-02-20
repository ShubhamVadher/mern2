import { useNavigate } from "react-router-dom"

function Home() {
  const navigate = useNavigate()

  const handleStart = () => {
    if (!navigator.mediaDevices?.getDisplayMedia) {
      alert("Screen sharing is not supported in this browser.")
      return
    }
    navigate("/screen-test")
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">

      {/* Hero Section */}
      <div className="flex flex-1 flex-col items-center justify-center text-center px-6">

        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Test Your Browser's <span className="text-blue-400">Screen Sharing</span> Capability
        </h2>

        <p className="max-w-2xl text-gray-300 mb-8 text-lg">
          A simple, secure, and lightweight tool to validate screen sharing permissions,
          lifecycle handling, and browser compatibility.
        </p>

        <button
          onClick={handleStart}
          className="px-8 py-3 bg-blue-600 text-white rounded-xl text-lg font-medium hover:bg-blue-700 hover:scale-105 transition-all duration-200 shadow-lg cursor-pointer"
        >
          Start Screen Test
        </button>

        {/* 🔹 Demo Notice Added Here */}
        <div className="mt-12 max-w-xl bg-white/5 border border-gray-700 rounded-xl p-6 backdrop-blur-sm">
          <h3 className="text-lg font-semibold mb-2 text-blue-400">
            Demo Notice
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            All navigation links and buttons (About, Contact, Login, Privacy, Terms, Support, etc.)
            are non-functional placeholders for UI demonstration purposes.
            Only the <span className="text-white font-medium">Screen Test</span> feature is fully implemented.
          </p>
        </div>

      </div>

      {/* Footer */}
      <footer className="bg-black/40 border-t border-gray-700 py-6 text-center text-gray-400 text-sm">
        <div className="mb-2">
          © {new Date().getFullYear()} ScreenShare Inc. All rights reserved.
        </div>
        <div className="flex justify-center gap-6">
          <span className="hover:text-white transition cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white transition cursor-pointer">Terms</span>
          <span className="hover:text-white transition cursor-pointer">Support</span>
        </div>
      </footer>

    </div>
  )
}

export default Home