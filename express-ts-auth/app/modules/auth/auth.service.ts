import bcrypt from "bcrypt";
import crypto from "crypto";
import { RegisterDTO, LoginDTO, AuthUser } from "./auth.types";
import { generateToken } from "./jwt.util";

interface StoredUser extends AuthUser {
  password: string;
}

const users: StoredUser[] = [];

export const register = async (
  data: RegisterDTO
): Promise<{ user: AuthUser; token: string }> => {
  const exists = users.find(u => u.email === data.email);
  if (exists) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user: StoredUser = {
    id: crypto.randomUUID(),
    email: data.email,
    password: hashedPassword
  };

  users.push(user);

  return {
    user: { id: user.id, email: user.email },
    token: generateToken(user.id)
  };
};

export const login = async (
  data: LoginDTO
): Promise<{ user: AuthUser; token: string }> => {
  const user = users.find(u => u.email === data.email);
  if (!user) throw new Error("Invalid credentials");

  const isMatch = await bcrypt.compare(data.password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  return {
    user: { id: user.id, email: user.email },
    token: generateToken(user.id)
  };
};
