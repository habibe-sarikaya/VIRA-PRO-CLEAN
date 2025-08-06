import { useState, useEffect, useRef } from "react";

const useSpeechRecognition = () => {
  const recognitionRef = useRef(null);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Tarayıcınız ses tanımayı desteklemiyor.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "tr-TR";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = (e) => console.error("Speech error:", e);
    recognition.onresult = (e) => {
      const speechResult = e.results[0][0].transcript;
      setTranscript(speechResult);
    };

    recognitionRef.current = recognition;
  }, []);

  const startListening = () => {
    setTranscript("");
    recognitionRef.current?.start();
  };

  return { transcript, listening, startListening };
};

export default useSpeechRecognition;
