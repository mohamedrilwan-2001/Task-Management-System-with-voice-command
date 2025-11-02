import { useState, useRef } from "react";

const useSpeechToText = () => {
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState(null);
  const recognitionRef = useRef(null);

  if (typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
    if (!recognitionRef.current) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onstart = () => setIsListening(true);
      recognitionRef.current.onresult = (event) => {
        setTranscript(event.results[event.results.length - 1][0].transcript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech Recognition Error:", event.error);
        let message = "An unknown error occurred.";
        if (event.error === "network") message = "⚠️ Network error! Check your internet.";
        if (event.error === "not-allowed") message = "⚠️ Microphone access denied!";
        if (event.error === "no-speech") message = "⚠️ No speech detected!";
        setError(message);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  } else {
    setError("Speech Recognition is not supported in this browser.");
  }

  const toggleListening = () => {
    if (!recognitionRef.current) {
      setError("Speech Recognition is not supported in this browser.");
      return;
    }

    if (isListening) {
      console.log("🎤 Stopping Speech Recognition...");
      recognitionRef.current.stop();
    } else {
      console.log("🎤 Starting Speech Recognition...");
      setTranscript("");
      setError(null);
      recognitionRef.current.start();
    }
  };

  // ✅ Function to reset transcript
  const resetTranscript = () => setTranscript("");

  return { transcript, toggleListening, isListening, error, resetTranscript };
};

export default useSpeechToText;
