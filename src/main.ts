import { readFileSync, writeFileSync } from "node:fs";
import { analyze, DEMO, type HabitatResult } from "./habitat.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const VERSION = "1.0.0";

function printResults(results: HabitatResult[]): void {
  for (const r of results) {
    console.log(
      `${r.name.padEnd(34)} score ${r.score.toFixed(1).padStart(5)}  ${r.verdict.padEnd(12)} ` +
      `${r.gravity_g} g  rim ${r.tangential_kmh} km/h  deck ${r.deck_area_m2} m2  power ${r.power_kw} kW`,
    );
  }
}

function main(argv: string[]): number {
  const cmd = argv[0] ?? "demo";
  try {
    if (cmd === "--version" || cmd === "version") {
      console.log("ara2081", VERSION);
    } else if (cmd === "demo") {
      console.log("Orbital Habitats Planner — demo (fictional habitats, fixed reference 2026-12-18)");
      printResults(analyze(DEMO));
      console.log("Order of magnitude only: no structural, shielding or medical design.");
    } else if (cmd === "plan") {
      if (!argv[1]) { console.error("usage: ara2081 plan exemplo/habitats.json"); return 2; }
      const body = JSON.parse(readFileSync(argv[1], "utf-8")) as { habitats?: never[] };
      if (!Array.isArray(body.habitats) || body.habitats.length === 0) {
        console.error('expected JSON with a "habitats" list');
        return 1;
      }
      printResults(analyze(body.habitats));
    } else if (cmd === "grafico") {
      if (argv[1]) { writeFileSync(argv[1], graficoSvg()); console.log("wrote", argv[1]); }
      else process.stdout.write(graficoSvg());
    } else if (cmd === "serve") {
      serve();
    } else {
      console.error("commands: demo | plan <file.json> | grafico [path] | serve | --version");
      return 2;
    }
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    return 1;
  }
  return 0;
}

process.exitCode = main(process.argv.slice(2));
