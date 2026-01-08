"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const logController_1 = __importDefault(require("../controllers/logController"));
const authMiddleware_1 = require("../middlewares/authMiddleware");
const route = (0, express_1.Router)();
route.post('/logs/:id', authMiddleware_1.authMiddleware, logController_1.default.markAsCompletedHabit);
route.get('/logs/:id', authMiddleware_1.authMiddleware, logController_1.default.getAllLogs);
route.get('/logs/:id/streak', authMiddleware_1.authMiddleware, logController_1.default.getStreak);
exports.default = route;
