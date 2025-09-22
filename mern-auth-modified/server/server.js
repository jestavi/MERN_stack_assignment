import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import passport from "passport";
import setupPassport from "./config/passportConfig.js";
import oauthRouter from "./routes/oauthRoutes.js";

import connectDB from "./config/mongodb.js";
import authRouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";

const app = express();
const port = process.env.PORT || 4000;
connectDB();

const allowedOrigins = [
  "http://localhost:5173",
  "https://mern-auth-client-seven.vercel.app",
];

app.use(express.json());
  
// Initialize passport for social auth
setupPassport();
app.use(passport.initialize());
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credentials: true }));

// API Endpoints
app.get("/", (req, res) => res.send("API Working"));
app.use("/api/auth", authRouter);
// OAuth routes (Google / LinkedIn)
app.use("/api/auth/oauth", oauthRouter);
app.use("/api/user", userRouter);

app.listen(port, () => console.log(`Server started on PORT: ${port}`));
