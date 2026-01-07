import express from "express";
import { authenticate, isAdmin } from "../middlewares/auth.middleware.js";
import { getAllUsers, getUserById, updateUser, deleteUser, createUser } from "../controllers/users.controller.js";

const router = express.Router();

router.get("/", authenticate, isAdmin, getAllUsers);
router.get("/:id", authenticate, getUserById);
router.put("/:id", authenticate, isAdmin, updateUser);
router.delete("/:id", authenticate, isAdmin, deleteUser);
router.post("/add", createUser);

export default router;

