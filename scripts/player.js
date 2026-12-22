import { observer } from "./observer.js";


class Player {
    constructor(maxHp = 100, hp = 100, gold = 0, damage = 1) {
        this.maxHp = maxHp
        this.hp = hp
        this.gold = gold
        this.damage = damage
        this.hand = document.getElementById("hand");
        this.score = 0

        this.state = {
            pause: false,
            gameOver: false,
        }
        this.updateUi();
    }
    handSwing() {
        setTimeout(function () {
            this.hand.classList.add("swing");
        }, 3);
        this.hand.classList.remove("swing");
    }
    coins(quantity) {
        if (quantity < 0 && this.gold + quantity < 0) {
            console.log("Not enough money");
            return;
        }
        this.gold += quantity;
        this.updateUi();
    }
    addDamage(num) {
        this.damage += num;
        this.updateUi();
    }
    updateUi() {
        let hpPercent = Math.floor(Math.max(0, (this.hp / this.maxHp) * 100));

        document.getElementById("hp-fill").style.width = hpPercent + "%";
        document.getElementById("hp-text").textContent = hpPercent + ` / ${this.maxHp}`;
        document.getElementById("coins").textContent = this.gold;
        document.getElementById("player-damage").textContent = `Сила удару: ${this.damage}`;
    }
}

export let player = new Player();


observer.subscribe("swing", function () {
    player.handSwing();
})

observer.subscribe("playerDamage", function (damage) {
    player.hp -= damage;
    player.updateUi();

    if (player.hp <= 0) {
        player.gameOver = true;
        player.state.pause = true;
        let playerDead = document.getElementById("gameover-modal");
        playerDead.classList.remove("hidden");
    }
})

observer.subscribe("playerReset", function () {
    player = new Player();
})

observer.subscribe("takeCoin", function (gold) {
    player.coins(gold);
    player.score += gold;
})

observer.subscribe("shopDamage", function () {
    if(player.gold < 10){
        return;
    }

    player.addDamage(1);
    player.coins(-10);
})

observer.subscribe("shopMaxHp", function () {
    if(player.gold < 15) {
        return;
    }

    player.hp = 100;
    player.updateUi();
    player.coins(-15);
})

observer.subscribe("loadPlayer", function (loadPlayer) {
    player = new Player(
        loadPlayer.maxHp,
        loadPlayer.hp,
        loadPlayer.gold,
        loadPlayer.damage
    );
    player.score = loadPlayer.score || 0;
    player.state.pause = true;
});