const { isColliding } = require("../lib/math.js");

const rect1 = {
    x: 120,
    y: 72,
    width: 32,
    height: 48,
}

const rect2 = {
    x: 136,
    y: 72,
    width: 32,
    height: 48,
}

console.log(isColliding(rect1, rect2));