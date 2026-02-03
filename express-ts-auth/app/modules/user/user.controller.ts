import { Response } from "express";
import { AuthenticatedRequest } from "../auth/auth.types";

export const getUserProfile = (
  req: AuthenticatedRequest,
  res: Response
) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  res.json({
    success: true,
    data: req.user
  });
};
