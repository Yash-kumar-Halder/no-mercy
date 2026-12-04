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

const drawGameOver = () => {
  r.DrawRectangle(0, 0, r.GetScreenWidth(), r.GetScreenHeight(), {
    r: 0,
    g: 0,
    b: 0,
    a: 100,
  });
  r.DrawText("GAME OVER", 600, 400, 40, r.RED);
};

const draw = (world) => {
  const { player, game, background } = world;

  initDraw(() => {
    if (game.isGameOver) {
      drawGameOver();
    }
    drawPlayer(player);
    Background.draw(background, world.player);
    r.DrawText(`LEVEL: ${world.player.level}`, 20, 20, 24, r.BLACK);
  }, palatte.gameBG);
};

module.exports = { draw };
