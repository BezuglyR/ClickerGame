import { createMobs, startMobAttacks, checkAllMobsIsAlife } from "./scripts/mob.js";
import { observer } from "./scripts/observer.js";
import { player } from "./scripts/player.js";
import { bgMusic } from "./scripts/sounds.js";

const levels = [
    { name: "slime", damage: 5, hp: 15, quantity: 3, drop: 5, location: "Болото" },
    { name: "skeleton", damage: 8, hp: 30, quantity: 3, drop: 10, location: "Печера" },
    { name: "golem", damage: 12, hp: 50, quantity: 3, drop: 15, location: "Пекло" },
    { name: "dragon", damage: 20, hp: 80, quantity: 1, drop: 50, location: "Пекло" },
]

let levelIndex = 0;
let mobs = {};
let levelModal = document.getElementById("level-modal");
let finishModal = document.getElementById("gameover-modal");
let hp1 = document.getElementsByClassName("hp-mob");
let btn1 = document.getElementById("pause-modal");

document.addEventListener("dragstart", function (event) {
    event.preventDefault();
});

observer.subscribe("levelPass", function () {
    levelModal.classList.remove("hidden");
})

observer.subscribe("gameOver", function () {
    finishModal.classList.remove("hidden");
})


function startLevel(index) {
    let level = levels[index];
    mobs = createMobs(level.name, level.damage, level.hp, level.quantity, level.drop);

    levelModal.classList.add("hidden");
    finishModal.classList.add("hidden");

    hp1[0].classList.remove("hidden");
    hp1[2].classList.remove("hidden");

    let levelName = document.getElementById("next-level-name");
    levelName.textContent = level.location;

    let tags = document.getElementsByClassName("mob");
    for (let i = 0; i < tags.length; i += 1) {
        if (tags[i].getAttribute("id").includes(level.name)) {
            tags[i].classList.remove("hidden");
        } else {
            tags[i].classList.add("hidden");
        }
    }

    let location = document.getElementById("location");
    location.textContent = level.location;

    let game = document.getElementById("game");
    if (index === 3) {
        game.setAttribute("class", `level${index}`);

        hp1[0].classList.add("hidden");
        hp1[2].classList.add("hidden");
    } else {
        game.setAttribute("class", `level${index + 1}`);
    }

    startMobAttacks(mobs);
}
let startScreen = document.getElementById("menu-modal");
startScreen.classList.remove("hidden");
player.state.pause = true;

startLevel(levelIndex);

document.addEventListener("keydown", function (event) {
    if (event.code === "KeyP") {
        if (player.state.pause) {
            player.state.pause = false;
            btn1.classList.add("hidden");
        } else {
            player.state.pause = true;
            btn1.classList.remove("hidden");
        }
    }
})
document.addEventListener("click", function (event) {
    let target = event.target.getAttribute("id");
    let targetClass = event.target.getAttribute("class");

      if (player.state.pause && !event.target.closest("button") && btn1.classList.contains("hidden")) {
        return;
    }

    if (target === "new-game-btn") {
        startScreen.classList.add("hidden");
        bgMusic.play();
    }
    if (target === "next-lvl-btn") {
        levelIndex += 1;
        startLevel(levelIndex);
    }

    if (target === "restart-btn") {
        levelIndex = 0;
        startLevel(levelIndex);
        let playerDead = document.getElementById("gameover-modal");
        playerDead.classList.add("hidden");
        observer.notify("playerReset");
    }

    if (targetClass === "pause-btn") {
        btn1.classList.remove("hidden");
        player.state.pause = true;
    } else {
        btn1.classList.add("hidden");
        player.state.pause = false;
    }

    if (targetClass !== "shop-item" && targetClass !== "pause-btn" && !event.target.closest("button")) {
        observer.notify("swing");
    }

    if (event.target.closest("button") && targetClass === "shop-item") {
        const priceSpan = event.target.querySelector("span.price");
        if (priceSpan.id === "price-damage") {
            observer.notify("shopDamage");
        } else if (priceSpan.id === "price-hp") {
            observer.notify("shopMaxHp");
        }
    }

    let mob = mobs[target];

    if (mob) {
        observer.notify("hit", { mob: mob, element: event.target });
        checkAllMobsIsAlife(mobs);
    }
})
