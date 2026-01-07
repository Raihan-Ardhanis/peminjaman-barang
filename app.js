import express from "express";
import app from "./app.js";
import dotenv from "dotenv";
import { register, login } from "./controllers/auth.controller.js";

import inventoryRoutes from "./routes/inventory.route.js";
import borrowRoutes from "./routes/borrow.route.js";
import reportRoutes from "./routes/report.route.js";
import usersRoutes from "./routes/users.route.js";

dotenv.config();
const app = express();



app.post("/api/auth/register", register);
app.post("/api/auth/login", login);


app.use("/api/users", usersRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/inventory", borrowRoutes);
app.use("/api/inventory", reportRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API Inventaris Barang Sekolah Aktif" });
});

export default app;
