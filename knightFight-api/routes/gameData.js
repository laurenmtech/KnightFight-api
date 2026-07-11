const router = require("express").Router();
const db = require("../database");
const { game_data, fortune, knight, mob } = require("../schema");



//GET /api/games/:id --> the full game state
router.get("/:id", async (request, response) => {
    try {
        const { id } = request.params;
        const game = await db.select().from(game_data).where(eq(game_data.id, id));
        //.query("SELECT * FROM game_data WHERE id=$1", [id]);
        if(game.length === 0) {
            return response.status(404).json({ error: "game not found"}); 
        }
        const knights = await db.select().from(knight).where(eq(game_data.id, id));
        const fortunes = await db.select().from(fortune).where(eq(game_data.id, id));
        const monsters = await db.select().from(mob).where(eq(game_data.id, id));

        response.json({
            ...game[0],
            knights: knights,
            activeKnights: knights.filter(k => k.is_active), 
            fortunes: fortunes,
            monsters: monsters,
        });
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: "database error" });
    }
});

module.exports = router;