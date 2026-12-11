"use strict";

function Mob(name, damage, hp) {
    this.name = name;
    this.damage = damage;
    this.hp = hp;
    this.maxHp = hp;

    this.hit = function(hit) {
        this.hp -= hit;
    }

    this.attack = function() {
        return this.damage;
    }
}