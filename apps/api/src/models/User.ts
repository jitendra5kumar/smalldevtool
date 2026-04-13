import { Schema, model } from "mongoose";

const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    lastSeenAt: { type: Date, default: Date.now, index: true }
  },
  { timestamps: true }
);

export const UserModel = model("User", UserSchema);
