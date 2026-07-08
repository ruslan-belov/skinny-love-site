const COLOR_HEX: Record<string, string> = {
  черный: "#111111",
  белый: "#f5f5f5",
  серый: "#9a9a9a",
  бежевый: "#d9c7a8",
  коричневый: "#6b4a33",
  синий: "#2451c9",
  голубой: "#6bb8e6",
  красный: "#d92b2b",
  розовый: "#e88fc0",
  фиолетовый: "#8752c9",
  желтый: "#e8c93a",
  зеленый: "#4a9b5e",
  оранжевый: "#e8792e",
};

export function colorToHex(name: string | null): string {
  if (!name) return "#666666";
  return COLOR_HEX[name.toLowerCase()] ?? "#666666";
}
