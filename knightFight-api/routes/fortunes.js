const router = require("express").Router();
const db = require("../database");
const { fortune } = require("../schema");

router.get("/", async (request, response) => {
    try {
        const { rows } = await db.select().from(fortune).orderBy(fortune.id);
        response.json(rows);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: "database error" });
    }
});

router.get("/:id", async (request, response) => {
    const id = request.params.id;
    try {
        const result = await db.select().from(fortune).where(eq(fortune.id, id));
        if (result.length === 0) {
            return response.status(404).json({ error: "fortune not found"});
        }
        response.json(result[0]);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: "database error" });
    }
});

module.exports = router;