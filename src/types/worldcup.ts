export interface Team {
  name: string;
  code: string;
  flag: string;
  slug: string
}

export interface Group {
  group: string;
  teams: Team[];
}