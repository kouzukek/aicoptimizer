import type { Recipe } from "../types";

export const recipes: Recipe[] = [
  {
    input: { "HC Wuling Battery": 1 },
    output: { Power: 6400 * 40 },
    duration: 40,
    machine: "Thermal Bank",
  },

  {
    input: { Xiranite: 120 },
    output: { Luminarite: 120 },
    duration: 60,
    machine: "Forge of Luminance x4",
  },
  {
    input: { Xiranite: 120 },
    output: { Turbidarite: 120 },
    duration: 60,
    machine: "Forge of Luminance x4",
  },
  {
    input: { Xiranite: 120 },
    output: { Equiranite: 120 },
    duration: 60,
    machine: "Forge of Luminance x4",
  },
  {
    input: { Cuprium: 120 },
    output: { "L-Cuprium": 120 },
    duration: 60,
    machine: "Forge of Luminance x4",
  },
  {
    input: { Cuprium: 120 },
    output: { "T-Cuprium": 120 },
    duration: 60,
    machine: "Forge of Luminance x4",
  },
  {
    input: { Cuprium: 120 },
    output: { Equprium: 120 },
    duration: 60,
    machine: "Forge of Luminance x4",
  },

  // Forge of Equilibrium
  {
    input: { Luminarite: 5, Turbidarite: 5 },
    output: { "Heavy Xiranite": 2 },
    duration: 10,
    machine: "Forge of Equilibrium",
  },
  {
    input: { "L-Cuprium": 10, "T-Cuprium": 10 },
    output: { Hetonite: 5 },
    duration: 10,
    machine: "Forge of Equilibrium",
  },
  {
    input: { Equprium: 10, Equiranite: 10 },
    output: { Lucidolite: 5 },
    duration: 10,
    machine: "Forge of Equilibrium",
  },

  {
    input: { Lucidolite: 1 },
    output: { "Lucidorite Part": 1 },
    duration: 2,
    machine: "Fitting Unit",
  },

  {
    input: { "Lucidorite Part": 5, "Dense Originium Powder": 5 },
    output: { "Lucidolite Energy Brick": 5 },
    duration: 10,
    machine: "Packaging Unit",
  },
  {
    input: { "Lucidorite Part": 5, "Dense Originium Powder": 5 },
    output: { "Lucidolite Energy Brick": 5 },
    duration: 10,
    machine: "Packaging Unit",
  },
  {
    input: { "Lucidorite Part": 5, "Dense Originium Powder": 5 },
    output: { "Lucidolite Energy Brick": 5 },
    duration: 10,
    machine: "Packaging Unit",

},
  {
    input: { "Equiranite": 5, "Dense Originium Powder": 20 },
    output: { "HC Wuling Battery": 1 },
    duration: 10,
    machine: "Packaging Unit",
  },
];
