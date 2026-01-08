"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const authService_1 = __importDefault(require("../services/authService"));
class AuthController {
    async register(req, res) {
        try {
            const result = await authService_1.default.register(req.body);
            return res.status(201).json(result);
        }
        catch (error) {
            return res.status(400).json({
                message: error.message || "Registration failed",
            });
        }
    }
    async login(req, res) {
        try {
            const result = await authService_1.default.login(req.body);
            return res.status(200).json(result);
        }
        catch (error) {
            return res.status(401).json({
                message: error.message || "Authentication failed",
            });
        }
    }
}
exports.default = new AuthController();
