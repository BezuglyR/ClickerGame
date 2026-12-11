"use strict";


let hand = document.getElementsByClassName("hand")[0];


function handSwing() {
    hand.classList.add("swing");
}

function playSwing() {
    setTimeout(handSwing, 3);
    hand.classList.remove("swing");
};

document.addEventListener("click", playSwing);

document.addEventListener("dragstart", function(event) {
    event.preventDefault();
});


let slime1 = new Mob("slime1", 5, 15);
let slime2 = new Mob("slime2", 5, 15);
let slime3 = new Mob("slime3", 5, 15);


let deadMob = function(mob, target, src) {
    if(mob.hp === 0) {
        target.src = src.slice(0, -4) + "_dead.svg"
    }
}



document.addEventListener("click", function(event) {
    let target = event.target.getAttribute("id");
    switch(target){
        case slime1.name: {
            slime1.hit(player.damage);
            const hpFill1 = event.target.parentElement.querySelector(".hp-fill-mob");
            const hpPercent1 = Math.max(0, (slime1.hp / slime1.maxHp) * 100);
            hpFill1.style.width = hpPercent1 + "%";
            deadMob(slime1, event.target, event.target.src);
            break;
        }
        case slime2.name:
            slime2.hit(player.damage);
            const hpFill2 = event.target.parentElement.querySelector(".hp-fill-mob");
            const hpPercent2 = Math.max(0, (slime2.hp / slime2.maxHp) * 100);
            hpFill2.style.width = hpPercent2 + "%";
            deadMob(slime2, event.target, event.target.src);
            break;
        case slime3.name:
            slime3.hit(player.damage);
            const hpFill3 = event.target.parentElement.querySelector(".hp-fill-mob");
            const hpPercent3 = Math.max(0, (slime3.hp / slime3.maxHp) * 100);
            hpFill3.style.width = hpPercent3 + "%";
            deadMob(slime3, event.target, event.target.src);
            break;
        default:
            break;
    }
})