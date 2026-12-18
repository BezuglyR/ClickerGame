import { observer } from "./observer.js";


observer.subscribe("soundHit", function () {
    const hitSound = new Audio("sounds/hit.mp3");
    hitSound.volume = 0.1;
    hitSound.play();
});

observer.subscribe("damageReceieve", function () {
    const dmgSound = new Audio("sounds/damage.mp3");
    dmgSound.volume = 0.1;
    dmgSound.play();
});

export const bgMusic = new Audio("sounds/bgmusic.wav");
bgMusic.volume = 0.3;