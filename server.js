import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { fileURLToPath } from "url";
import path from "path";
import authRoutes from "./routes/auth.routes.js";
import videoRoutes from "./routes/video.routes.js";
import photoRoutes from "./routes/photo.routes.js";
import subscribeRoutes from "./routes/subscribe.routes.js";
import adminSubscribeRoutes from "./routes/subscribe.routes.js";
import contactRoutes from "./routes/contact.routes.js";




dotenv.config();

const app = express();


// app.use("/uploads", express.static(path.join(process.cwd(),"uploads")));


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors({
  origin: true, // allow localhost:4200 automatically
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));


app.use(express.json());

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));

app.use("/api/admin", authRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/photos", photoRoutes);
app.use("/api/subscribe", subscribeRoutes);
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
res.json({ status: "API Running" });
});

app.use("/api/admin/subscribers", adminSubscribeRoutes);


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
