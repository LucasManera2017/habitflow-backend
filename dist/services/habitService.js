"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.habitService = void 0;
const habitModel_1 = __importDefault(require("../models/habitModel"));
const mongoose_1 = require("mongoose");
exports.habitService = {
    createHabit: async (userId, data) => {
        const habit = await habitModel_1.default.create({
            ...data,
            userId,
        });
        return habit;
    },
    getAllHabits: async (userId) => {
        return await habitModel_1.default.find({ userId });
    },
    getHabitByID: async (data) => {
        const habit = await habitModel_1.default.findById(data);
        return habit;
    },
    updateHabit: async (id, data) => {
        const objectId = new mongoose_1.Types.ObjectId(id);
        const updatedHabit = await habitModel_1.default.findOneAndUpdate(objectId, data, {
            new: true,
            runValidators: true,
        });
        return updatedHabit;
    },
    deletedHabit: async (id) => {
        const ObjectId = new mongoose_1.Types.ObjectId(id);
        return await habitModel_1.default.findOneAndDelete(ObjectId);
    },
};
