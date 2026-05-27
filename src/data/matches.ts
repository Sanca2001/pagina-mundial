import type { Team } from "../types/worldcup";

export interface MatchTime {
  arg: string;
  col_per: string;
  mex: string;
  esp: string;
  esp_next_day?: boolean;
}

export interface Match {
  id: string;
  group: string;
  fecha: number; // 1, 2, or 3
  dateStr: string; // e.g., "11 de junio 2026"
  stadium: string;
  team1: Team & { placeholder?: string };
  team2: Team & { placeholder?: string };
  times: MatchTime;
}

export const matchesData: Match[] = [
  // ==================== GRUPO A ====================
  {
    id: "A1",
    group: "A",
    fecha: 1,
    dateStr: "11 de junio 2026",
    stadium: "ESTADIO CIUDAD DE MÉXICO",
    team1: { name: "México", code: "MEX", flag: "Mexico", slug: "mexico" },
    team2: { name: "Sudáfrica", code: "ZA", flag: "Sudáfrica", slug: "sudafrica" },
    times: { arg: "16:00", col_per: "14:00", mex: "13:00", esp: "21:00" }
  },

  {
    id: "A2",
    group: "A",
    fecha: 1,
    dateStr: "11 de junio 2026",
    stadium: "ESTADIO GUADALAJARA",
    team1: { name: "Corea del Sur", code: "KOR", flag: "Coreadelsur", slug: "coreadelsur" },
    team2: { name: "Chequia", code: "", flag: "Chequia", slug: "chequia", placeholder: "Chequia" },
    times: { arg: "23:00", col_per: "21:00", mex: "20:00", esp: "04:00", esp_next_day: true }
  },

  {
    id: "A3",
    group: "A",
    fecha: 2,
    dateStr: "18 de junio 2026",
    stadium: "ATLANTA STADIUM",
    team1: { name: "Chequia", code: "CZE", flag: "Chequia", slug: "chequia", placeholder: "Chequia" },
    team2: { name: "Sudáfrica", code: "ZA", flag: "Sudáfrica", slug: "sudafrica" },
    times: { arg: "13:00", col_per: "11:00", mex: "10:00", esp: "18:00" }
  },

  {
    id: "A4",
    group: "A",
    fecha: 2,
    dateStr: "18 de junio 2026",
    stadium: "ESTADIO GUADALAJARA",
    team1: { name: "México", code: "MEX", flag: "Mexico", slug: "mexico" },
    team2: { name: "Corea del Sur", code: "KOR", flag: "Coreadelsur", slug: "coreadelsur" },
    times: { arg: "22:00", col_per: "20:00", mex: "19:00", esp: "03:00", esp_next_day: true }
  },

  {
    id: "A5",
    group: "A",
    fecha: 3,
    dateStr: "24 de junio 2026",
    stadium: "ESTADIO CIUDAD DE MÉXICO",
    team1: { name: "Chequia", code: "CZE", flag: "Chequia", slug: "chequia", placeholder: "Chequia" },
    team2: { name: "México", code: "MEX", flag: "Mexico", slug: "mexico" },
    times: { arg: "22:00", col_per: "20:00", mex: "19:00", esp: "03:00", esp_next_day: true }
  },

  {
    id: "A6",
    group: "A",
    fecha: 3,
    dateStr: "24 de junio 2026",
    stadium: "ESTADIO MONTERREY",
    team1: { name: "Sudáfrica", code: "ZA", flag: "Sudáfrica", slug: "sudafrica" },
    team2: { name: "Corea del Sur", code: "KOR", flag: "Coreadelsur", slug: "coreadelsur" },
    times: { arg: "22:00", col_per: "20:00", mex: "19:00", esp: "03:00", esp_next_day: true }
  },

  // ==================== GRUPO B ====================
  {
    id: "B1",
    group: "B",
    fecha: 1,
    dateStr: "12 de junio 2026",
    stadium: "TORONTO STADIUM",
    team1: { name: "Canadá", code: "CAN", flag: "Canada", slug: "canada" },
    team2: { name: "Bosnia y Herzegovina", code: "BIH", flag: "Bosnia", slug: "bosnia" },
    times: { arg: "17:00", col_per: "14:00", mex: "14:00", esp: "22:00" }
  },

  {
    id: "B2",
    group: "B",
    fecha: 1,
    dateStr: "13 de junio 2026",
    stadium: "BOSTON STADIUM",
    team1: { name: "Catar", code: "QAT", flag: "Catar", slug: "catar" },
    team2: { name: "Suiza", code: "SUI", flag: "Suiza", slug: "suiza", placeholder: "Suiza" },
    times: { arg: "20:00", col_per: "14:00", mex: "17:00", esp: "01:00", esp_next_day: true }
  },

  {
    id: "B3",
    group: "B",
    fecha: 2,
    dateStr: "18 de junio 2026",
    stadium: "NEW YORK NJ STADIUM",
    team1: { name: "Suiza", code: "SUI", flag: "Suiza", slug: "suiza" },
    team2: { name: "Bosnia y Herzegovina", code: "BIH", flag: "Bosnia", slug: "bosnia" },
    times: { arg: "16:00", col_per: "14:00", mex: "13:00", esp: "21:00" }
  },

  {
    id: "B4",
    group: "B",
    fecha: 2,
    dateStr: "18 de junio 2026",
    stadium: "TORONTO STADIUM",
    team1: { name: "Canadá", code: "CAN", flag: "Canada", slug: "canada" },
    team2: { name: "Catar", code: "QAT", flag: "Catar", slug: "catar", placeholder: "Catar" },
    times: { arg: "19:00", col_per: "17:00", mex: "16:00", esp: "00:00", esp_next_day: true }
  },

  {
    id: "B5",
    group: "B",
    fecha: 3,
    dateStr: "24 de junio 2026",
    stadium: "BOSTON STADIUM",
    team1: { name: "Suiza", code: "SUI", flag: "Suiza", slug: "suiza" },
    team2: { name: "Canadá", code: "CAN", flag: "Canada", slug: "canada" },
    times: { arg: "18:00", col_per: "14:00", mex: "15:00", esp: "23:00" }
  },

  {
    id: "B6",
    group: "B",
    fecha: 3,
    dateStr: "24 de junio 2026",
    stadium: "TORONTO STADIUM",
    team1: { name: "Bosnia y Herzegovina", code: "BIH", flag: "Bosnia", slug: "bosnia" },
    team2: { name: "Catar", code: "QAT", flag: "Catar", slug: "catar", placeholder: "Catar" },
    times: { arg: "18:00", col_per: "14:00", mex: "15:00", esp: "23:00" }
  },

  // ==================== GRUPO C ====================
  {
    id: "C1",
    group: "C",
    fecha: 1,
    dateStr: "13 de junio 2026",
    stadium: "MIAMI STADIUM",
    team1: { name: "Brasil", code: "BRA", flag: "Brasil", slug: "brasil" },
    team2: { name: "Marruecos", code: "MAR", flag: "Marruecos", slug: "marruecos" },
    times: { arg: "15:00", col_per: "17:00", mex: "12:00", esp: "20:00" }
  },

  {
    id: "C2",
    group: "C",
    fecha: 1,
    dateStr: "13 de junio 2026",
    stadium: "NEW YORK NJ STADIUM",
    team1: { name: "Haití", code: "HAI", flag: "Haití", slug: "haiti" },
    team2: { name: "Escocia", code: "SCO", flag: "Escocia", slug: "escocia" },
    times: { arg: "18:00", col_per: "20:00", mex: "15:00", esp: "23:00" }
  },
  
  {
    id: "C3",
    group: "C",
    fecha: 2,
    dateStr: "19 de junio 2026",
    stadium: "MIAMI STADIUM",
    team1: { name: "Escocia", code: "SCO", flag: "Escocia", slug: "escocia" },
    team2: { name: "Marruecos", code: "MAR", flag: "Marruecos", slug: "marruecos" },
    times: { arg: "19:00", col_per: "17:00", mex: "16:00", esp: "00:00", esp_next_day: true }
  },

  {
    id: "C4",
    group: "C",
    fecha: 2,
    dateStr: "19 de junio 2026",
    stadium: "ORLANDO STADIUM",
    team1: { name: "Brasil", code: "BRA", flag: "Brasil", slug: "brasil" },
    team2: { name: "Haití", code: "HAI", flag: "Haití", slug: "haiti" },
    times: { arg: "22:00", col_per: "19:30", mex: "19:00", esp: "03:00", esp_next_day: true }
  },
  
  {
    id: "C5",
    group: "C",
    fecha: 3,
    dateStr: "24 de junio 2026",
    stadium: "MIAMI STADIUM",
    team1: { name: "Marruecos", code: "MAR", flag: "Marruecos", slug: "marruecos" },
    team2: { name: "Haití", code: "HAI", flag: "Haití", slug: "haiti" },
    times: { arg: "21:00", col_per: "17:00", mex: "18:00", esp: "02:00", esp_next_day: true }
  },

  {
    id: "C6",
    group: "C",
    fecha: 3,
    dateStr: "24 de junio 2026",
    stadium: "ATLANTA STADIUM",
    team1: { name: "Escocia", code: "SCO", flag: "Escocia", slug: "escocia" },
    team2: { name: "Brasil", code: "BRA", flag: "Brasil", slug: "brasil" },
    times: { arg: "21:00", col_per: "17:00", mex: "18:00", esp: "02:00", esp_next_day: true }
  },

  // ==================== GRUPO D ====================
  {
    id: "D1",
    group: "D",
    fecha: 1,
    dateStr: "12 de junio 2026",
    stadium: "LOS ANGELES SOFI STADIUM",
    team1: { name: "Estados Unidos", code: "USA", flag: "Usa", slug: "usa" },
    team2: { name: "Paraguay", code: "PAR", flag: "Paraguay", slug: "paraguay" },
    times: { arg: "19:00", col_per: "20:00", mex: "16:00", esp: "00:00", esp_next_day: true }
  },

  {
    id: "D2",
    group: "D",
    fecha: 1,
    dateStr: "13 de junio 2026",
    stadium: "SAN FRANCISCO BAY AREA",
    team1: { name: "Australia", code: "AUS", flag: "Australia", slug: "australia" },
    team2: { name: "Turquia", code: "TUR", flag: "Turquia", slug: "turquia", placeholder: "Turquía" },
    times: { arg: "22:00", col_per: "23:00", mex: "19:00", esp: "03:00", esp_next_day: true }
  },

  {
    id: "D3",
    group: "D",
    fecha: 2,
    dateStr: "19 de junio 2026",
    stadium: "SEATTLE STADIUM",
    team1: { name: "Estados Unidos", code: "USA", flag: "Usa", slug: "usa" },
    team2: { name: "Australia", code: "AUS", flag: "Australia", slug: "australia" },
    times: { arg: "16:00", col_per: "14:00", mex: "13:00", esp: "21:00" }
  },

  {
    id: "D4",
    group: "D",
    fecha: 2,
    dateStr: "19 de junio 2026",
    stadium: "LOS ANGELES SOFI STADIUM",
    team1: { name: "Turquia", code: "TUR", flag: "Turquia", slug: "turquia", placeholder: "Turquía" },
    team2: { name: "Paraguay", code: "PAR", flag: "Paraguay", slug: "paraguay" },
    times: { arg: "13:00", col_per: "22:00", mex: "10:00", esp: "18:00" }
  },

  {
    id: "D5",
    group: "D",
    fecha: 3,
    dateStr: "25 de junio 2026",
    stadium: "LOS ANGELES SOFI STADIUM",
    team1: { name: "Paraguay", code: "PAR", flag: "Paraguay", slug: "paraguay" },
    team2: { name: "Australia", code: "AUS", flag: "Australia", slug: "australia" },
    times: { arg: "22:00", col_per: "21:00", mex: "19:00", esp: "03:00", esp_next_day: true }
  },

  {
    id: "D6",
    group: "D",
    fecha: 3,
    dateStr: "25 de junio 2026",
    stadium: "SAN FRANCISCO BAY AREA",
    team1: { name: "Turquia", code: "TUR", flag: "Turquia", slug: "turquia", placeholder: "Turquía" },
    team2: { name: "Estados Unidos", code: "USA", flag: "Usa", slug: "usa" },
    times: { arg: "22:00", col_per: "21:00", mex: "19:00", esp: "03:00", esp_next_day: true }
  },

  // ==================== GRUPO E ====================
  {
    id: "E1",
    group: "E",
    fecha: 1,
    dateStr: "14 de junio 2026",
    stadium: "ESTADIO MONTERREY",
    team1: { name: "Alemania", code: "GER", flag: "Alemania", slug: "alemania" },
    team2: { name: "Curazao", code: "CUW", flag: "Curazao", slug: "curazao" },
    times: { arg: "14:00", col_per: "12:00", mex: "11:00", esp: "19:00" }
  },

  {
    id: "E2",
    group: "E",
    fecha: 1,
    dateStr: "14 de junio 2026",
    stadium: "HOUSTON STADIUM",
    team1: { name: "Costa de Marfil", code: "CIV", flag: "Costademarfil", slug: "costademarfil" },
    team2: { name: "Ecuador", code: "ECU", flag: "Ecuador", slug: "ecuador" },
    times: { arg: "17:00", col_per: "18:00", mex: "14:00", esp: "22:00" }
  },

  {
    id: "E3",
    group: "E",
    fecha: 2,
    dateStr: "20 de junio 2026",
    stadium: "KANSAS CITY STADIUM",
    team1: { name: "Alemania", code: "GER", flag: "Alemania", slug: "alemania" },
    team2: { name: "Costa de Marfil", code: "CIV", flag: "Costademarfil", slug: "costademarfil" },
    times: { arg: "14:00", col_per: "15:00", mex: "11:00", esp: "19:00" }
  },

  {
    id: "E4",
    group: "E",
    fecha: 2,
    dateStr: "20 de junio 2026",
    stadium: "HOUSTON STADIUM",
    team1: { name: "Ecuador", code: "ECU", flag: "Ecuador", slug: "ecuador" },
    team2: { name: "Curazao", code: "CUW", flag: "Curazao", slug: "curazao" },
    times: { arg: "17:00", col_per: "19:00", mex: "14:00", esp: "22:00" }
  },
  
  {
    id: "E5",
    group: "E",
    fecha: 3,
    dateStr: "25 de junio 2026",
    stadium: "ESTADIO GUADALAJARA",
    team1: { name: "Ecuador", code: "ECU", flag: "Ecuador", slug: "ecuador" },
    team2: { name: "Alemania", code: "GER", flag: "Alemania", slug: "alemania" },
    times: { arg: "20:00", col_per: "15:00", mex: "17:00", esp: "01:00", esp_next_day: true }
  },

  {
    id: "E6",
    group: "E",
    fecha: 3,
    dateStr: "25 de junio 2026",
    stadium: "HOUSTON STADIUM",
    team1: { name: "Curazao", code: "CUW", flag: "Curazao", slug: "curazao" },
    team2: { name: "Costa de Marfil", code: "CIV", flag: "Costademarfil", slug: "costademarfil" },
    times: { arg: "20:00", col_per: "15:00", mex: "17:00", esp: "01:00", esp_next_day: true }
  },

  // ==================== GRUPO F ====================
  {
    id: "F1",
    group: "F",
    fecha: 1,
    dateStr: "14 de junio 2026",
    stadium: "NEW YORK NJ STADIUM",
    team1: { name: "Países Bajos", code: "NED", flag: "Paisesbajos", slug: "brasil" },
    team2: { name: "Japon", code: "JPN", flag: "Japon", slug: "japon", placeholder: "Japón" },
    times: { arg: "11:00", col_per: "15:00", mex: "08:00", esp: "16:00" }
  },

  {
    id: "F2",
    group: "F",
    fecha: 1,
    dateStr: "14 de junio 2026",
    stadium: "DALLAS STADIUM",
    team1: { name: "Suecia", code: "SWE", flag: "Suecia", slug: "suecia", placeholder: "Suecia" },
    team2: { name: "Túnez", code: "TUN", flag: "Tunez", slug: "tunez" },
    times: { arg: "20:00", col_per: "21:00", mex: "17:00", esp: "01:00", esp_next_day: true }
  },

  {
    id: "F3",
    group: "F",
    fecha: 2,
    dateStr: "20 de junio 2026",
    stadium: "BOSTON STADIUM",
    team1: { name: "Países Bajos", code: "NED", flag: "Paisesbajos", slug: "brasil" },
    team2: { name: "Suecia", code: "SWE", flag: "Suecia", slug: "suecia", placeholder: "Suecia" },
    times: { arg: "22:00", col_per: "12:00", mex: "19:00", esp: "03:00", esp_next_day: true }
  },

  {
    id: "F4",
    group: "F",
    fecha: 2,
    dateStr: "20 de junio 2026",
    stadium: "DALLAS STADIUM",
    team1: { name: "Túnez", code: "TUN", flag: "Tunez", slug: "tunez" },
    team2: { name: "Japon", code: "JPN", flag: "Japon", slug: "japon", placeholder: "Japón" },
    times: { arg: "13:00", col_per: "23:00", mex: "10:00", esp: "18:00" }
  },

  {
    id: "F5",
    group: "F",
    fecha: 3,
    dateStr: "25 de junio 2026",
    stadium: "NEW YORK NJ STADIUM",
    team1: { name: "Túnez", code: "TUN", flag: "Tunez", slug: "tunez" },
    team2: { name: "Países Bajos", code: "NED", flag: "Paisesbajos", slug: "brasil" },
    times: { arg: "17:00", col_per: "18:00", mex: "14:00", esp: "22:00" }
  },

  {
    id: "F6",
    group: "F",
    fecha: 3,
    dateStr: "25 de junio 2026",
    stadium: "PHILADELPHIA STADIUM",
    team1: { name: "Japon", code: "JPN", flag: "Japon", slug: "japon", placeholder: "Japón" },
    team2: { name: "Suecia", code: "SWE", flag: "Suecia", slug: "suecia", placeholder: "Suecia" },
    times: { arg: "17:00", col_per: "18:00", mex: "14:00", esp: "22:00" }
  },

  // ==================== GRUPO G ====================
  {
    id: "G1",
    group: "G",
    fecha: 1,
    dateStr: "15 de junio 2026",
    stadium: "BOSTON STADIUM",
    team1: { name: "Bélgica", code: "BEL", flag: "Belgica", slug: "belgica" },
    team2: { name: "Egipto", code: "EGY", flag: "Egipto", slug: "egipto" },
    times: { arg: "14:00", col_per: "14:00", mex: "11:00", esp: "19:00" }
  },

  {
    id: "G2",
    group: "G",
    fecha: 1,
    dateStr: "15 de junio 2026",
    stadium: "PHILADELPHIA STADIUM",
    team1: { name: "Irán", code: "IRI", flag: "Iran", slug: "iran" },
    team2: { name: "Nueva Zelanda", code: "NZL", flag: "Nuevazelanda", slug: "nuevazelanda" },
    times: { arg: "17:00", col_per: "20:00", mex: "14:00", esp: "22:00" }
  },

  {
    id: "G3",
    group: "G",
    fecha: 2,
    dateStr: "21 de junio 2026",
    stadium: "MIAMI STADIUM",
    team1: { name: "Bélgica", code: "BEL", flag: "Belgica", slug: "belgica" },
    team2: { name: "Irán", code: "IRI", flag: "Iran", slug: "iran" },
    times: { arg: "16:00", col_per: "14:00", mex: "13:00", esp: "21:00" }
  },

  {
    id: "G4",
    group: "G",
    fecha: 2,
    dateStr: "21 de junio 2026",
    stadium: "NEW YORK NJ STADIUM",
    team1: { name: "Nueva Zelanda", code: "NZL", flag: "Nuevazelanda", slug: "nuevazelanda" },
    team2: { name: "Egipto", code: "EGY", flag: "Egipto", slug: "egipto" },
    times: { arg: "13:00", col_per: "20:00", mex: "10:00", esp: "18:00" }
  },

  {
    id: "G5",
    group: "G",
    fecha: 3,
    dateStr: "26 de junio 2026",
    stadium: "BOSTON STADIUM",
    team1: { name: "Egipto", code: "EGY", flag: "Egipto", slug: "egipto" },
    team2: { name: "Irán", code: "IRI", flag: "Iran", slug: "iran" },
    times: { arg: "15:00", col_per: "22:00", mex: "12:00", esp: "20:00" }
  },

  {
    id: "G6",
    group: "G",
    fecha: 3,
    dateStr: "26 de junio 2026",
    stadium: "ATLANTA STADIUM",
    team1: { name: "Nueva Zelanda", code: "NZL", flag: "Nuevazelanda", slug: "nuevazelanda" },
    team2: { name: "Bélgica", code: "BEL", flag: "Belgica", slug: "belgica" },
    times: { arg: "15:00", col_per: "22:00", mex: "12:00", esp: "20:00" }
  },

  // ==================== GRUPO H ====================
  {
    id: "H1",
    group: "H",
    fecha: 1,
    dateStr: "15 de junio 2026",
    stadium: "ATLANTA STADIUM",
    team1: { name: "España", code: "ESP", flag: "España", slug: "españa" },
    team2: { name: "Cabo Verde", code: "CPV", flag: "Caboverde", slug: "caboverde" },
    times: { arg: "20:00", col_per: "11:00", mex: "17:00", esp: "01:00", esp_next_day: true }
  },

  {
    id: "H2",
    group: "H",
    fecha: 1,
    dateStr: "15 de junio 2026",
    stadium: "MIAMI STADIUM",
    team1: { name: "Arabia Saudita", code: "KSA", flag: "Arabiasaudita", slug: "arabiasaudita" },
    team2: { name: "Uruguay", code: "URU", flag: "Uruguay", slug: "uruguay" },
    times: { arg: "23:00", col_per: "21:00", mex: "20:00", esp: "04:00", esp_next_day: true }
  },

  {
    id: "H3",
    group: "H",
    fecha: 2,
    dateStr: "21 de junio 2026",
    stadium: "PHILADELPHIA STADIUM",
    team1: { name: "España", code: "ESP", flag: "España", slug: "españa" },
    team2: { name: "Arabia Saudita", code: "KSA", flag: "Arabiasaudita", slug: "arabiasaudita" },
    times: { arg: "19:00", col_per: "11:00", mex: "16:00", esp: "00:00", esp_next_day: true }
  },

  {
    id: "H4",
    group: "H",
    fecha: 2,
    dateStr: "21 de junio 2026",
    stadium: "ATLANTA STADIUM",
    team1: { name: "Uruguay", code: "URU", flag: "Uruguay", slug: "uruguay" },
    team2: { name: "Cabo Verde", code: "CPV", flag: "Caboverde", slug: "caboverde" },
    times: { arg: "22:00", col_per: "20:00", mex: "17:00", esp: "03:00", esp_next_day: true }
  },

  {
    id: "H5",
    group: "H",
    fecha: 3,
    dateStr: "26 de junio 2026",
    stadium: "NEW YORK NJ STADIUM",
    team1: { name: "Cabo Verde", code: "CPV", flag: "Caboverde", slug: "caboverde" },
    team2: { name: "Arabia Saudita", code: "KSA", flag: "Arabiasaudita", slug: "arabiasaudita" },
    times: { arg: "18:00", col_per: "19:00", mex: "15:00", esp: "23:00" }
  },

  {
    id: "H6",
    group: "H",
    fecha: 3,
    dateStr: "26 de junio 2026",
    stadium: "PHILADELPHIA STADIUM",
    team1: { name: "Uruguay", code: "URU", flag: "Uruguay", slug: "uruguay" },
    team2: { name: "España", code: "ESP", flag: "España", slug: "españa" },
    times: { arg: "18:00", col_per: "19:00", mex: "15:00", esp: "23:00" }
  },

  // ==================== GRUPO I ====================
  {
    id: "I1",
    group: "I",
    fecha: 1,
    dateStr: "16 de junio 2026",
    stadium: "DALLAS STADIUM",
    team1: { name: "Francia", code: "FRA", flag: "Francia", slug: "francia" },
    team2: { name: "Senegal", code: "SEN", flag: "Senegal", slug: "senegal" },
    times: { arg: "16:00", col_per: "14:00", mex: "13:00", esp: "21:00" }
  },

  {
    id: "I2",
    group: "I",
    fecha: 1,
    dateStr: "16 de junio 2026",
    stadium: "KANSAS CITY STADIUM",
    team1: { name: "Irak", code: "IRQ", flag: "Irak", slug: "irak", placeholder: "Irak" },
    team2: { name: "Noruega", code: "NOR", flag: "Noruega", slug: "noruega" },
    times: { arg: "19:00", col_per: "17:00", mex: "16:00", esp: "00:00", esp_next_day: true }
  },
  
  {
    id: "I3",
    group: "I",
    fecha: 2,
    dateStr: "22 de junio 2026",
    stadium: "DALLAS STADIUM",
    team1: { name: "Francia", code: "FRA", flag: "Francia", slug: "francia" },
    team2: { name: "Irak", code: "IRQ", flag: "Irak", slug: "irak", placeholder: "Irak" },
    times: { arg: "22:00", col_per: "16:00", mex: "19:00", esp: "03:00", esp_next_day: true }
  },

  {
    id: "I4",
    group: "I",
    fecha: 2,
    dateStr: "22 de junio 2026",
    stadium: "HOUSTON STADIUM",
    team1: { name: "Noruega", code: "NOR", flag: "Noruega", slug: "noruega" },
    team2: { name: "Senegal", code: "SEN", flag: "Senegal", slug: "senegal" },
    times: { arg: "13:00", col_per: "19:00", mex: "10:00", esp: "18:00" }
  },

  {
    id: "I5",
    group: "I",
    fecha: 3,
    dateStr: "26 de junio 2026",
    stadium: "SEATTLE STADIUM",
    team1: { name: "Noruega", code: "NOR", flag: "Noruega", slug: "noruega" },
    team2: { name: "Francia", code: "FRA", flag: "Francia", slug: "francia" },
    times: { arg: "21:00", col_per: "14:00", mex: "18:00", esp: "02:00", esp_next_day: true }
  },

  {
    id: "I6",
    group: "I",
    fecha: 3,
    dateStr: "26 de junio 2026",
    stadium: "LOS ANGELES SOFI STADIUM",
    team1: { name: "Senegal", code: "SEN", flag: "Senegal", slug: "senegal" },
    team2: { name: "Irak", code: "IRQ", flag: "Irak", slug: "irak", placeholder: "Irak" },
    times: { arg: "21:00", col_per: "14:00", mex: "18:00", esp: "02:00", esp_next_day: true }
  },

  // ==================== GRUPO J ====================
  {
    id: "J1",
    group: "J",
    fecha: 1,
    dateStr: "16 de junio 2026",
    stadium: "SEATTLE STADIUM",
    team1: { name: "Argentina", code: "ARG", flag: "Argentina", slug: "argentina" },
    team2: { name: "Argelia", code: "DZA", flag: "Argelia", slug: "argelia" },
    times: { arg: "19:00", col_per: "20:00", mex: "16:00", esp: "00:00", esp_next_day: true }
  },

  {
    id: "J2",
    group: "J",
    fecha: 1,
    dateStr: "16 de junio 2026",
    stadium: "SAN FRANCISCO BAY AREA",
    team1: { name: "Austria", code: "AUT", flag: "Austria", slug: "austria" },
    team2: { name: "Jordania", code: "JOR", flag: "Jordania", slug: "jordania" },
    times: { arg: "22:00", col_per: "23:00", mex: "19:00", esp: "03:00", esp_next_day: true }
  },

  {
    id: "J3",
    group: "J",
    fecha: 2,
    dateStr: "22 de junio 2026",
    stadium: "SEATTLE STADIUM",
    team1: { name: "Argentina", code: "ARG", flag: "Argentina", slug: "argentina" },
    team2: { name: "Austria", code: "AUT", flag: "Austria", slug: "austria" },    
    times: { arg: "13:00", col_per: "12:00", mex: "10:00", esp: "18:00" }
  },

  {
    id: "J4",
    group: "J",
    fecha: 2,
    dateStr: "22 de junio 2026",
    stadium: "LOS ANGELES SOFI STADIUM",
    team1: { name: "Jordania", code: "JOR", flag: "Jordania", slug: "jordania" },
    team2: { name: "Argelia", code: "DZA", flag: "Argelia", slug: "argelia" },
    times: { arg: "16:00", col_per: "22:00", mex: "13:00", esp: "21:00" }
  },

  {
    id: "J5",
    group: "J",
    fecha: 3,
    dateStr: "27 de junio 2026",
    stadium: "SAN FRANCISCO BAY AREA",
    team1: { name: "Argelia", code: "DZA", flag: "Argelia", slug: "argelia" },
    team2: { name: "Austria", code: "AUT", flag: "Austria", slug: "austria" },
    times: { arg: "24:00", col_per: "21:00", mex: "21:00", esp: "05:00", esp_next_day: true }
  },

  {
    id: "J6",
    group: "J",
    fecha: 3,
    dateStr: "27 de junio 2026",
    stadium: "SEATTLE STADIUM",
    team1: { name: "Jordania", code: "JOR", flag: "Jordania", slug: "jordania" },
    team2: { name: "Argentina", code: "ARG", flag: "Argentina", slug: "argentina" },
    times: { arg: "24:00", col_per: "21:00", mex: "21:00", esp: "05:00", esp_next_day: true }
  },

  // ==================== GRUPO K ====================
  {
    id: "K1",
    group: "K",
    fecha: 1,
    dateStr: "17 de junio 2026",
    stadium: "NEW YORK NJ STADIUM",
    team1: { name: "Portugal", code: "POR", flag: "Portugal", slug: "portugal" },
    team2: { name: "RD Congo", code: "COD", flag: "Rdcongo", slug: "rdcongo", placeholder: "RD Congo" },
    times: { arg: "11:00", col_per: "12:00", mex: "08:00", esp: "16:00" }
  },

  {
    id: "K2",
    group: "K",
    fecha: 1,
    dateStr: "17 de junio 2026",
    stadium: "HOUSTON STADIUM",
    team1: { name: "Uzbekistán", code: "UZB", flag: "Uzbekistan", slug: "uzbekistan" },
    team2: { name: "Colombia", code: "COL", flag: "Colombia", slug: "colombia" },
    times: { arg: "20:00", col_per: "21:00", mex: "17:00", esp: "01:00", esp_next_day: true }
  },

  {
    id: "K3",
    group: "K",
    fecha: 2,
    dateStr: "23 de junio 2026",
    stadium: "DALLAS STADIUM",
    team1: { name: "Portugal", code: "POR", flag: "Portugal", slug: "portugal" },
    team2: { name: "Uzbekistán", code: "UZB", flag: "Uzbekistan", slug: "uzbekistan" },
    times: { arg: "19:00", col_per: "12:00", mex: "16:00", esp: "00:00", esp_next_day: true }
  },
  
  {
    id: "K4",
    group: "K",
    fecha: 2,
    dateStr: "23 de junio 2026",
    stadium: "MIAMI STADIUM",
    team1: { name: "Colombia", code: "COL", flag: "Colombia", slug: "colombia" },
    team2: { name: "RD Congo", code: "COD", flag: "Rdcongo", slug: "rdcongo", placeholder: "RD Congo" },
    times: { arg: "22:00", col_per: "21:00", mex: "19:00", esp: "03:00", esp_next_day: true }
  },

  {
    id: "K5",
    group: "K",
    fecha: 3,
    dateStr: "27 de junio 2026",
    stadium: "ATLANTA STADIUM",
    team1: { name: "Colombia", code: "COL", flag: "Colombia", slug: "colombia" },
    team2: { name: "Portugal", code: "POR", flag: "Portugal", slug: "portugal" },
    times: { arg: "12:00", col_per: "18:30", mex: "09:00", esp: "17:00" }
  },

  {
    id: "K6",
    group: "K",
    fecha: 3,
    dateStr: "27 de junio 2026",
    stadium: "MIAMI STADIUM",
    team1: { name: "RD Congo", code: "COD", flag: "Rdcongo", slug: "rdcongo", placeholder: "RD Congo" },
    team2: { name: "Uzbekistán", code: "UZB", flag: "Uzbekistan", slug: "uzbekistan" },
    times: { arg: "12:00", col_per: "18:30", mex: "09:00", esp: "17:00" }
  },

  // ==================== GRUPO L ====================
  {
    id: "L1",
    group: "L",
    fecha: 1,
    dateStr: "17 de junio 2026",
    stadium: "PHILADELPHIA STADIUM",
    team1: { name: "Inglaterra", code: "ENG", flag: "Inglaterra", slug: "inglaterra" },
    team2: { name: "Croacia", code: "HRV", flag: "Croacia", slug: "croacia" },
    times: { arg: "14:00", col_per: "15:00", mex: "11:00", esp: "19:00" }
  },

  {
    id: "L2",
    group: "L",
    fecha: 1,
    dateStr: "17 de junio 2026",
    stadium: "ATLANTA STADIUM",
    team1: { name: "Ghana", code: "GHA", flag: "Ghana", slug: "ghana" },
    team2: { name: "Panamá", code: "PAN", flag: "Panama", slug: "panama" },
    times: { arg: "17:00", col_per: "18:00", mex: "14:00", esp: "22:00" }
  },

  {
    id: "L3",
    group: "L",
    fecha: 2,
    dateStr: "23 de junio 2026",
    stadium: "BOSTON STADIUM",
    team1: { name: "Inglaterra", code: "ENG", flag: "Inglaterra", slug: "inglaterra" },
    team2: { name: "Ghana", code: "GHA", flag: "Ghana", slug: "ghana" },
    times: { arg: "13:00", col_per: "15:00", mex: "10:00", esp: "18:00" }
  },

  {
    id: "L4",
    group: "L",
    fecha: 2,
    dateStr: "23 de junio 2026",
    stadium: "PHILADELPHIA STADIUM",
    team1: { name: "Panamá", code: "PAN", flag: "Panama", slug: "panama" },
    team2: { name: "Croacia", code: "HRV", flag: "Croacia", slug: "croacia" },
    times: { arg: "16:00", col_per: "18:00", mex: "13:00", esp: "21:00" }
  },

  {
    id: "L5",
    group: "L",
    fecha: 3,
    dateStr: "27 de junio 2026",
    stadium: "PHILADELPHIA STADIUM",
    team1: { name: "Croacia", code: "HRV", flag: "Croacia", slug: "croacia" },
    team2: { name: "Ghana", code: "GHA", flag: "Ghana", slug: "ghana" },
    times: { arg: "12:00", col_per: "16:00", mex: "09:00", esp: "17:00" }
  },

  {
    id: "L6",
    group: "L",
    fecha: 3,
    dateStr: "27 de junio 2026",
    stadium: "BOSTON STADIUM",
    team1: { name: "Panamá", code: "PAN", flag: "Panama", slug: "panama" },
    team2: { name: "Inglaterra", code: "ENG", flag: "Inglaterra", slug: "inglaterra" },
    times: { arg: "12:00", col_per: "16:00", mex: "09:00", esp: "17:00" }
  }

];
