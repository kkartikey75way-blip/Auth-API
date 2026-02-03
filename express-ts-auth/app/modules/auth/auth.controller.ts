import { Request, Response, NextFunction } from "express";
import * as authService from "./auth.service";
import { googleAuth } from "./google.service";
import { env } from "../../config/env";

//REGISTER
export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await authService.register(req.body);

    res.status(201).json({
      success: true,
      data: result
    });
  } catch (err) {
    next(err);
  }
};

//LOGIN
export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await authService.login(req.body);

    res.json({
      success: true,
      data: result
    });
  } catch (err) {
    next(err);
  }
};

//Google Login/Signup
export const googleLogin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { idToken }: { idToken: string } = req.body;

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: "Google idToken is required"
      });
    }

    const result = await googleAuth(idToken);

    res.json({
      success: true,
      data: result
    });
  } catch (err) {
    next(err);
  }
};

//Send Google Client ID 
export const getGoogleClientId = (
  _req: Request,
  res: Response
) => {
  res.json({
    clientId: env.GOOGLE_CLIENT_ID
  });
};
