[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 2081 · Planejador de Habitats Orbitais

<img src="assets/logo.svg" width="96" alt="logo">

**Gire o anel, sinta a gravidade.**

## O que faz

Planejador de habitats orbitais rotativos: gravidade artificial a partir de raio e rotação, velocidade da borda, área de convés, oxigênio, reposição de água, comida e energia da tripulação na missão, com nota de conforto.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (determinística, offline, dados fictícios)

```text
Orbital Habitats Planner — demo (fictional habitats, fixed reference 2026-12-18)
Aurora Ring (fictional)            score  99.1  comfortable  0.984 g  rim 165.9 km/h  deck 16588 m2  power 168 kW
Slow Garden (fictional)            score  95.4  comfortable  0.917 g  rim 229 km/h  deck 33929 m2  power 1120 kW
Harbor Wheel (fictional)           score  95.0  comfortable  0.908 g  rim 322.3 km/h  deck 67858 m2  power 5600 kW
Pocket Centrifuge (fictional)      score  16.4  spin_sick    0.408 g  rim 30.5 km/h  deck 1357 m2  power 8.4 kW
Order of magnitude only: no structural, shielding or medical design.
```

## Como rodar

Zero dependências, só biblioteca padrão. A interface web abre em inglês e oferece EN/PT/ES com a escolha salva em localStorage.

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

## Testes

Os testes cobrem a matemática do núcleo, validações, os dicionários trilíngues da interface (mesmas chaves em EN/PT/ES), o seletor de idioma, os três READMEs linkados e a API HTTP.

```sh
make test
```

## Privacidade

Local-first: o servidor escuta só em 127.0.0.1, não faz requisições externas, sem CDN, telemetria ou contas. Seus dados nunca saem desta máquina.

## Limites honestos

Planejamento só de ordem de grandeza: sem projeto estrutural, de blindagem contra radiação ou médico. Limites de conforto da rotação variam entre pessoas e estudos.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
