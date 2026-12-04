const { initBackground } = require("./background");
const { randomBetween } = require("./math");
const { initPlayer } = require("./player");

const initGame = () => {
  const window = {
    width: 1600,
    height: 900,
    title: "No Mercy",
    fps: 60,
  };

  const random = randomBetween(1, 5);
  // console.log(random);

  const game = {
    isGameOver: false,
    obstacle: random,
  };

  const background = initBackground(window);
  const player = initPlayer();

  return { window, player, background, game };
};

module.exports = { initGame };
