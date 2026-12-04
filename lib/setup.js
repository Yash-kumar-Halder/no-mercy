const r = require("raylib");
const { update } = require("./state");
const { draw } = require("./render");
const { initPlayer } = require("./player");
const { initBackground } = require("./background");

const initGame = () => {
  const window = {
    width: 1600,
    height: 900,
    title: "No Mercy",
    fps: 60,
  };

  const game = {
    isGameOver: false,
  };

  const background = initBackground(window);
  const player = initPlayer();

  return { window, player, background, game };
};

const initWindow = (window) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.width, window.height, window.title);
  r.SetTargetFPS(window.fps);
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    // console.log(world.player.x);

    draw(world);
  }
  r.CloseWindow();
};

module.exports = { initGame, initWindow, loop };
