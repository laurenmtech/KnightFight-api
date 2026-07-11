const router = require("express").Router();
const db = require("../database");
const { knight } = require("../schema");

router.get("/", async (request, response) => {
    try {
        const { rows } = await db.select().from(knight).orderBy(knight.id);
        response.json(rows);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: "database error" });
    }
});

router.get("/:id", async (request, response) => {
    const id = request.params.id;
    try {
        const result = await db.select().from(knight).where(eq(knight.id, id));
        if (result.length === 0) {
            return response.status(404).json({ error: "knight not found"});
        }
        response.json(result[0]);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: "database error" });
    }
});

router.post("/:id/activate", async (request, response) => {
    const id = request.params.id;
    try {
        const result = await db.update(knight).set({ is_active: true }).where(eq(knight.id, id)).returning();
        if (result.length === 0) {
            return response.status(404).json({ error: "knight not found" });
        }
        response.json(result[0]);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: "database error" });
    }
});

router.post("/:id/deactivate", async(request, response) => {
    const id = request.params.id;
    try {
        const result = await db.update(knight).set({ is_active: false }).where(eq(knight.id, id)).returning();
        if(result.length === 0) {
            return response.status(404).json({ error: "knight not found" });
        }
        response.json(result[0]);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: "database error" });
    }
});

router.post("/:id/add-xp");

module.exports = router;