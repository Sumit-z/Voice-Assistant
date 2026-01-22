import { sendToAssistant } from "../services/api";
import { fetchReminders, markReminderDone } from "../services/reminders";
import { useRef, useState, useEffect } from "react";

let voices = [];

window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
};

export default function useVoice() {
  const recognitionRef = useRef(null);
  const activeRef = useRef(false);
  const speakingRef = useRef(false); // 🔒 prevent overlap
  const listeningRef = useRef(false); // 🔒 prevent double start

  const [status, setStatus] = useState("IDLE");
  // IDLE | LISTENING | THINKING | SPEAKING

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  /* 🔔 REMINDER POLLING — ALWAYS ON */
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const reminders = await fetchReminders();

        for (const r of reminders) {
          // 🔒 Do not interrupt ongoing speech
          if (speakingRef.current) return;

          speak(
            `Reminder. ${r.text}`,
            async () => {
              await markReminderDone(r._id);
            },
            true // 🔥 force speak (no mic resume)
          );
        }
      } catch (err) {
        console.error("Reminder polling failed", err);
      }
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  /* START ASSISTANT */
  const start = () => {
    if (activeRef.current) return;
    activeRef.current = true;

    if (!SpeechRecognition) {
      console.warn("SpeechRecognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = async (event) => {
      listeningRef.current = false;
      const text = event.results[0][0].transcript;
      setStatus("THINKING");

      try {
        const res = await sendToAssistant(text);
        speak(res.reply);
      } catch (err) {
        console.error(err);
        restartListening();
      }
    };

    recognition.onend = () => {
      if (!activeRef.current || speakingRef.current) return;
      restartListening();
    };

    recognitionRef.current = recognition;
    restartListening();
  };

  const restartListening = () => {
    if (!recognitionRef.current || listeningRef.current) return;
    listeningRef.current = true;
    setStatus("LISTENING");

    try {
      recognitionRef.current.start();
    } catch {
      // ignore duplicate start
    }
  };

  /* SPEAK (assistant + reminder safe) */
  const speak = (text, onEnd, force = false) => {
    if (speakingRef.current) return;

    speakingRef.current = true;
    setStatus("SPEAKING");

    const utterance = new SpeechSynthesisUtterance(text);

    // Stop mic ONLY if assistant is active
    if (activeRef.current) {
      recognitionRef.current?.stop();
      listeningRef.current = false;
    }

    const femaleVoice = voices.find(
      (v) =>
        v.lang === "en-US" &&
        (
          v.name.toLowerCase().includes("female") ||
          v.name.toLowerCase().includes("zira") ||
          v.name.toLowerCase().includes("susan") ||
          v.name.toLowerCase().includes("google us english")
        )
    );

    if (femaleVoice) utterance.voice = femaleVoice;

    utterance.rate = 1.0;
    utterance.pitch = 1.4;
    utterance.volume = 1;

    utterance.onend = () => {
      speakingRef.current = false;
      onEnd?.();

      if (!force && activeRef.current) {
        restartListening();
      } else {
        setStatus("IDLE");
      }
    };

    window.speechSynthesis.cancel(); 
    window.speechSynthesis.speak(utterance);
  };

  /* STOP ASSISTANT */
  const stop = () => {
    activeRef.current = false;
    speakingRef.current = false;
    listeningRef.current = false;
    recognitionRef.current?.stop();
    window.speechSynthesis.cancel();
    setStatus("IDLE");
  };

  /* TOGGLE */
  const toggle = () => {
    activeRef.current ? stop() : start();
  };

  return {
    toggle,
    status,
    isActive: activeRef.current,
  };
}
