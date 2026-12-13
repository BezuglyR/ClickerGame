import { observer } from "./observer.js";
import { player } from "./player.js";

function Mob(name, damage, hp, drop) {
    this.name = name;
    this.damage = damage;
    this.hp = hp;
    this.maxHp = hp;
    this.drop = drop;
    this.isAlive = true;

    this.hit = function (hit) {
        this.hp -= hit;
    }

    this.attack = function () {
        return this.damage;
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

export function mobHit(mob) {
    if (mob.isAlive) {
        player.hp -= mob.damage;
        const hpFill = document.getElementById("hp-fill");
        const hpText = document.getElementById("hp-text");
        const hpPercent = Math.floor(Math.max(0, (player.hp / player.maxHp) * 100));

        hpFill.style.width = hpPercent + "%";
        hpText.textContent = hpPercent + " / 100";

        if (player.hp <= 0) {
            let playerDead = document.getElementById("gameover-modal");
            playerDead.classList.remove("hidden");
        }
    }


}

observer.subscribe("hit", function (data) {
    data.mob.hit(player.damage);

    const hpFill = data.element.parentElement.querySelector(".hp-fill-mob");
    const hpPercent = Math.max(0, (data.mob.hp / data.mob.maxHp) * 100);

    hpFill.style.width = hpPercent + "%";

    if (data.mob.hp <= 0) {
        data.mob.isAlive = false;
        data.element.src = data.element.src.slice(0, -4) + "_dead.svg";
        observer.notify("killMob", { gold: data.mob.drop });
    }
});
