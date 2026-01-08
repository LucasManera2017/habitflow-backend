"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    const mongoURI = process.env.MONGO_URI;
    if (!mongoURI) {
        console.error("MONGO_URI not found!");
        process.exit(1);
    }
    try {
        await mongoose_1.default.connect(mongoURI);
        console.log("DB connection successfully!");
    }
    catch (err) {
        console.error("Connetion failed with MongoDB!", err.message);
        process.exit(1);
    }
};
exports.connectDB = connectDB;
