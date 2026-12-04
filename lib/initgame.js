const { initBackground } = require("./background");
const { initPlayer } = require("./player");

const initGame = () => {
  const window = {
    width: 1600,
    height: 900,
    title: "No Mercy",
    fps: 60,
  };

  const game = {
    isGameOver: false,
  };

  const background = initBackground(window);
  const player = initPlayer();

  return { window, player, background, game };
};

module.exports = { initGame };
