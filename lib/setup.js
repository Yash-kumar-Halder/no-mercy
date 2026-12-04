const r = require("raylib");
const { update } = require("./state");
const { draw } = require("./render");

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

module.exports = { initWindow, loop };
