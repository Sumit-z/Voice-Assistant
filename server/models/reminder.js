import mongoose from "mongoose";

const reminderSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true },
    text: { type: String, required: true },
    triggerAt: { type: Date, required: true },
    done: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.models.Reminder ||
  mongoose.model("Reminder", reminderSchema);