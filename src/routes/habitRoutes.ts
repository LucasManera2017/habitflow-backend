import { Router } from "express";
import { habitController } from '../controllers/habitController'
import { authMiddleware } from "../middlewares/authMiddleware";

const route = Router()


route.get('/habits', authMiddleware, habitController.getAllHabits)
route.get('/habits/:id', authMiddleware, habitController.getHabitById)
route.post('/habits', authMiddleware, habitController.createHabit)
route.put('/habits/:id', authMiddleware, habitController.updateHabit)
route.delete('/habits/:id', authMiddleware, habitController.deleteHabit)

export default route