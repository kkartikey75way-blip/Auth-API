import bcrypt from "bcrypt";
import { RegisterDTO, LoginDTO, AuthUser } from "./auth.types";
import { generateToken } from "./jwt.util";
import { UserModel } from "../user/user.model";

export const register = async (
  data: RegisterDTO
): 
Promise<{ user: AuthUser; token: string }> => {

  const exists = await UserModel.findOne({ email: data.email });

  if (exists) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await UserModel.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    provider: "local"
  });

  return {
    user: {
      id: user.id,
      email: user.email
    },
    token: generateToken(user.id)
  };
};

export const login = async (
  data: LoginDTO
): Promise<{ user: AuthUser; token: string }> => {

  const user = await UserModel
    .findOne({ email: data.email })
    .select("+password +provider");

  if (!user) {
    throw new Error("Invalid credentials");
  }

  if (user.provider !== "local") {
    throw new Error("Please login using Google");
  }

  if (!user.password) {
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare(data.password, user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  return {
    user: {
      id: user.id,
      email: user.email
    },
    token: generateToken(user.id)
  };
};
