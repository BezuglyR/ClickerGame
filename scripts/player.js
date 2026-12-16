import { observer } from "./observer.js";

function createPlayer() {
    return {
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
    };
}

export let player = createPlayer();

function handSwing(hand) {
    hand.classList.add("swing");
}

function playSwing(hand) {
    setTimeout(handSwing, 3, hand);
    hand.classList.remove("swing");
};

observer.subscribe("playerReset", function() {
    player = createPlayer();
    document.getElementById("coins").textContent = player.gold;
    document.getElementById("hp-fill").style.width = "100%";
    document.getElementById("hp-text").textContent = player.hp + " / " + player.maxHp;
}) 

observer.subscribe("killMob", function(data) {
    player.gold += data.gold;
    let coins = document.getElementById("coins");
    coins.textContent = player.gold;
})

observer.subscribe("swing", function() {
    let hand = document.getElementsByClassName("hand")[0];
    playSwing(hand);
})

observer.subscribe("shopDamage", function() {
    player.damage += 1;
})

observer.subscribe("shopMaxHp", function() {
    player.hp = 100;
    document.getElementById("hp-fill").style.width = "100%";
    document.getElementById("hp-text").textContent = player.hp + " / " + player.maxHp;
})