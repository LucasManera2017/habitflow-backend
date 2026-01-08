import mongoose, { Schema, Document, Types } from "mongoose";

export interface IHabit extends Document {
  userId: Types.ObjectId;
  name: string;
  description?: string;
  frequency: "daily" | "weekly" | "hourly";
  hourFrequency?: number;
  streak: number;
  createdAt: Date;
  updatedAt: Date;
}

const habitSchema: Schema = new Schema<IHabit>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    name: {
      type: String,
      required: [true, "O nome do hábito é obrigatório"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    frequency: {
      type: String,
      enum: ["daily", "weekly"],
      default: "daily",
    },
    streak: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Habit = mongoose.model<IHabit>("Habit", habitSchema);

export default Habit;
