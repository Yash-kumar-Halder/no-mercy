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

  // console.log(random);

  const background = initBackground(window);
  const player = initPlayer();

  const random = randomBetween(1, 5);
  // const random = 5;

  const game = {
    isGameOver: false,
    obstacle: random,
    spike: 0,
  };

  // if (player.level >= 1) {
  //   const random = randomBetween(2, 7);
  //   game.spike = random;
  // }

  return { window, player, background, game };
};

module.exports = { initGame };
