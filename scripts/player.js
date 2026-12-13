import { observer } from "./observer.js";

export let player = {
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

function handSwing(hand) {
    hand.classList.add("swing");
}

function playSwing(hand) {
    setTimeout(handSwing, 3, hand);
    hand.classList.remove("swing");
};

observer.subscribe("killMob", function(data) {
    player.gold += data.gold;
    let coins = document.getElementById("coins");
    coins.textContent = player.gold;
})

observer.subscribe("swing", function() {
    let hand = document.getElementsByClassName("hand")[0];
    playSwing(hand);
})