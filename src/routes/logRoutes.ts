import { Router } from "express";
import logController from "../controllers/logController.ts";
import { authMiddleware } from "../middlewares/authMiddleware.ts";

const route = Router()

route.post('/logs/:id', authMiddleware, logController.markAsCompletedHabit)
route.get('/logs/:id',authMiddleware, logController.getAllLogs)
route.get('/logs/:id/streak',authMiddleware, logController.getStreak)

export default route