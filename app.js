import express from "express";
import recordRoutes from "./routes/recordRoutes.js";
import dashboardRoutes from "./routes/dashboard.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  console.log("ROOT HIT");
  res.send("API is running 🚀");
});

app.get("/test", (req, res) => {
  console.log("TEST HIT");
  res.send("Test route working ✅");
});

app.use("/records", recordRoutes);
app.use("/dashboard", dashboardRoutes);

export default app;
