const r = require("raylib");

const Background = require("./background");
const { updatePlayer } = require("./player");
const { initGame } = require("./initgame");

const update = (world) => {
  if (world.game.isGameOver && r.IsKeyPressed(r.KEY_ENTER)) restart(world);
  if (world.game.isGameOver) return;

  updatePlayer(world);
  Background.update(world);
};

const restart = (world) => {
  const newState = initGame();

  world.window = newState.window;
  world.player = newState.player;
  world.background = newState.background;
  world.game = newState.game;

  return true;
};

module.exports = { update, restart };
