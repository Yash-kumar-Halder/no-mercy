const r = require("raylib");

const initDraw = (fn, background) => {
  r.BeginDrawing();
  r.ClearBackground(background);

  fn();

  r.EndDrawing();
};

const draw = () => {
  initDraw(() => {
    r.DrawRectangle(0, 0, 400, 400, r.ORANGE);
  }, r.GOLD);
};

module.exports = { draw };
