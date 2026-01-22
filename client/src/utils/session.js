export function getSessionId() {
  let id = localStorage.getItem("voicepilot_session");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("voicepilot_session", id);
  }
  return id;
}