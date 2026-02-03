import { OAuth2Client, TokenPayload } from "google-auth-library";
import { env } from "../../config/env";
import { generateToken } from "./jwt.util";
import { UserModel } from "../user/user.model";

const client = new OAuth2Client(env.GOOGLE_CLIENT_ID);

export const googleAuth = async (idToken: string) => {

  const ticket = await client.verifyIdToken({
    idToken,
    audience: env.GOOGLE_CLIENT_ID
  });

  const payload: TokenPayload | undefined = ticket.getPayload();

  if (!payload?.email) {
    throw new Error("Invalid Google token");
  }

  let user = await UserModel.findOne({ email: payload.email });

  if (!user) {
    user = await UserModel.create({
      email: payload.email,
      name: payload.name,
      picture: payload.picture,
      googleId: payload.sub
    });
  }

  const token = generateToken(user.id);

  return { user, token };
};
