const r = require("raylib");
const palette = require("./color-palatte");

const getFloor = (window) => {
  const floor = [];
  const COL_SIZE = 10;
  const FLOOR_LEVEL = 500;
  for (let col = 0; col < window.width / COL_SIZE; col++) {
    const element = {
      rec: {
        x: col * COL_SIZE,
        y: FLOOR_LEVEL,
        width: COL_SIZE,
        height: window.height - FLOOR_LEVEL,
      },
      color: palette.floor,
    };
    floor.push(element);
  }
  return floor;
};

const draw = (background) => {
  const { floor } = background;

  for (let col = 0; col < floor.length; col++) {
    r.DrawRectangleRec(floor[col].rec, floor[col].color);
  }
};

const initBackground = (window) => {
  const floor = getFloor(window);
  return { floor };
};

module.exports = { initBackground, draw };
