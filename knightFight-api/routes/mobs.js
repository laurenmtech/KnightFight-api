const router = require("express").Router();
const db = require("../database");
const { mob } = require("../schema");

router.get("/", async (request, response) => {
    try {
        const { rows } = await db.select().from(mob).orderBy(id);
        console.log(rows);
        response.json(rows);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: "database error" });
    }
});


module.exports = router;