const express = require("express");
const cors = require("cors");
const items = require("./data/items");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// GET /api/items — Returns items, optionally filtered by search query
app.get("/api/items", (req, res) => {
    const { search } = req.query;

    if (!search || search.trim() === "") {
        return res.json({
            success: true,
            count: items.length,
            data: items,
        });
    }

    const query = search.toLowerCase().trim();

    const filtered = items.filter((item) => {
        return (
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query) ||
            item.tags.some((tag) => tag.toLowerCase().includes(query))
        );
    });

    res.json({
        success: true,
        count: filtered.length,
        data: filtered,
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`🚀 Vibe Dashboard API running at http://localhost:${PORT}`);
});
