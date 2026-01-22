import useVoice from "../../hooks/useVoice";

export default function Orb() {
  const { toggle, status } = useVoice();

  return (
    <button
      onClick={toggle}
      className="relative flex items-center justify-center focus:outline-none"
    >
      {/* Glow */}
      <div
        className={`absolute h-72 w-72 rounded-full blur-3xl transition-all
          ${status === "LISTENING" ? "bg-cyan-400/30" : "bg-cyan-400/20"}`}
      />

      {/* Core */}
      <div
        className="h-44 w-44 rounded-full
                   border border-cyan-300/50
                   bg-white/5 backdrop-blur-md
                   flex flex-col items-center justify-center"
      >
        <span className="text-cyan-300 text-sm tracking-widest">
          {status}
        </span>

        <span
          className={`mt-2 h-2 w-2 rounded-full bg-cyan-400
            ${status === "LISTENING" ? "animate-ping" : ""}`}
        />
      </div>
    </button>
  );
}
