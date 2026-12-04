const r = require("raylib");
const palette = require("./color-palatte");
const { initBackground } = require("./background");
const { randomBetween } = require("./math");

const initPlayer = () => {
  const player = {
    rec: {
      x: 50,
      y: 500 - 40,
      width: 40,
      height: 40,
    },
    velocity: {
      x: 2,
      y: 0,
      maxX: 10,
      maxy: 10,
    },
    color: palette.player,
    stateX: "STANDING",
    stateY: "STANDING",
    level: 1,
  };

  return player;
};

const drawPlayer = (player) => {
  r.DrawRectangleRec(player.rec, player.color);
};

const movePlayerRight = (player) => {
  player.velocity.x = Math.min(player.velocity.maxX, player.velocity.x + 2);
};
const movePlayerLeft = (player) => {
  player.velocity.x = Math.max(-player.velocity.maxX, player.velocity.x - 2);
  player.rec.x += player.velocity.x;
  player.rec.x = Math.max(0, player.rec.x);
};

const fallPlayer = (player) => {
  player.velocity.y = 16;
  player.state = "FALLING";
  player.velocity.x = Math.max(0, player.velocity.x - 1);
};

const jumpPlayer = (player) => {
  player.velocity.y = Math.min(25, player.velocity.y + 2);
};

const increaseLevel = (player) => {
  player.level++;
  player.rec = {
    x: 50,
    y: 500 - 40,
    width: 40,
    height: 40,
  };
  player.stateX = "STANDING";
  player.stateY = "STANDING";
};

const updatePlayer = (world) => {
  const { player, background } = world;
  const groundLevel =
    background.floor[Math.floor((player.rec.x + player.rec.width / 2) / 10)].rec
      .y;

  if (player.rec.y + player.rec.height >= r.GetScreenHeight())
    world.game.isGameOver = true;

  if (
    r.IsKeyUp(r.KEY_D) &&
    !(player.stateX === "SPRINT_LEFT") &&
    player.stateY !== "FALLING"
  ) {
    world.player.velocity.x = 0;
  }
  if (r.IsKeyDown(r.KEY_A) && player.stateY !== "FALLING") {
    world.player.stateX = "SPRINT_LEFT";

    movePlayerLeft(world.player);
  }
  if (r.IsKeyUp(r.KEY_A) && !(player.stateX === "SPRINT_RIGHT")) {
    world.player.velocity.x = 0;
  }

  if (
    r.IsKeyPressed(r.KEY_W) &&
    player.stateY !== "FALLING" &&
    player.stateY !== "JUMPING"
  ) {
    player.velocity.y = -25;
    player.stateY = "JUMPING";
  }

  if (player.stateY === "JUMPING") {
    jumpPlayer(player);
    if (player.velocity.y === 25) {
      player.velocity.y = 0;
      player.stateY = "STANDING";
    }
  }

  if (
    player.rec.y + player.rec.height < groundLevel &&
    player.stateY !== "JUMPING"
  ) {
    player.stateY = "FALLING";
    fallPlayer(player);
  } else {
    if (r.IsKeyDown(r.KEY_D)) {
      world.player.stateX = "SPRINT_RIGHT";
      movePlayerRight(world.player);
    }
  }
  player.rec.x += player.velocity.x;
  player.rec.x = Math.min(r.GetScreenWidth() - player.rec.width, player.rec.x);
  player.rec.x = Math.max(0, player.rec.x);

  player.rec.y += player.velocity.y;
  player.rec.y = Math.min(
    r.GetScreenHeight() - player.rec.height,
    player.rec.y,
  );

  if (player.rec.x + player.rec.width > background.door[player.level].rec.x) {
    increaseLevel(player);
    world.background = initBackground(world.window);
    const random = randomBetween(1, 6);
    world.game.obstacle = random;
  }

  // if (background.spikes[player.level]) {
  //   if (player.rec.x >= background.spikes[player.level].trigger) {

  //   }
  // }
};

module.exports = {
  initPlayer,
  drawPlayer,
  updatePlayer,
};
