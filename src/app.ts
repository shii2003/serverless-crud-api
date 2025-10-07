import express, { Request, Response, NextFunction } from "express";
import itemsRouter from "./routes/items.routes"

const app = express();
app.use(express.json());

app.use("/items", itemsRouter);

app.use((req: Request, res: Response) => {
    res.status(404).json({ message: "Not Found" });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error("Error:", err);
    res.status(err.status || 500).json({ message: err.message || "Internal Server Error" });
});

export default app;
