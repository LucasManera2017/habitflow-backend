"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.habitController = void 0;
const habitService_1 = require("../services/habitService");
exports.habitController = {
    createHabit: async (req, res) => {
        try {
            const habit = await habitService_1.habitService.createHabit(req.userId, req.body);
            res.status(201).json({
                message: "habit created sucessfully!",
                data: habit,
            });
        }
        catch (err) {
            res.status(500).json({
                message: "Error creating habit",
                err,
            });
        }
    },
    getAllHabits: async (req, res) => {
        try {
            const userId = req.userId;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }
            const habits = await habitService_1.habitService.getAllHabits(userId);
            res.status(200).json({
                length: habits.length,
                message: "success",
                data: habits,
            });
        }
        catch (err) {
            res.status(404).json({
                message: "No habits were found",
                err,
            });
        }
    },
    getHabitById: async (req, res) => {
        try {
            const habit = await habitService_1.habitService.getHabitByID(req.params.id);
            res.status(200).json({
                message: "success",
                data: habit,
            });
        }
        catch (err) {
            res.status(404).json({
                message: "Habit not found",
                err,
            });
        }
    },
    updateHabit: async (req, res) => {
        try {
            const updatedHabit = await habitService_1.habitService.updateHabit(req.params.id, req.body);
            res.status(200).json({
                message: "success",
                data: updatedHabit,
            });
        }
        catch (err) {
            res.status(404).json({
                message: "Habit not found",
                err,
            });
        }
    },
    deleteHabit: async (req, res) => {
        try {
            const deletedHabit = await habitService_1.habitService.deletedHabit(req.params.id);
            res.status(200).json({
                message: "Habit deleted successfully",
            });
        }
        catch (err) {
            res.status(404).json({
                message: "Habit not found",
                err,
            });
        }
    },
};
