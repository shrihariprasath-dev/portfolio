// Illustrative steering model: plausible shapes, not values from any real product.

export const MAX_ANGLE = 360;
export const MAX_SPEED = 150;

const FIXED_RATIO = 15; // steering wheel degrees per road wheel degree
const MM_PER_ROAD_DEGREE = 2.4;

export function steeringState(type, angle, speed) {
  // Without a mechanical link the ratio is software: quick when parking, calm at speed.
  const ratio = type === "sbw" ? 11 + 8 * (speed / MAX_SPEED) : FIXED_RATIO;
  const roadAngle = angle / ratio;
  const speedFactor = 0.25 + 0.75 * Math.exp(-speed / 55);
  return {
    ratio,
    roadAngle,
    rackTravel: roadAngle * MM_PER_ROAD_DEGREE,
    motorLoad: Math.min(100, (Math.abs(angle) / MAX_ANGLE) * 100 * speedFactor),
  };
}
