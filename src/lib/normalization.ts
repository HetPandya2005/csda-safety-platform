export function normalizePlate(plate: string): string {
  return plate
    .replace(/[\s-]+/g, "") // Remove spaces and hyphens
    .toUpperCase();         // Convert to uppercase
}
