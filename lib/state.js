const { updatePlayer } = require("./player");

const update = (world) => {
  updatePlayer(world);
};

module.exports = { update };
