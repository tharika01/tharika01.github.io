// Shared helper to scatter stars across a design canvas as a single box-shadow
// string. Generated once, painted once — no per-frame cost.

export const FIELD_W = 1920;
export const FIELD_H = 1400;

export function makeShadow(
  count: number,
  color: string,
  width = FIELD_W,
  height = FIELD_H
): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = Math.round(Math.random() * width);
    const y = Math.round(Math.random() * height);
    parts.push(`${x}px ${y}px ${color}`);
  }
  return parts.join(', ');
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
