import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import useScreenShare from "../hooks/useScreenShare"

function ScreenTest() {
  const navigate = useNavigate()
  const videoRef = useRef(null)

  const {
    status,
    metadata,
    error,
    stream,
    startScreenShare,
    stopScreenShare,
    reset,
  } = useScreenShare()

  const [isPiPActive, setIsPiPActive] = useState(false)

  // Reset on mount
  useEffect(() => {
    reset()
  }, [reset])

  // Attach stream
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream
    }
  }, [stream])

  // PiP sync
  useEffect(() => {
    const handlePiPChange = () => {
      setIsPiPActive(!!document.pictureInPictureElement)
    }

    document.addEventListener("pictureinpicturechange", handlePiPChange)
    return () => {
      document.removeEventListener("pictureinpicturechange", handlePiPChange)
    }
  }, [])

  const togglePiP = async () => {
    try {
      const video = videoRef.current
      if (!video || !video.srcObject) return

      await video.play()

      if (!document.pictureInPictureElement) {
        await video.requestPictureInPicture()
      } else {
        await document.exitPictureInPicture()
      }

      setIsPiPActive(!!document.pictureInPictureElement)
    } catch (err) {
      console.log("PiP failed:", err)
    }
  }

  return (
  <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">

    {/* Main Content */}
    <div className="flex-1 flex items-center justify-center px-6 py-10">

      <div className="w-full max-w-5xl bg-white/5 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-2xl p-8 text-center">

        <h1 className="text-3xl font-bold mb-6">
          Screen Share Test
        </h1>

        {/* Status */}
        <div className="mb-8 text-lg">
          {status === "idle" && <p className="text-gray-300">Click start to begin screen sharing.</p>}
          {status === "requesting" && <p className="text-yellow-400 animate-pulse">Requesting permission...</p>}
          {status === "active" && <p className="text-green-400 font-medium">Screen stream active</p>}
          {status === "denied" && <p className="text-red-400">{error}</p>}
          {status === "cancelled" && <p className="text-yellow-400">{error}</p>}
          {status === "error" && <p className="text-red-400">{error}</p>}
          {status === "stopped" && <p className="text-gray-400">Screen sharing stopped</p>}
        </div>

        {status === "active" && (
          <>
            <div className="w-full mb-6 rounded-xl overflow-hidden border border-gray-700 shadow-xl">
              <video
                ref={videoRef}
                className="w-full rounded-xl"
                autoPlay
                playsInline
              />
            </div>

            {metadata && (
              <div className="mb-6 text-sm text-gray-300 bg-black/40 rounded-lg py-4 px-6 border border-gray-700 inline-block">
                <p className="mb-1">
                  <span className="text-gray-400">Resolution:</span>{" "}
                  {metadata.width} × {metadata.height}
                </p>
                <p>
                  <span className="text-gray-400">Display Type:</span>{" "}
                  {metadata.displaySurface}
                </p>
              </div>
            )}

            <div className="flex justify-center gap-4 flex-wrap mb-8">
              <button
                onClick={togglePiP}
                className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition duration-200 shadow-lg hover:scale-105 cursor-pointer"
              >
                {isPiPActive ? "Exit Picture-in-Picture" : "Enter Picture-in-Picture"}
              </button>

              <button
                onClick={stopScreenShare}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition duration-200 shadow-lg hover:scale-105 cursor-pointer"
              >
                Stop Sharing
              </button>
            </div>
          </>
        )}

        {/* Bottom Buttons */}
        <div className="flex justify-center gap-4 flex-wrap">

          {status !== "active" && (
            <button
              onClick={() => navigate("/")}
              className="px-6 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg transition duration-200 shadow-lg hover:scale-105 cursor-pointer"
            >
              Back
            </button>
          )}

          {(status === "idle" ||
            status === "denied" ||
            status === "cancelled" ||
            status === "error") && (
            <button
              onClick={startScreenShare}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition duration-200 shadow-lg hover:scale-105 cursor-pointer"
            >
              Start Screen Test
            </button>
          )}

          {status === "stopped" && (
            <button
              onClick={startScreenShare}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition duration-200 shadow-lg hover:scale-105 cursor-pointer"
            >
              Retry Screen Test
            </button>
          )}

        </div>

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

export default ScreenTest