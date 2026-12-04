const r = require("raylib");
const palette = require("./color-palatte");
const { randomBetween } = require("./math");

const spikes = {
  1: null,
  2: null,
  3: null,
  4: {
    rec: {
      x: 500,
      y: 500,
      height: 10,
      width: 20,
    },
    color: r.RED,
    trigger: 500 - 30,
  },
};

const drawDoor = (door) => {
  r.DrawRectangleRec(door, r.WHITE);
};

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

const drawSpikes = (spike) => {
  if (!spike) return;

  r.DrawRectangleRec(spike.rec, spike.color);
};

const draw = (background, player) => {
  const { floor, door, spikes } = background;

  for (let col = 0; col < floor.length; col++) {
    r.DrawRectangleRec(floor[col].rec, floor[col].color);
  }
  drawDoor(door[player.level].rec);
  drawSpikes(spikes[player.level]);
};

const initBackground = (window) => {
  const fakeFloor = {
    1: {
      x1: 70,
      x2: 80,
      trigger: 600,
      isTriggered: false,
    },
    2: {
      x1: 50,
      x2: 60,
      trigger: 400,
      isTriggered: false,
    },
    3: {
      x1: 80,
      x2: 90,
      trigger: 650,
      isTriggered: false,
    },
    4: {
      x1: 0,
      x2: 0,
      trigger: 650,
      isTriggered: false,
    },
    5: {
      x1: 0,
      x2: 0,
      trigger: 650,
      isTriggered: false,
    },
  };
  const floor = getFloor(window);
  const door = {
    1: {
      rec: {
        x: 1400,
        y: 500 - 80,
        width: 80,
        height: 80,
      },
    },
    2: {
      rec: {
        x: 1400,
        y: 500 - 80,
        width: 80,
        height: 80,
      },
    },
    3: {
      rec: {
        x: 1400,
        y: 500 - 80,
        width: 80,
        height: 80,
      },
    },
    4: {
      rec: {
        x: 1400,
        y: 500 - 80,
        width: 80,
        height: 80,
      },
    },
    5: {
      rec: {
        x: 1400,
        y: 500 - 80,
        width: 80,
        height: 80,
      },
    },
  };
  return { floor, fakeFloor, door, spikes };
};

const updateFakeFloor = (background, key) => {
  for (
    let col = background.fakeFloor[key].x1;
    col < background.fakeFloor[key].x2;
    col++
  ) {
    const element = background.floor[col];
    element.rec.y += 20;
  }
};

const update = (world) => {
  const { background, player, game } = world;

  if (player.rec.x > background.fakeFloor[game.obstacle].trigger)
    background.fakeFloor[game.obstacle].isTriggered = true;

  if (background.fakeFloor[game.obstacle].isTriggered) {
    updateFakeFloor(background, game.obstacle);
  }
};

module.exports = { initBackground, draw, update };
