const r = require("raylib");
const palette = require("./color-palatte");

const fakeFloor = {
  1: {
    x1: 70,
    x2: 80,
  },
  2: {
    x1: 50,
    x2: 60,
  },
  3: {
    x1: 80,
    x2: 90,
  },
  4: {
    x1: 0,
    x2: 0,
  },
};

const spikes = {
  4: {
    rec: {
      x: 500,
      y: 500,
      height: 10,
      width: 20,
    },
    color: r.RED,
    trigger: 500 - 30,
  }
}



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

const draw = (background, player) => {
  const { floor, door } = background;

  for (let col = 0; col < floor.length; col++) {
    r.DrawRectangleRec(floor[col].rec, floor[col].color);
  }
  drawDoor(door[player.level].rec);
};

const initBackground = (window) => {
  const triggers = {
    1: {
      x: 600,
      isTriggered: false,
    },
    2: {
      x: 400,
      isTriggered: false,
    },
    3: {
      x: 650,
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
  };
  return { floor, triggers, door, spikes };
};

const updateFakeFloor = (background, player) => {
  for (
    let col = fakeFloor[player.level].x1;
    col < fakeFloor[player.level].x2;
    col++
  ) {
    const element = background.floor[col];
    element.rec.y += 20;
  }
};

const update = (world) => {
  const { background, player } = world;

  if (player.rec.x > background.triggers[player.level].x)
    background.triggers[player.level].isTriggered = true;

  if (background.triggers[player.level].isTriggered) {
    updateFakeFloor(background, player);
  }
};

module.exports = { initBackground, draw, update };
