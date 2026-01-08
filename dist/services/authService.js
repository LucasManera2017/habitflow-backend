"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const userModel_1 = __importDefault(require("../models/userModel"));
class AuthService {
    async register(data) {
        const { name, email, password } = data;
        if (!email || !password) {
            throw new Error("Email and password are required");
        }
        const userExists = await userModel_1.default.findOne({ email });
        if (userExists) {
            throw new Error("User already exists");
        }
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const user = await userModel_1.default.create({
            name,
            email,
            password: hashedPassword,
        });
        const token = this.generateToken(user.id);
        return {
            user: {
                id: user.id,
                ...(user.name && { name: user.name }),
                email: user.email,
            },
            token,
        };
    }
    async login(data) {
        const { email, password } = data;
        if (!email || !password) {
            throw new Error("Email and password are required");
        }
        const user = await userModel_1.default.findOne({ email });
        if (!user) {
            throw new Error("Invalid credentials");
        }
        const passwordMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!passwordMatch) {
            throw new Error("Invalid credentials");
        }
        const token = this.generateToken(user.id);
        return {
            user: {
                id: user.id,
                ...(user.name && { name: user.name }),
                email: user.email,
            },
            token,
        };
    }
    generateToken(userId) {
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET not configured");
        }
        return jsonwebtoken_1.default.sign({ userId }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });
    }
}
exports.default = new AuthService();
