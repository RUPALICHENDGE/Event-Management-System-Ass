import dotenv from "dotenv";
dotenv.config();

import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import express from "express";
import { setContext } from "./src/modules/middleware/auth.js";
import connectDB, { disconnectDB } from "./src/database/mongoDB.js";
import path from "path";
import { fileURLToPath } from "url";
import morgan from "morgan";
import cors from "cors";
import router from "./src/modules/adminUser/routes/adminUser.route.js";
import eventRouter from "./src/modules/events/routes/event.route.js";

const app = express();
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

// DEBUG
console.log("PORT =", process.env.PORT);
console.log("MONGO_URI =", process.env.MONGO_URI);

app.use(morgan("dev"));
app.use(cookieParser());
app.use(express.json());
app.use(bodyParser.json({ limit: "100mb" }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(setContext);

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

let server;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Helthcheck pass !.",
    success: true,
  });
});

app.use("/api/v1/admin", router);
app.use("/api/v1/event", eventRouter);

server = app.listen(PORT, async () => {
  try {
    await connectDB();
    console.log(`Server is running on port ${PORT}`);
  } catch (error) {
    console.error("Database connection failed:", error);
  }
});

process.on("SIGINT", () => {
  server.close(async () => {
    console.log("Server closed");
    await disconnectDB();
    process.exit(0);
  });
});

process.on("SIGTERM", () => {
  server.close(async () => {
    console.log("Server closed");
    await disconnectDB();
    process.exit(0);
  });
});