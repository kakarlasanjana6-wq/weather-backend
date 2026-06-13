const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();


/* =========================
   MIDDLEWARE
========================= */
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
}));

/* =========================
   MONGODB CONNECTION
========================= */
mongoose
    .connect("mongodb://127.0.0.1:27017/weatherTracker")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.error("MongoDB Connection Error:", err);
    });

/* =========================
   TEST ROUTE
========================= */
app.get("/", (req, res) => {
    res.send("Backend is running 🚀 (open http://localhost:5000)");
});

/* =========================
   WEATHER ROUTE
========================= */
app.get("/api/weather", (req, res) => {
    res.status(200).json({
        success: true,
        city: "Vijayawada",
        temp: 32,
        condition: "Sunny",
    });
});

/* =========================
   HISTORY ROUTES
========================= */
app.use("/api/history", require("./routes/History"));

/* =========================
   SERVER START
========================= */
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});