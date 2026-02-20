import { useCallback, useEffect, useRef, useState } from "react"

function useScreenShare() {
  const [status, setStatus] = useState("idle")
  const [metadata, setMetadata] = useState(null)
  const [error, setError] = useState(null)
  const [stream, setStream] = useState(null)

  const streamRef = useRef(null)

  const reset = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
    }

    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(() => {})
    }

    streamRef.current = null
    setStream(null)
    setMetadata(null)
    setError(null)
    setStatus("idle")
  }, [])

  const stopScreenShare = useCallback(async () => {
    if (document.pictureInPictureElement) {
      try {
        await document.exitPictureInPicture()
      } catch {}
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
    }

    streamRef.current = null
    setStream(null)
    setStatus("stopped")
  }, [])

  const startScreenShare = useCallback(async () => {
    if (!navigator.mediaDevices?.getDisplayMedia) {
      setStatus("error")
      setError("Screen sharing is not supported in this browser.")
      return
    }

    setStatus("requesting")
    setError(null)

    try {
      const mediaStream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: "always" },
        audio: false,
      })

      const [videoTrack] = mediaStream.getVideoTracks()
      const settings = videoTrack?.getSettings?.() || {}

      videoTrack.onended = () => {
        stopScreenShare()
      }

      streamRef.current = mediaStream
      setStream(mediaStream)

      setMetadata({
        width: settings.width || "Unknown",
        height: settings.height || "Unknown",
        displaySurface:
          settings.displaySurface || settings.display || "Unknown",
      })

      setStatus("active")
    } catch (err) {
      if (
        err &&
        (err.name === "NotAllowedError" || err.name === "SecurityError")
      ) {
        setStatus("denied")
        setError("Permission denied.")
      } else if (err && err.name === "AbortError") {
        setStatus("cancelled")
        setError("Screen picker cancelled.")
      } else {
        setStatus("error")
        setError(err?.message || "Unknown error occurred.")
      }
    }
  }, [stopScreenShare])

  useEffect(() => {
    return () => {
      reset()
    }
  }, [reset])

  return {
    status,
    metadata,
    error,
    stream,
    startScreenShare,
    stopScreenShare,
    reset,
  }
}

export default useScreenShare