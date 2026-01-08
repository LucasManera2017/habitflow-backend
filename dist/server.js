"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
require("dotenv/config");
const db_1 = require("./config/db");
const PORT = Number(process.env.PORT) || 5000;
(async () => {
    try {
        await (0, db_1.connectDB)();
        app_1.default.listen(PORT, "0.0.0.0", () => {
            console.log(`🌿 HabitFlow API is running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error("❌ Failed to start server:", error);
        process.exit(1);
    }
})();
