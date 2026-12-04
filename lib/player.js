const r = require("raylib");
const palette = require("./color-palatte");

const initPlayer = () => {
  const player = {
    rec: {
      x: 50,
      y: 500,
      width: 40,
      height: 40,
    },
    color: palette.player,
  };

  return player;
};

const drawPlayer = (player) => {
  r.DrawRectangleRec(player.rec, player.color);
};

module.exports = {
  initPlayer,
  drawPlayer,
};
