export interface Player {
  number: number;
  name: string;
  position: "GK" | "DF" | "MF" | "FW";
  club: string;
}