import express from "express";
import { authenticate, isAdmin } from "../middlewares/auth.middleware.js";
import { usageReport, borrowAnalysis } from "../controllers/report.controller.js";

const router = express.Router();

// Laporan penggunaan barang (periode tertentu)
router.post("/usage-report", authenticate, isAdmin, usageReport);

// Analisis barang paling sering dipinjam & telat dikembalikan
router.post("/borrow-analysis", authenticate, isAdmin, borrowAnalysis);

export default router;