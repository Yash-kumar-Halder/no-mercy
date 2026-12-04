const r = require("raylib");
const palette = require("./color-palatte");

const initPlayer = () => {
  const player = {
    rec: {
      x: 50,
      y: 500,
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
    state: "SANDING",
  };

  return player;
};

const drawPlayer = (player) => {
  r.DrawRectangleRec(player.rec, player.color);
};

const movePlayerRight = (player) => {
  player.velocity.x = Math.min(player.velocity.maxX, player.velocity.x + 2);
  player.rec.x += player.velocity.x;
};
const movePlayerLeft = (player) => {
  player.velocity.x = Math.max(-player.velocity.maxX, player.velocity.x - 2);
  player.rec.x += player.velocity.x;
};

const updatePlayer = (world) => {
  const { player } = world;

  if (r.IsKeyDown(r.KEY_D)) {
    world.player.state = "SPRINT_RIGHT";
    movePlayerRight(world.player);
  }
  if (r.IsKeyUp(r.KEY_D) && !(player.state === "SPRINT_LEFT")) {
    world.player.velocity.x = 0;
  }
  if (r.IsKeyDown(r.KEY_A)) {
    world.player.state = "SPRINT_LEFT";

    movePlayerLeft(world.player);
  }
  if (r.IsKeyUp(r.KEY_A) && !(player.state === "SPRINT_RIGHT")) {
    world.player.velocity.x = 0;
  }
};

module.exports = {
  initPlayer,
  drawPlayer,
  updatePlayer,
};
