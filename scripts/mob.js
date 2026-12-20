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

        this.updateUi();
    }

    hit(hit) {
        this.hp -= hit;
    }
    attack() {
        return this.damage;
    }
    updateUi() {
        let hpFill = this.mobTag.parentElement.querySelector(".hp-fill-mob");
        let hpPercent = Math.max(0, (this.hp / this.maxHp) * 100);
        hpFill.style.width = hpPercent + "%";

        let aliveSrc = this.mobTag.src.replace("_dead.svg", ".svg");
        if (this.isAlive) {
            this.mobTag.src = aliveSrc;
        } else {
            this.mobTag.src = aliveSrc.replace(".svg", "_dead.svg");
        }
    }
}

let levelResolved = false;

export function createMobs(type, damage, hp, quantity, drop) {
    let mobs = {};
    levelResolved = false;

    for (let i = 1; i < quantity + 1; i += 1) {
        let name = type + i;
        mobs[name] = new Mob(name, damage, hp, drop);
    }
    return mobs;
}

export const startMobAttacks = (function () {
    let mobIntervals = [];
    let mobTimeouts = [];

    return function (mobs) {
        mobTimeouts.forEach(function (id) {
            clearTimeout(id);
        });
        mobIntervals.forEach(function (id) {
            clearInterval(id);
        });
        mobTimeouts = [];
        mobIntervals = [];

        Object.keys(mobs).forEach(function (key) {
            let timeoutId = setTimeout(function () {
                let id = setInterval(mobHit, 1000, mobs[key]);
                mobIntervals.push(id);
            }, getRandomArbitrary(500, 1500));
            mobTimeouts.push(timeoutId);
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
    observer.notify("playerDamage", mob.damage);
    flash.classList.toggle("active");
    observer.notify("soundDamage");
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

    if (deadMobs === Object.keys(mobs).length && !levelResolved) {
        levelResolved = true;
        if (isDragon) {
            observer.notify("gameOver");
        } else {
            observer.notify("levelPass");
        }
    }
}

observer.subscribe("hit", function (data) {
    if (!data.mob.isAlive) {
        return;
    }

    data.mob.hit(player.damage);
    observer.notify("soundHit");

    if (data.mob.hp <= 0) {
        data.mob.isAlive = false;

        let box = data.mob.mobTag.getBoundingClientRect();
        let x = box.left + "px";
        let y = (box.bottom - 40) + "px";

        let coin = document.createElement("div");
        coin.className = "item item-coin";
        coin.style.top = y;
        coin.style.left = x;
        document.getElementById("items").appendChild(coin);
    }

    data.mob.updateUi();
});