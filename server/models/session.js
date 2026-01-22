import mongoose from "mongoose";

const SessionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },

  lastEntity: { type: String, default: null },
  lastIntent: { type: String, default: null },

  history: [
    {
      text: String,
      intent: String,
      createdAt: { type: Date, default: Date.now }
    }
  ]
});

export default mongoose.model("Session", SessionSchema);
