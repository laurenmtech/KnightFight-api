const router = require("express").Router();
const { eq } = require("drizzle-orm");
const db = require("../database");
const { battles, knight, mob, fortune } = require("../schema");
const { knightStartingHp } = require("../services/combat");


router.get("/:id", async (request, response) => {
    const id = request.params.id;
    try {
        const result = await db.select().from(battles).where(eq(battles.id, id));
        if (result.length === 0) {
            return response.status(404).json({ error: 'battle not found' });
        }
        response.json(result[0]);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: "database error" });
    }
});

router.post("/", async (request, response) => {
    const { knight_id, mob_id } = request.body;

    if (!knight_id || !mob_id ) {
        return response.status(400).json({ error: "knight and mob are required "});
    }
    try {
        const knightRows = await db.select().from(knight).where(eq(knight.id, knight_id));
        if (knightRows.length === 0) {
            return response.status(404).json({ error: "knight not found" });
        }
        const theKnight = knightRows[0];

        const mobRows = await db.select().from(mob).where(eq(mob.id, mob_id));
        if (mobRows.length === 0){
            return response.status(404).json({ error: "mob not found" });
        }
        const theMob = mobRows[0];
        const fortuneRows = await db.select().from(fortune).where(eq(fortune.id, theKnight.fortune_id));
        const theFortune = fortuneRows[0];

        const [battle] = await db.insert(battles).values({
            game_id: theKnight.game_id, 
            knight_id: theKnight.id,
            mob_id: theMob.id,
            knight_hp: knightStartingHp({ xp: theKnight.xp, hp_bonus: theFortune?.hp_bonus }),
            mob_hp: theMob.max_hp,
            turn: 0,
            status: "active",
        }).returning();
        response.status(201).json(battle);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: "database error" });
    }
});

module.exports = router;