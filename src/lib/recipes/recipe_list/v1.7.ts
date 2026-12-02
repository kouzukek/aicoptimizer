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

  // Fitting Unit
  {
    input: { "L-Cuprium": 1 },
    output: { "L-Cuprium Part": 1 },
    duration: 2,
    machine: "Fitting Unit",
  },
  {
    input: { "T-Cuprium": 1 },
    output: { "T-Cuprium Part": 1 },
    duration: 2,
    machine: "Fitting Unit",
  },
  {
    input: { Lucidolite: 1 },
    output: { "Lucidorite Part": 1 },
    duration: 2,
    machine: "Fitting Unit",
  },

  // Solid-Gas Transmuting Unit
  {
    input: { Equiranite: 2 },
    output: { Equiragen: 1 },
    duration: 2,
    machine: "Solid-Gas Transmuting Unit",
  },
  {
    input: { Equiragen: 1 },
    output: { Equiranite: 2 },
    duration: 2,
    machine: "Solid-Gas Transmuting Unit",
  },
  {
    input: { Equprium: 2 },
    output: { "Equprium Gas": 1 },
    duration: 2,
    machine: "Solid-Gas Transmuting Unit",
  },
  {
    input: { "Equprium Gas": 1 },
    output: { Equprium: 2 },
    duration: 2,
    machine: "Solid-Gas Transmuting Unit",
  },
  {
    input: { "Clean Lucidolite Gas": 2 },
    output: { Lucidolite: 2 },
    duration: 2,
    machine: "Solid-Gas Transmuting Unit",
  },
  {
    input: { Lucidolite: 2 },
    output: { "Clean Lucidolite Gas": 2 },
    duration: 2,
    machine: "Solid-Gas Transmuting Unit",
  },

  {
    input: { "Equiragen": 1, "Equprium Gas": 1 },
    output: { "Clean Lucidolite Gas": 1, "Turbid Lucidolite Gas": 1 },
    duration: 2,
    machine: "Gas Reactor Globe",
  },
  {
    input: { "Turbid Lucidolite Gas": 2, "Separator Core": 2 },
    output: { "Clean Lucidolite Gas": 2 },
    duration: 2,
    machine: "Purification Unit",
  },

  // Packaging Unit
  {
    input: { "L-Cuprium Part": 10, "Luminarite": 2 },
    output: { "CuPKG Luminarite Component": 5 },
    duration: 10,
    machine: "Packaging Unit",
  },
  {
    input: { "T-Cuprium Part": 15, "Heavy Xiranite": 2 },
    output: { "CuPKG Heavy IC": 5 },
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
