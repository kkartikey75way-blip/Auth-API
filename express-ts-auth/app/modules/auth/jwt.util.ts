import jwt, { Secret, SignOptions } from "jsonwebtoken";
import type { StringValue } from "ms";
import { env } from "../../config/env";

const jwtSecret: Secret = env.JWT_SECRET;

const signOptions: SignOptions = {
  expiresIn: env.JWT_EXPIRES_IN as StringValue
};

export const generateToken = (userId: string): string => {
  return jwt.sign({ userId }, jwtSecret, signOptions);
};
