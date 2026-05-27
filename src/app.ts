import express, { Application } from "express";
import dotenv from "dotenv";
import tareaRoutes from "./routes/TareaRoutes";

dotenv.config();

const app: Application = express();

app.use(express.json());

app.use("/tareas", tareaRoutes);

export default app;
