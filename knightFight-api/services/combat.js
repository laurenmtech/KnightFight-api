//holds the rules of a fight. given the state of a battle, this determines who rolls, who hits, how much damage, and whether anyone died
//roll to hit
//if it hits, roll damage_die for damage
//subtract from defenders HP
//decide the outcome

const { game_data, knight, fortune, mob, battles } = require("../schema");
const { DICE, roll } = require("./dice");

// Every knight starts a fight with this many hit points before their
// fortune's hp_bonus and level bonus are added on top. There's no max_hp
// column on the knight, so the base lives here as the single source of truth.
const BASE_HP = 20;

// Knight progression is level-banded: every XP_PER_LEVEL xp earns one level,
// and each level grants HP_PER_LEVEL extra hit points. So winning fights
// (which awards xp) makes a knight tougher in bands, not smoothly.
const XP_PER_LEVEL = 10;
const HP_PER_LEVEL = 5;

// A knight's level, derived from earned xp. Level 0 at 0 xp.
function knightLevel(xp = 0) {
  return Math.floor(xp / XP_PER_LEVEL);
}

// A knight's starting HP for a fresh battle:
//   base  +  fortune's hp_bonus  +  (level × per-level bonus)
function knightStartingHp({ xp = 0, hp_bonus = 0 } = {}) {
  return BASE_HP + hp_bonus + knightLevel(xp) * HP_PER_LEVEL;
}

module.exports = { BASE_HP, XP_PER_LEVEL, HP_PER_LEVEL, knightLevel, knightStartingHp };

