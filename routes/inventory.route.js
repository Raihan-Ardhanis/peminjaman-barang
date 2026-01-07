import express from "express";
import { authenticate, isAdmin } from "../middlewares/auth.middleware.js";
import { addInventory, updateInventory, getInventory } from "../controllers/inventory.controller.js";

const router = express.Router();

router.post("/", authenticate, isAdmin, addInventory);
router.put("/:id", authenticate, isAdmin, updateInventory);
router.get("/:id", authenticate, getInventory);

export default router;
