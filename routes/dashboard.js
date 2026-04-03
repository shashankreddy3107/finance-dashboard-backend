import express from "express";
import Record from "../models/Record.js";

const router = express.Router();

router.get("/summary", async (req, res) => {
  try {
    console.log("Dashboard route hit ✅");

    // SAFE QUERY (IMPORTANT CHANGE)
    const records = await Record.find().maxTimeMS(2000);

    let totalIncome = 0;
    let totalExpense = 0;

    for (let i = 0; i < records.length; i++) {
      if (records[i].type === "income") {
        totalIncome += records[i].amount;
      } else {
        totalExpense += records[i].amount;
      }
    }

    return res.json({
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      totalRecords: records.length,
    });

  } catch (error) {
    console.log("ERROR:", error);
    return res.status(500).json({
      message: "Dashboard error",
      error: error.message,
    });
  }
});

export default router;
