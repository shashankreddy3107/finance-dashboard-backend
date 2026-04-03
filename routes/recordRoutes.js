import express from "express";
import Record from "../models/Record.js";
import { checkRole } from "../middleware/auth.js";

const router = express.Router();

// CREATE (admin only)
router.post("/", checkRole(["admin"]), async (req, res) => {
  try {
    const record = new Record(req.body);
    const saved = await record.save();
    res.json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET (all roles)
router.get("/", async (req, res) => {
  try {
    const records = await Record.find();
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
