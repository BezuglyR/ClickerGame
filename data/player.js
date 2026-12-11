"use strict";

let player = {
    maxHp: 100,
    hp: 100,
    gold: 0,
    damage: 1,
    
    upgrades: {
        damage: 0,
        hp: 0,
    },
    state: {
        pause: false,
        gameOver: false,
        bonusActive: false,
    },
}