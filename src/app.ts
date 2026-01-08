import express from "express";
import morgan from 'morgan'
import cors from 'cors'
import habitRoute from "./routes/habitRoutes.ts";
import logRoute from './routes/logRoutes.ts'
import authRoute from './routes/authRoutes.ts'

export const app = express();

app.use(express.json());
app.use(cors({
  origin: "*", 
}));
app.use(morgan('dev'))
app.use('/api', habitRoute)
app.use('/api', logRoute)
app.use('/api', authRoute)
