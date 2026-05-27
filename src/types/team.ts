import type { Player } from "./player";

export interface Team {
  name: string;
  coach: string;

  squad: Player[];
}