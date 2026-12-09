let slime = {
    name: "slime",
    damage: 5,
    hp: 20,

    attackForce() {
        return this.damage;
    },

    damageReceived(hit) {
        this.hp -= hit;
    }
}
let skeleton = {
    name: "skeleton",
    damage: 15,
    hp: 30,

    attackForce() {
        return this.damage;
    },

    damageReceived(hit) {
        this.hp -= hit;
    }
}

let golem = {
    name: "fire golem",
    damage: 25,
    hp: 45,

    damageReceived(hit) {
        this.hp -= hit;
    }
}

let fireDragon = {
    name: "fire dragon",
    damage: 50,
    hp: 80,

    damageReceived(hit) {
        this.hp -= hit;
    }
}

