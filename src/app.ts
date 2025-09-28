import express, { Application, Request, Response } from "express";
import AirBncRoutes from "./routes/AirBncRoutes"
import cors from "cors";
const app: Application = express();
// !middlewares

const allowedOrigins = [
  "http://localhost:3000", 
  "https://airbnc-two.vercel.app"
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
}));
app.use(express.json());




app.get("/", (req: Request, res: Response) => {
  res.send("APi is running");
});

app.use("/api/v1/propertise",AirBncRoutes)

export default app;
