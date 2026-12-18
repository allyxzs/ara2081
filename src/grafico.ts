import { analyze, DEMO } from "./habitat.ts";

/** Deterministic SVG bar chart of demo comfort scores. */
export function graficoSvg(): string {
  const results = analyze(DEMO);
  const lines: string[] = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 420">',
    '<rect width="720" height="420" fill="#070b12"/>',
    '<text x="36" y="48" fill="#e8eef7" font-family="sans-serif" font-size="24" font-weight="bold">Orbital Habitats Planner — demo comfort score</text>',
  ];
  results.forEach((r, i) => {
    const y = 90 + i * 76;
    const w = (r.score * 5.6).toFixed(1);
    lines.push(`<text x="36" y="${y}" fill="#9fb2c8" font-family="sans-serif" font-size="15">${r.name} · ${r.gravity_g} g</text>`);
    lines.push(`<rect x="36" y="${y + 10}" width="${w}" height="26" rx="8" fill="#fb923c"/>`);
    lines.push(`<text x="${(48 + Number(w)).toFixed(1)}" y="${y + 29}" fill="#fff7ed" font-family="sans-serif" font-size="16" font-weight="bold">${r.score.toFixed(1)}</text>`);
  });
  lines.push('<text x="36" y="402" fill="#8fa4bd" font-family="sans-serif" font-size="13">Fictional habitats · order of magnitude only · ARA 2081</text>');
  lines.push("</svg>");
  return lines.join("\n") + "\n";
}
