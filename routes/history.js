const express = require("express");
const router = express.Router();
const SearchHistory = require("../models/SearchHistory");

// Save searched city
router.post("/", async (req, res) => {
    try {
        const { city } = req.body;

        const history = new SearchHistory({ city });
        await history.save();

        res.status(201).json(history);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get recent searches
router.get("/", async (req, res) => {
    try {
        const history = await SearchHistory.find()
            .sort({ searchedAt: -1 })
            .limit(10);

        res.json(history);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;