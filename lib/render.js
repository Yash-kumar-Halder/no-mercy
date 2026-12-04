const r = require("raylib");
const { drawPlayer } = require("./player");
const palatte = require("./color-palatte");
const Background = require("./background");

const initDraw = (fn, background) => {
  r.BeginDrawing();
  r.ClearBackground(background);

  fn();

  r.EndDrawing();
};

const draw = (world) => {
  const { player } = world;

  initDraw(() => {
    drawPlayer(player);
    Background.draw(world.background);
  }, palatte.gameBG);
};

module.exports = { draw };
