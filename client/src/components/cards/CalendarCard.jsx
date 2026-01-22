export default function CalendarCard() {
  const today = new Date().toDateString();

  // Static for now
  const events = [
    "Call John – 6:00 PM",
    "Gym – 8:00 PM",
    "Buy groceries – Tomorrow"
  ];

  return (
    <div className="bg-white/5 rounded-xl p-4">
      <div className="text-cyan-300 text-sm tracking-widest">
        CALENDAR
      </div>

      <div className="mt-2 text-lg">
        {today}
      </div>

      <ul className="mt-3 text-gray-300 text-sm space-y-1">
        {events.map((e, i) => (
          <li key={i}>• {e}</li>
        ))}
      </ul>
    </div>
  );
}
