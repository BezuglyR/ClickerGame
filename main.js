import { createMobs, startMobAttacks, checkAllMobsIsAlife } from "./scripts/mob.js";
import { observer } from "./scripts/observer.js";
import { player } from "./scripts/player.js";
import { bgMusic } from "./scripts/sounds.js";

const levels = [
    { name: "slime", damage: 2, hp: 15, quantity: 3, location: "Болото" },
    { name: "skeleton", damage: 5, hp: 30, quantity: 3, location: "Печера" },
    { name: "golem", damage: 8, hp: 50, quantity: 3, location: "Пекло" },
    { name: "dragon", damage: 20, hp: 300, quantity: 1, location: "Пекло" },
]

const drop = [5, 10, 15, 50];

let levelIndex = 0;
let mobs = {};
let levelModal = document.getElementById("level-modal");
let finishModal = document.getElementById("gameover-modal");
let hp1 = document.getElementsByClassName("hp-mob");
let btn1 = document.getElementById("pause-modal");
let coins = document.getElementsByClassName("item-coin");
let loadScore = localStorage.getItem("clickerScore") || 0;


let scores = document.getElementsByClassName("best-score");
for(let i = 0; i < scores.length; i += 1) {
    scores[i].textContent = `Рекорд: ${loadScore}`;
}

// document.addEventListener("dragstart", function (event) {
//     event.preventDefault();
// });

observer.subscribe("levelPass", function () {
    if (coins.length) {
        setTimeout(function () {
            levelModal.classList.remove("hidden");
        }, 5000)
    } else {
        levelModal.classList.remove("hidden");
    }
})

observer.subscribe("gameOver", function () {
    player.state.pause = true;
    finishModal.classList.remove("hidden");
})


function saveGame() {
    if (player.hp <= 0) {
        localStorage.removeItem("clickerSave");
        return;
    }
    let savedMobs = {};
    Object.keys(mobs).forEach(function (name) {
        savedMobs[name] = {
            hp: mobs[name].hp,
            isAlive: mobs[name].isAlive,
        };
    });
    let save = {
        player: {
            maxHp: player.maxHp,
            hp: player.hp,
            gold: player.gold,
            damage: player.damage,
            score: player.score,
        },
        levelIndex: levelIndex,
        mobs: savedMobs,
    };
    localStorage.setItem("clickerSave", JSON.stringify(save));
}

function readSave() {
    return JSON.parse(localStorage.getItem("clickerSave"));
}

function loadGame(index) {
    let load = readSave();
    if (load) {
        observer.notify("loadPlayer", load.player);
        let level = levels[load.levelIndex];
        levelIndex = load.levelIndex;

        mobs = createMobs(level.name, level.damage, level.hp, level.quantity);
        Object.keys(mobs).forEach(function (name) {
            if (load.mobs && load.mobs[name]) {
                mobs[name].hp = load.mobs[name].hp;
                mobs[name].isAlive = load.mobs[name].isAlive;
                mobs[name].updateUi();
            }
        });
    } else {
        levelIndex = index;
        let level = levels[index];
        mobs = createMobs(level.name, level.damage, level.hp, level.quantity, level.drop);
    }
}

function startLevel(index) {
    loadGame(index);
    index = levelIndex;
    let level = levels[index];

    while (coins.length > 0) {
        coins[0].remove();
    }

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

    if (startScreen.classList.contains("hidden")) {
        checkAllMobsIsAlife(mobs);
    }
}
let startScreen = document.getElementById("menu-modal");
startScreen.classList.remove("hidden");
player.state.pause = true;

if (!readSave()) {
    document.getElementById("continue-btn").classList.add("hidden");
}

setInterval(saveGame, 1000);
startLevel(levelIndex);

document.addEventListener("keydown", function (event) {
    if (event.code === "KeyP") {
        if (
            !startScreen.classList.contains("hidden")
            || !finishModal.classList.contains("hidden")
            || !levelModal.classList.contains("hidden")
        ) {
            return;
        }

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

    if (!startScreen.classList.contains("hidden")) {
        if (target !== "new-game-btn" && target !== "continue-btn") {
            return;
        }
    }

    if (!finishModal.classList.contains("hidden") && target !== "restart-btn") {
        return;
    }

    if (player.state.pause && !event.target.closest("button") && btn1.classList.contains("hidden")) {
        return;
    }

    if (targetClass === "item item-coin") {
        event.target.remove();
        observer.notify("takeCoin", drop[levelIndex]);
        if (player.score > Number(loadScore)) {
            loadScore = player.score;
            localStorage.setItem("clickerScore", String(loadScore));

            for (let i = 0; i < scores.length; i += 1) {
                scores[i].textContent = `Рекорд: ${loadScore}`;
            }
        }
        saveGame();
    }

    if (target === "new-game-btn") {
        startScreen.classList.add("hidden");
        bgMusic.play();
        localStorage.removeItem("clickerSave");
        levelIndex = 0;
        observer.notify("playerReset");
        startLevel(levelIndex);
    } else if (target === "continue-btn") {
        if (!readSave()) {
            return;
        }
        startScreen.classList.add("hidden");
        bgMusic.play();
        loadGame(levelIndex);
        startLevel(levelIndex);
        player.state.pause = false;
    }

    if (target === "next-lvl-btn") {
        localStorage.removeItem("clickerSave");
        levelIndex += 1;
        startLevel(levelIndex);
        saveGame();
    }

    if (target === "restart-btn") {
        localStorage.removeItem("clickerSave");
        levelIndex = 0;
        startLevel(levelIndex);

        let playerDead = document.getElementById("gameover-modal");
        playerDead.classList.add("hidden");
        observer.notify("playerReset");
    }

    if (targetClass === "pause-btn") {
        btn1.classList.remove("hidden");
        player.state.pause = true;
    } else if (!btn1.classList.contains("hidden") && event.target.closest("#pause-modal")) {
        btn1.classList.add("hidden");
        player.state.pause = false;
    }

    if (player.state.pause) {
        return;
    }

    if (
        targetClass !== "shop-item"
        && targetClass !== "pause-btn"
        && !event.target.closest("button")
        && targetClass !== "item item-coin"
    ) {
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
