export function splitRichText(value: string): string[] {
  return value
    .split(/\n\s*\n/g)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function lineItems(value: string[]): string[] {
  return value.map((item) => item.trim()).filter(Boolean);
}
