import { createMobs } from "./scripts/mob.js";
import { observer } from "./scripts/observer.js";

const levels = [
    { name: "slime", damage: 5, hp: 15, quantity: 3, drop: 5, location: "Болото"},
    { name: "skeleton", damage: 8, hp: 30, quantity: 3, drop: 10, location: "Печера"},
    { name: "golem", damage: 12, hp: 50, quantity: 3, drop: 15, location: "Пекло"},
    { name: "fireDrogan", damage: 20, hp: 80, quantity: 1, drop: 50, location: "Пекло"},
]

document.addEventListener("dragstart", function (event) {
    event.preventDefault();
});


let levelIndex = 0;
let mobs = {};

function startLevel(index) {
    let level = levels[index];
    mobs = createMobs(level.name, level.damage, level.hp, level.quantity, level.drop);
}

startLevel(levelIndex);

document.addEventListener("click", function (event) {
    let target = event.target.getAttribute("id");
    let targetClass = event.target.getAttribute("class");

    if(targetClass !== "shop-item") {
        observer.notify("swing");
    }

    let mob = mobs[target];

    if (mob) {
        observer.notify("hit", { mob: mob, element: event.target });
    }
})