import { createMobs, mobHit } from "./scripts/mob.js";
import { observer } from "./scripts/observer.js";

const levels = [
    { name: "slime", damage: 5, hp: 15, quantity: 3, drop: 5, location: "Болото" },
    { name: "skeleton", damage: 8, hp: 30, quantity: 3, drop: 10, location: "Печера" },
    { name: "golem", damage: 12, hp: 50, quantity: 3, drop: 15, location: "Пекло" },
    { name: "dragon", damage: 20, hp: 80, quantity: 1, drop: 50, location: "Пекло" },
]

document.addEventListener("dragstart", function (event) {
    event.preventDefault();
});


let levelIndex = 0;
let mobs = {};

function startLevel(index) {
    let level = levels[index];
    mobs = createMobs(level.name, level.damage, level.hp, level.quantity, level.drop);
    console.log(mobs)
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
        let hp1 = document.getElementsByClassName("hp-mob");
        hp1[0].classList.add("hidden");
        hp1[2].classList.add("hidden");
    } else {
        game.setAttribute("class", `level${index + 1}`);
    }

}

startLevel(levelIndex);


Object.keys(mobs).forEach(function (key) {
    setInterval(mobHit, 1000, mobs[key]);
})


document.addEventListener("click", function (event) {
    let target = event.target.getAttribute("id");
    let targetClass = event.target.getAttribute("class");
    let btn1 = document.getElementById("pause-modal");

    if (targetClass === "pause-btn") {
        btn1.classList.remove("hidden");
    } else {
        btn1.classList.add("hidden");
    }

    if (targetClass !== "shop-item" && targetClass !== "pause-btn") {
        observer.notify("swing");
    }

    let mob = mobs[target];

    if (mob) {
        observer.notify("hit", { mob: mob, element: event.target });
    }
})

