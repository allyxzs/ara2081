[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 2081 · Orbital Habitats Planner

<img src="assets/logo.svg" width="96" alt="logo">

**Spin the ring, feel the gravity.**

## What it does

Planner for rotating orbital habitats: artificial gravity from radius and spin, rim speed, deck area, oxygen, water make-up, food and power for the crew over the mission, with a comfort score.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (deterministic, offline, fictional data)

```text
Orbital Habitats Planner — demo (fictional habitats, fixed reference 2026-12-18)
Aurora Ring (fictional)            score  99.1  comfortable  0.984 g  rim 165.9 km/h  deck 16588 m2  power 168 kW
Slow Garden (fictional)            score  95.4  comfortable  0.917 g  rim 229 km/h  deck 33929 m2  power 1120 kW
Harbor Wheel (fictional)           score  95.0  comfortable  0.908 g  rim 322.3 km/h  deck 67858 m2  power 5600 kW
Pocket Centrifuge (fictional)      score  16.4  spin_sick    0.408 g  rim 30.5 km/h  deck 1357 m2  power 8.4 kW
Order of magnitude only: no structural, shielding or medical design.
```

## Run it

Zero dependencies, standard library only. The web UI opens in English and offers EN/PT/ES with the choice saved in localStorage.

```sh
./bin/ara2081 demo
./bin/ara2081 plan exemplo/habitats.json
./bin/ara2081 grafico assets/grafico.svg   # TypeScript build prints the SVG to stdout instead
./bin/ara2081 serve                       # http://127.0.0.1:20810
./bin/ara2081 --version
make check
```

## Local API

- `GET /api/health` → `{"ok":true,"agente":"ara2081","porta":20810}`
- `GET /api/demo` → deterministic demo results
- `POST /api/plan` → one scenario object (or a list under the example file key) as JSON

## Tests

Tests cover the core math, validation, the trilingual UI dictionaries (same keys in EN/PT/ES), the language selector, the three linked READMEs and the HTTP API.

```sh
make test
```

## Privacy

Local-first: the server binds only to 127.0.0.1, makes no external requests, has no CDN, telemetry or accounts. Your inputs never leave this machine.

## Honest limits

Order-of-magnitude planning only: no structural, radiation-shielding or medical design. Comfort limits for rotation vary between people and studies.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
