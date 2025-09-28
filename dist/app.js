"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const AirBncRoutes_1 = __importDefault(require("./routes/AirBncRoutes"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
// !middlewares
const allowedOrigins = [
    "http://localhost:3000",
    "https://airbnc-two.vercel.app"
];
app.use((0, cors_1.default)({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        }
        else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
}));
app.use(express_1.default.json());
app.get("/", (req, res) => {
    res.send("APi is running");
});
app.use("/api/v1/propertise", AirBncRoutes_1.default);
exports.default = app;
