import crypto from "crypto";
import { OAuth2Client, TokenPayload } from "google-auth-library";
import { env } from "../../config/env";
import { generateToken } from "./jwt.util";

// Google client
const client = new OAuth2Client(env.GOOGLE_CLIENT_ID);

//User Type 
export interface GoogleUser {
  id: string;
  email: string;
  name?: string;
  picture?: string;
  provider: "google";
}

// Export users so other services can use it
export const users: GoogleUser[] = [];

//Google Auth
export const googleAuth = async (idToken: string) => {
  const ticket = await client.verifyIdToken({
    idToken,
    audience: env.GOOGLE_CLIENT_ID
  });

  const payload: TokenPayload | undefined = ticket.getPayload();

  if (!payload?.email) {
    throw new Error("Invalid Google token");
  }

  //FIND USER
  let user = users.find(u => u.email === payload.email);

  //Create user if not exists
  if (!user) {
    user = {
      id: crypto.randomUUID(),
      email: payload.email,
      name: payload.name,
      picture: payload.picture,
      provider: "google"
    };

    users.push(user);
  }

  //Generate JWT token
  const token = generateToken(user.id);

  return { user, token };
};
