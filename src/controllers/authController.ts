import type { Request, Response } from "express";
import AuthService from "../services/authService.ts";

class AuthController {
  async register(req: Request, res: Response) {
    try {
      const result = await AuthService.register(req.body);
      return res.status(201).json(result);
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Registration failed",
      });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const result = await AuthService.login(req.body);
      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(401).json({
        message: error.message || "Authentication failed",
      });
    }
  }
}

export default new AuthController();
