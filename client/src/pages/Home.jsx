import { useState } from "react";
import Orb from "../components/ai/Orb";
import useVoice from "../hooks/useVoice";
import { sendToAssistant } from "../services/api";
import WeatherCard from "../components/cards/WeatherCard";
import CalendarCard from "../components/cards/CalendarCard";
import RadioCard from "../components/cards/RadioCard";

export default function Home() {
  const [status, setStatus] = useState("IDLE");

  const { startListening, speak } = useVoice(
    async (text) => {
      try {
        setStatus("THINKING");
        const { reply } = await sendToAssistant(text);

        setStatus("SPEAKING");
        speak(reply, () => setStatus("IDLE"));
      } catch {
        setStatus("SPEAKING");
        speak("Sorry, I couldn't reach the server.", () =>
          setStatus("IDLE")
        );
      }
    },
    () => setStatus("IDLE")
  );

  const handleOrbClick = () => {
    setStatus("LISTENING");
    startListening();
  };

  return (
    <>
      <div className="h-[calc(100vh-56px)] grid grid-cols-[320px_1fr_320px] gap-6 px-6">
        
        {/* LEFT COLUMN — CARDS */}
        <div className="flex flex-col gap-6 pt-6">
          <WeatherCard />
          <CalendarCard />
          <RadioCard />
        </div>

        {/* CENTER — ORB */}
        <div className="flex items-center justify-center">
          <Orb onClick={handleOrbClick} status={status} />
        </div>

        {/* RIGHT — EMPTY (FUTURE) */}
        <div />
      </div>
    </>
  );
}
