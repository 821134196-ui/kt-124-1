export function calculateStars(steps: number, thresholds: [number, number, number]): 0 | 1 | 2 | 3 {
  if (steps <= thresholds[0]) return 3;
  if (steps <= thresholds[1]) return 2;
  if (steps <= thresholds[2]) return 1;
  return 0;
}
