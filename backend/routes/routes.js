import express from "express";
const router = express.Router();

import {
  createJournal,
  getEntries,
  analyzeJournal,
  getInsights
} from "../controllers/journal.controller.js"

router.post("/", createJournal);
router.get("/:userId", getEntries);
router.post("/analyze", analyzeJournal);
router.get("/insights/:userId", getInsights);

export default router;