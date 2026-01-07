import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { borrowItem, returnItem } from "../controllers/borrow.controller.js";

const router = express.Router();

router.post("/", authenticate, borrowItem);
router.post("/return", authenticate, returnItem);

export default router;
