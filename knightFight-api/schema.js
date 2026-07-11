const { pgTable, serial, text, integer, boolean } = require("drizzle-orm/pg-core");

const game_data = pgTable("game_data", {
    id: serial("id").primaryKey(),
    max_active: integer("max_active"),
});

const fortune = pgTable("fortune", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    game_id: integer("game_id").references(() => game_data.id),
    armor: integer("armor"),
    dtype: text("dtype"),
    hit_modifier: integer("hit_modifier"),
    hp_bonus: integer("hp_bonus"),
});

const knight = pgTable("knight", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    game_id: integer("game_id").references(() => game_data.id),
    fortune_id: integer("fortune_id").references(() => fortune.id),
    xp: integer("xp").default(0),
    is_active: boolean("is_active").default(false),
});

const mob = pgTable("mob", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    game_id: integer("game_id").references(() => game_data.id),
    armor: integer("armor"),
    damage: integer("damage"),
    damage_die: text("damage_die"),
    hit_modifier: integer("hit_modifier"),
    max_hp: integer("max_hp"),
});

const battles = pgTable("battles", {
    id: serial("id").primaryKey(),
    game_id: integer("game_id").references(() => game_data.id),
    knight_id: integer("knight_id").references(() => knight.id),
    mob_id: integer("mob_id").references(() => mob.id),
    knight_hp: integer("knight_hp"),
    mob_hp: integer("mob_hp"),
    turn: integer("turn"),
    status: text("status"),
})

module.exports = { game_data, fortune, knight, mob, battles };