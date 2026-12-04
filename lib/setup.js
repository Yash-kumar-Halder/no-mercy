const r = require("raylib");
const { update } = require("./state");
const { draw } = require("./render");
const { initPlayer } = require("./player");

const initGame = () => {
  const window = {
    width: 1200,
    height: 900,
    title: "No Mercy",
    fps: 60,
  };

  const player = initPlayer();

  return { window, player };
};

const initWindow = (window) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.width, window.height, window.title);
  r.SetTargetFPS(window.fps);
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
  r.CloseWindow();
};

module.exports = { initGame, initWindow, loop };
