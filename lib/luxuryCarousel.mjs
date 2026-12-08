// Snap one card at a time after manual swipes. At either end, wrap without
// animating a fast backwards trip through the entire collection.
export function carouselTarget(position, max, step, direction) {
  const wrap = direction > 0 ? position >= max - 2 : position <= 2;
  const next = (Math.round(position / step) + direction) * step;
  return { left: wrap ? (direction > 0 ? 0 : max) : Math.min(max, Math.max(0, next)), wrap };
}
