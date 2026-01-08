"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const logService_1 = __importDefault(require("../services/logService"));
const logController = {
    markAsCompletedHabit: async (req, res) => {
        try {
            const habitId = req.params.id;
            if (!habitId) {
                return res.status(400).json({
                    success: false,
                    message: "Missing param habitId",
                });
            }
            const result = await logService_1.default.markAsCompletedHabit(habitId);
            // result agora retorna { success: boolean, message: string }
            if (result.success) {
                return res.status(200).json({
                    success: true,
                    message: result.message,
                });
            }
            else {
                // retorna 200 mesmo, pois a operação foi válida
                return res.status(200).json({
                    success: false,
                    message: result.message,
                });
            }
        }
        catch (err) {
            console.error("❌ Error marking habit as completed:", err);
            return res.status(500).json({
                success: false,
                message: "Internal server error",
                error: String(err),
            });
        }
    },
    getAllLogs: async (req, res) => {
        try {
            const habitId = req.params.id;
            if (!habitId) {
                return res.status(400).json({
                    success: false,
                    message: "Missing param habitId",
                });
            }
            const logs = await logService_1.default.getAllLogs(habitId);
            return res.status(200).json({
                success: true,
                message: "Logs fetched successfully",
                length: logs.logs.length,
                habitName: logs.habit?.name,
                streak: logs.habit?.streak,
                habitStart: logs.habit?.createdAt,
                logs: logs.logs,
            });
        }
        catch (err) {
            console.error("❌ Error fetching logs:", err);
            return res.status(404).json({
                success: false,
                message: "Habit not found",
                error: String(err),
            });
        }
    },
    getStreak: async (req, res) => {
        try {
            const habitId = req.params.id;
            if (!habitId) {
                return res.status(400).json({
                    success: false,
                    message: "Missing param habitId",
                });
            }
            const habitStreak = await logService_1.default.getStreak(habitId);
            return res.status(200).json({
                success: true,
                message: "Streak fetched successfully",
                habitName: habitStreak.name,
                streak: habitStreak.streak,
                habitStart: habitStreak.createdAt,
            });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: error.message || "Internal server error",
            });
        }
    },
};
exports.default = logController;
