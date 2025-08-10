import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authsRoute from "./routes/authsRoute.js";
import connectDB from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 3000;

dotenv.config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration to allow the Vite dev server (any localhost port)
app.use(cors());

app.use("/api/v1/auth", authsRoute);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  connectDB();
});
