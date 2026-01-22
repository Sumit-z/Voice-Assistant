export function handleCommand(text) {
  const command = text.toLowerCase();

  if (command.includes("time")) {
    return `The time is ${new Date().toLocaleTimeString()}`;
  }

  if (command.includes("date")) {
    return `Today's date is ${new Date().toDateString()}`;
  }

  if (command.includes("hello") || command.includes("hi")) {
    return "Hello. How can I assist you?";
  }

  if (command.includes("your name")) {
    return "My name is VoicePilot.";
  }

  return "Sorry, I did not understand that command yet.";
}