import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: Number(process.env.PORT) || 5000,

  JWT_SECRET: process.env.JWT_SECRET as string,

  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN as string,

  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID as string,

  MONGO_URI: process.env.MONGO_URI as string
};
