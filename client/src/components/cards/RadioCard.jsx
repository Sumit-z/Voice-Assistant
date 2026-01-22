import { useRef, useState } from "react";

const CHANNELS = {
  mirchi: {
    name: "Radio Mirchi",
    url: "https://prclive1.listenon.in/Mirchi"
  },
  redfm: {
    name: "Red FM",
    url: "https://prclive1.listenon.in/RedFM"
  },
  bbc: {
    name: "BBC World",
    url: "https://stream.live.vc.bbcmedia.co.uk/bbc_world_service"
  }
};

export default function RadioCard() {
  const audioRef = useRef(null);
  const [current, setCurrent] = useState(null);

  const play = (key) => {
    if (!audioRef.current) return;
    audioRef.current.src = CHANNELS[key].url;
    audioRef.current.play();
    setCurrent(key);
  };

  const stop = () => {
    audioRef.current.pause();
    setCurrent(null);
  };

  return (
    <div className="bg-white/5 rounded-xl p-4">
      <div className="text-cyan-300 text-sm tracking-widest">
        RADIO
      </div>

      <div className="mt-3 flex flex-col gap-2">
        {Object.entries(CHANNELS).map(([key, ch]) => (
          <button
            key={key}
            onClick={() => play(key)}
            className={`p-2 rounded-lg
              ${current === key
                ? "bg-cyan-500 text-black"
                : "bg-white/10 text-gray-300"}`}
          >
            ▶ {ch.name}
          </button>
        ))}

        {current && (
          <button
            onClick={stop}
            className="mt-2 bg-red-500/80 rounded-lg p-2"
          >
            ⏹ Stop
          </button>
        )}
      </div>

      <audio ref={audioRef} />
    </div>
  );
}
