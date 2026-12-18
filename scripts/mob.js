import { observer } from "./observer.js";
import { player } from "./player.js";


class Mob {
    constructor(name, damage, hp) {
        this.name = name;
        this.damage = damage;
        this.hp = hp;
        this.maxHp = hp;
        this.isAlive = true;

        this.mobTag = document.getElementById(name);

        this.changeHp();
        this.mobDead();
    }

    hit(hit) {
        this.hp -= hit;
    }
    attack() {
        return this.damage;
    }
    changeHp() {
        let hpFill = this.mobTag.parentElement.querySelector(".hp-fill-mob");
        let hpPercent = Math.max(0, (this.hp / this.maxHp) * 100);

        hpFill.style.width = hpPercent + "%";
    }
    mobDead() {
        if(this.isAlive) {
            this.mobTag.src = this.mobTag.src.replace("_dead.svg", ".svg");
        } else {
            this.mobTag.src = this.mobTag.src.replace(".svg", "_dead.svg");
        }
    }
}

export function createMobs(type, damage, hp, quantity, drop) {
    let mobs = {};

    for (let i = 1; i < quantity + 1; i += 1) {
        let name = type + i;
        mobs[name] = new Mob(name, damage, hp, drop);
    }
    return mobs;
}

export const startMobAttacks = (function () {
    let mobIntervals = [];

    return function (mobs) {
        mobIntervals.forEach(function (id) {
            clearInterval(id);
        });
        mobIntervals = [];

        Object.keys(mobs).forEach(function (key) {
            setTimeout(function () {
                let id = setInterval(mobHit, 1000, mobs[key]);
                mobIntervals.push(id);
            }, getRandomArbitrary(500, 1500))
        });
    };
})();

function getRandomArbitrary(min, max) {
    return Math.random() * (max - min) + min;
}

let flash = document.getElementById("damage-flash");

export function mobHit(mob) {
    if (player.state.pause || !mob.isAlive) {
        return;
    }
    flash.classList.toggle("active");
    observer.notify("damageReceieve");
    player.hp -= mob.damage;
    const hpFill = document.getElementById("hp-fill");
    const hpText = document.getElementById("hp-text");
    const hpPercent = Math.floor(Math.max(0, (player.hp / player.maxHp) * 100));

    hpFill.style.width = hpPercent + "%";
    hpText.textContent = hpPercent + " / 100";

    if (player.hp <= 0) {
        player.state.pause = true;
        let playerDead = document.getElementById("gameover-modal");
        playerDead.classList.remove("hidden");
    }
}

export function checkAllMobsIsAlife(mobs) {
    let deadMobs = 0;
    let isDragon = false;
    Object.keys(mobs).forEach(function (key) {
        if (!mobs[key].isAlive) {
            deadMobs += 1;
        }
        if (mobs[key].name === "dragon1") {
            isDragon = true;
        }
    })

    if (deadMobs === Object.keys(mobs).length) {


        if (isDragon) {
            observer.notify("gameOver");
        } else {
            observer.notify("levelPass");
        }
    }
}

observer.subscribe("hit", function (data) {
    data.mob.hit(player.damage);
    observer.notify("soundHit");

    data.mob.changeHp();

    if (data.mob.hp <= 0) {
        data.mob.isAlive = false;
        data.mob.mobDead();

        let x = data.mob.mobTag["x"] + "px";
        let y = (data.mob.mobTag["y"] * 1.4) + "px";

        let coin = document.createElement("div");
        coin.className = "item item-coin";
        coin.style.top = y;
        coin.style.left = x;
        document.getElementById("items").appendChild(coin);
    }
});