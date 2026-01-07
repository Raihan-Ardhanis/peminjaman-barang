
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import userRoutes from "./routes/users.route.js";
import borrowRoutes from "./routes/borrow.route.js";
import inventoryRoutes from "./routes/inventory.route.js";
import reportRoutes from "./routes/report.route.js";
import { register, login } from "./controllers/auth.controller.js";

const app = express();
app.use(express.json());
app.post("/api/auth/register", register);
app.post("/api/auth/login", login);

app.use("/api/users", userRoutes);
app.use("/api/borrow", borrowRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/report", reportRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
});
