/** Ascending sort by a numeric `displayOrder` field, stable for ties. */
export function byDisplayOrder<T extends { displayOrder: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.displayOrder - b.displayOrder);
}
