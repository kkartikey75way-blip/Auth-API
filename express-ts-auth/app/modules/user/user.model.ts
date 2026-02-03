import { Schema, model } from "mongoose";

export interface IUser {
  name?: string;
  email: string;
  password?: string;
  googleId?: string;
  picture?: string;
  provider?: "local" | "google";
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      select: false
    },

    googleId: String,

    picture: String,

    provider: {
      type: String,
      enum: ["local", "google"],
      default: "local"
    }
  },
  { timestamps: true }
);

export const UserModel = model<IUser>("User", userSchema);
