const Background = require("./background");
const { updatePlayer } = require("./player");

const update = (world) => {
  if (world.game.isGameOver) return;

  updatePlayer(world);
  Background.update(world);
};

module.exports = { update };
