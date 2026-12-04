const setup = require("./lib/setup");

function main() {
  const world = setup.initGame();
  setup.initWindow(world.window);
  setup.loop(world);
  r;
}

main();
