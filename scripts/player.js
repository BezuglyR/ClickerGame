import { observer } from "./observer.js";

function createPlayer() {
    return {
        maxHp: 100,
        hp: 100,
        gold: 0,
        damage: 1,
        
        state: {
            pause: false,
            gameOver: false,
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

observer.subscribe("playerReset", function () {
    player = createPlayer();
    document.getElementById("coins").textContent = player.gold;
    document.getElementById("hp-fill").style.width = "100%";
    document.getElementById("hp-text").textContent = player.hp + " / " + player.maxHp;
    document.getElementById("player-damage").textContent = `Сила удару: ${player.damage}`;
})

observer.subscribe("killMob", function (data) {
    player.gold += data.gold;
    let coins = document.getElementById("coins");
    coins.textContent = player.gold;
})

observer.subscribe("swing", function () {
    let hand = document.getElementsByClassName("hand")[0];
    playSwing(hand);
})

observer.subscribe("shopDamage", function () {
    if (player.gold >= 10) {
        player.damage += 1;
        player.gold -= 10;
        document.getElementById("coins").textContent = player.gold;
        document.getElementById("player-damage").textContent = `Сила удару: ${player.damage}`;

    }


})

observer.subscribe("shopMaxHp", function () {

    if (player.gold >= 15) {
        player.hp = 100;
        document.getElementById("hp-fill").style.width = "100%";
        document.getElementById("hp-text").textContent = player.hp + " / " + player.maxHp;
        player.gold -= 15;
        document.getElementById("coins").textContent = player.gold;
    }
})