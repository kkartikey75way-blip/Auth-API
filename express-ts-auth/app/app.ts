import express from "express";
import cors from "cors";
import routes from "./routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("APP IS RUNNING");
});

app.use("/api", routes);

app.use(errorHandler);

export default app;
