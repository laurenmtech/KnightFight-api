const DICE = { D4: 4, D6: 6, D8: 8, D10: 10, D12: 12, D20: 20 };

function roll(diceType) {
    const sides = DICE[diceType];
    if (!sides) throw new Error(`unknown dice type: ${diceType}`);
    return Math.floor(Math.random() * sides) + 1;
}

module.exports = { DICE, roll };