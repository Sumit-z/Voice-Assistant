import Session from "../models/session.js";

export async function getSession(sessionId) {
  let session = await Session.findOne({ sessionId });

  if (!session) {
    console.log("CREATING SESSION:", sessionId);
    session = await Session.create({ sessionId });
  }

  return session;
}

export async function saveSession(session) {
  await session.save();
}
