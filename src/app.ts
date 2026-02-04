import express, { Express, Request, Response } from "express";
import eventRoutes from "./api/v1/routes/eventRoutes";

const app: Express = express();
app.use(express.json());
app.use("/api/v1", eventRoutes);
app.use((req: Request, res: Response) => {
    res.status(404).json({
        message: "Route not found",
        data: null
    });
});
app.use((error: Error, req: Request, res: Response) => {
    console.error("Error:", error);
    res.status(500).json({
        message: "Internal server error",
        data: null
    });
});

export default app;