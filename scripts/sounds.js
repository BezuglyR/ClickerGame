import { observer } from "./observer.js";



observer.subscribe("soundHit", function () {
    const music = document.getElementById("hitSound");
    music.play();
});