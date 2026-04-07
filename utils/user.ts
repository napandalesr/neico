export function formatName(name: string): string {
  if (!name) return "";

  const palabras = name.trim().split(/\s+/);

  return palabras.slice(0, 1).join(" ");
}