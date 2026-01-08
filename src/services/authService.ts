import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import User, { type IUser } from "../models/userModel.ts";

interface AuthResponse {
  user: {
    id: string;
    name?: string;
    email: string;
  };
  token: string;
}

class AuthService {
  async register(data: Partial<IUser>): Promise<AuthResponse> {
    const { name, email, password } = data;

    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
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

  async login(data: Partial<IUser>): Promise<AuthResponse> {
    const { email, password } = data;

    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    const user = await User.findOne({ email });
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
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

  private generateToken(userId: string): string {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET not configured");
    }

    return jwt.sign({ userId }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
  }
}

export default new AuthService();
