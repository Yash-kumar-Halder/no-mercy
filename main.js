const r = require("raylib");

const { initGame } = require("./lib/initgame");
const setup = require("./lib/setup");

function main() {
  const world = initGame();
  setup.initWindow(world.window);
  r.InitAudioDevice();
  setup.loop(world);
}

main();
