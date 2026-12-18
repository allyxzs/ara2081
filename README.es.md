[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 2081 · Planificador de Hábitats Orbitales

<img src="assets/logo.svg" width="96" alt="logo">

**Gira el anillo, siente la gravedad.**

## Qué hace

Planificador de hábitats orbitales rotativos: gravedad artificial desde radio y rotación, velocidad del borde, área de cubierta, oxígeno, reposición de agua, comida y energía de la tripulación, con nota de confort.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (determinista, sin conexión, datos ficticios)

```text
Orbital Habitats Planner — demo (fictional habitats, fixed reference 2026-12-18)
Aurora Ring (fictional)            score  99.1  comfortable  0.984 g  rim 165.9 km/h  deck 16588 m2  power 168 kW
Slow Garden (fictional)            score  95.4  comfortable  0.917 g  rim 229 km/h  deck 33929 m2  power 1120 kW
Harbor Wheel (fictional)           score  95.0  comfortable  0.908 g  rim 322.3 km/h  deck 67858 m2  power 5600 kW
Pocket Centrifuge (fictional)      score  16.4  spin_sick    0.408 g  rim 30.5 km/h  deck 1357 m2  power 8.4 kW
Order of magnitude only: no structural, shielding or medical design.
```

## Cómo ejecutarlo

Cero dependencias, solo biblioteca estándar. La interfaz web abre en inglés y ofrece EN/PT/ES con la elección guardada en localStorage.

```sh
./bin/ara2081 demo
./bin/ara2081 plan exemplo/habitats.json
./bin/ara2081 grafico assets/grafico.svg   # TypeScript build prints the SVG to stdout instead
./bin/ara2081 serve                       # http://127.0.0.1:20810
./bin/ara2081 --version
make check
```

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara2081","porta":20810}`
- `GET /api/demo` → deterministic demo results
- `POST /api/plan` → one scenario object (or a list under the example file key) as JSON

## Pruebas

Las pruebas cubren la matemática del núcleo, validaciones, los diccionarios trilingües de la interfaz (mismas claves en EN/PT/ES), el selector de idioma, los tres README enlazados y la API HTTP.

```sh
make test
```

## Privacidad

Local-first: el servidor escucha solo en 127.0.0.1, no hace peticiones externas, sin CDN, telemetría ni cuentas. Tus datos nunca salen de esta máquina.

## Límites honestos

Planificación solo de orden de magnitud: sin diseño estructural, de blindaje contra radiación ni médico. Los límites de confort de rotación varían entre personas y estudios.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
