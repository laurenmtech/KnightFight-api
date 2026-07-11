require("dotenv").config();
const db = require("./database");
const { game_data, fortune, knight, mob } = require("./schema");

async function seed() {
  console.log("Seeding knight_fight...");

  // Wipe existing rows first so re-running doesn't pile up duplicates.
  // Delete in REVERSE foreign-key order — children before parents —
  // or Postgres refuses (a game can't be deleted while knights reference it).
  await db.delete(knight);
  await db.delete(mob);
  await db.delete(fortune);
  await db.delete(game_data);

  // 1. The game (the parent). Insert first and capture its generated id —
  //    everything else needs it for game_id.
  const [game] = await db.insert(game_data).values({ max_active: 3 }).returning();
  console.log(`  game #${game.id}`);

  // 2. Fortunes — reference game_id. .returning() hands back the rows
  //    (with their new ids) so knights can point at them next.
  const fortunes = await db.insert(fortune).values([
    { name: "Blessing of Steel",  game_id: game.id, armor: 2, dtype: "D6",  hit_modifier: 1, hp_bonus: 5 },
    { name: "Fury of the Dragon", game_id: game.id, armor: 0, dtype: "D12", hit_modifier: 3, hp_bonus: 0 },
    { name: "Cloak of Shadows",   game_id: game.id, armor: 1, dtype: "D8",  hit_modifier: 2, hp_bonus: 2 },
    { name: "Grace of the Saint", game_id: game.id, armor: 3, dtype: "D4",  hit_modifier: 0, hp_bonus: 8 },
    { name: "Wrath of the Storm", game_id: game.id, armor: 1, dtype: "D10", hit_modifier: 2, hp_bonus: 3 },
  ]).returning();
  console.log(`  ${fortunes.length} fortunes`);

  // 3. Knights — reference BOTH game_id and fortune_id, so they come last
  //    among the "content" tables.
  const knights = await db.insert(knight).values([
    { name: "Sir Lancelot", game_id: game.id, fortune_id: fortunes[0].id, xp: 0,  is_active: true },
    { name: "Sir Gawain",   game_id: game.id, fortune_id: fortunes[1].id, xp: 10, is_active: true },
    { name: "Sir Percival", game_id: game.id, fortune_id: fortunes[2].id, xp: 5,  is_active: false },
    { name: "Sir Galahad",  game_id: game.id, fortune_id: fortunes[3].id, xp: 8,  is_active: true },
    { name: "Sir Tristan",  game_id: game.id, fortune_id: fortunes[4].id, xp: 3,  is_active: false },
  ]).returning();
  console.log(`  ${knights.length} knights`);

  // 4. Mobs — reference game_id only. Order among leaf tables doesn't matter.
  const mobs = await db.insert(mob).values([
    { name: "Goblin", game_id: game.id, armor: 0, damage: 2, damage_die: "D6",  hit_modifier: 0, max_hp: 8  },
    { name: "Orc",    game_id: game.id, armor: 1, damage: 3, damage_die: "D8",  hit_modifier: 1, max_hp: 15 },
    { name: "Troll",  game_id: game.id, armor: 2, damage: 5, damage_die: "D12", hit_modifier: 2, max_hp: 30 },
    { name: "Skeleton", game_id: game.id, armor: 1, damage: 2, damage_die: "D6",  hit_modifier: 1, max_hp: 10 },
    { name: "Dragon",   game_id: game.id, armor: 4, damage: 8, damage_die: "D20", hit_modifier: 3, max_hp: 50 },
  ]).returning();
  console.log(`  ${mobs.length} mobs`);

  console.log("Done.");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
