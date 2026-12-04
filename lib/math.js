const isWithinBound = (x1, length1, x2, length2) => {
  return x1 <= x2 + length2 && x2 <= x1 + length1;
};

const isColliding = (rect1, rect2) => {
  return (
    isWithinBound(rect1.x, rect1.width, rect2.x, rect2.width) &&
    isWithinBound(rect1.y, rect1.height, rect2.y, rect2.height)
  );
};

const randomBetween = (lower, upper) => {
  const random = Math.floor(Math.random() * (upper - lower) + lower);
  //   console.log(random);
  return random;
};

module.exports = {
  isColliding,
  randomBetween,
};
