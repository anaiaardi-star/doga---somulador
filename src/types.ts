/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RoofMaterial {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  basePricePerSquare: number; // USD per square
  iconName: 'Layers' | 'ShieldAlert' | 'Grid' | 'Maximize2';
  color: string; // CSS color string or class
}

export interface SituationOption {
  id: string;
  iconName: 'Wrench' | 'AlertTriangle' | 'CalendarDays' | 'ClipboardCheck' | 'TrendingUp';
  text: string;
}

export interface UrgencyOption {
  id: string;
  title: string;
  timeframe: string;
  description: string;
}

export interface AppState {
  currentStep: number;
  address: string;
  situation: string; // id selected from step 2
  material: string; // id selected from step 3
  floors: number; // 1, 2, 3
  footprintArea: number; // size in sq ft
  complexity: 'low' | 'medium' | 'high';
  urgency: string; // id selected from step 5
  fullName: string;
  email: string;
  phone: string;
  squares: number; // Dynamic estimation
  completed: boolean; // Lead submitted, show reports
  scheduledDate: string; // Date for physical inspection booking
  scheduledTime: string; // Time for physical inspection booking
}

export const FLORIDA_ADDRESS_SUGGESTIONS = [
  "1200 Ocean Drive, Miami Beach, FL 33139",
  "450 Las Olas Blvd, Fort Lauderdale, FL 33301",
  "800 Brickell Ave, Miami, FL 33131",
  "202 Homestead Road, Homestead, FL 33030",
  "101 Sunshine Way, Orlando, FL 32801",
  "310 N Tampa St, Tampa, FL 33602",
  "150 S Pine Island Rd, Plantation, FL 33324",
  "550 Biltmore Way, Coral Gables, FL 33134",
  "890 Galiano St, Coral Gables, FL 33134",
  "2500 East Sunrise Blvd, Fort Lauderdale, FL 33304",
  "1201 Bradenton Ave, Bradenton, FL 34203",
  "305 Spanish River Blvd, Boca Raton, FL 33431"
];

export const APPROVED_SOUTH_FL_ZIPS = [
  "33004", "33010", "33012", "33013", "33014", "33015", "33016", "33018", "33019", "33020",
  "33021", "33023", "33024", "33030", "33031", "33032", "33033", "33034", "33035", "33039",
  "33060", "33062", "33064", "33068", "33069", "33101", "33122", "33125", "33127", "33128",
  "33129", "33130", "33131", "33132", "33133", "33134", "33135", "33136", "33137", "33138",
  "33139", "33140", "33141", "33142", "33143", "33144", "33145", "33146", "33147", "33149",
  "33150", "33154", "33156", "33157", "33158", "33160", "33166", "33172", "33173", "33175",
  "33176", "33178", "33180", "33182", "33183", "33185", "33186", "33189", "33190", "33193",
  "33194", "33196", "33301", "33304", "33305", "33306", "33308", "33309", "33311", "33312",
  "33315", "33316", "33317", "33324", "33325", "33326", "33327", "33431", "33432", "33433",
  "33434", "33441", "33486", "33487", "33496", "33498"
];

export const APPROVED_CENTRAL_WEST_FL_ZIPS = [
  "32701", "32703", "32704", "32712", "32714", "32715", "32716", "32762", "32765", "32766",
  "32780", "32781", "32782", "32789", "32790", "32792", "32793", "32796", "32801", "32803",
  "32804", "32805", "32806", "32807", "32808", "32809", "32810", "32811", "32812", "32814",
  "32817", "32818", "32819", "32820", "32821", "32822", "32824", "32825", "32826", "32827",
  "32828", "32829", "32832", "32835", "32836", "32837", "32839", "32922", "32926", "32927",
  "33510", "33511", "33523", "33525", "33527", "33540", "33541", "33542", "33543", "33544",
  "33545", "33548", "33549", "33558", "33559", "33563", "33564", "33565", "33566", "33567",
  "33569", "33570", "33572", "33573", "33578", "33579", "33584", "33594", "33595", "33596",
  "33598", "33602", "33603", "33604", "33605", "33606", "33607", "33609", "33610", "33611",
  "33612", "33613", "33614", "33615", "33616", "33617", "33618", "33619", "33621", "33624",
  "33625", "33626", "33629", "33634", "33635", "33637", "33647", "33701", "33702", "33703",
  "33704", "33705", "33706", "33707", "33708", "33709", "33710", "33711", "33712", "33713",
  "33714", "33716", "33755", "33756", "33759", "33760", "33761", "33762", "33763", "33764",
  "33765", "33767", "33770", "33771", "33772", "33773", "33774", "33776", "33777", "33778",
  "33781", "33782", "33785", "33801", "33803", "33805", "33809", "33810", "33811", "33812",
  "33813", "33815", "33823", "33880", "33881", "33884", "34201", "34202", "34203", "34205",
  "34207", "34208", "34209", "34211", "34212", "34221", "34222", "34231", "34232", "34233",
  "34234", "34235", "34236", "34237", "34238", "34239", "34240", "34241", "34242", "34243",
  "34275", "34285", "34287", "34292", "34293", "34606", "34607", "34608", "34609", "34610",
  "34611", "34637", "34638", "34639", "34652", "34653", "34654", "34655", "34667", "34668",
  "34669", "34677", "34681", "34683", "34684", "34685", "34688", "34689", "34690", "34691",
  "34695", "34698", "34741", "34743", "34744", "34746", "34769", "34771", "34772", "34777",
  "34778", "34787"
];

export function extractZipCode(text: string): string | null {
  const match = text.match(/\b\d{5}\b/);
  return match ? match[0] : null;
}

export function isZipApproved(addressOrZip: string): { 
  approved: boolean; 
  region?: 'South Florida' | 'Central & West Florida'; 
  checkedZip?: string 
} {
  const zip = extractZipCode(addressOrZip);
  if (!zip) {
    // If no 5 digit zip code, let's treat it as not approved, but also check if user just typed a 5 digit zip directly
    const directZipMatch = addressOrZip.trim().match(/^\d{5}$/);
    if (directZipMatch) {
      const directZip = directZipMatch[0];
      if (APPROVED_SOUTH_FL_ZIPS.includes(directZip)) {
        return { approved: true, region: 'South Florida', checkedZip: directZip };
      }
      if (APPROVED_CENTRAL_WEST_FL_ZIPS.includes(directZip)) {
        return { approved: true, region: 'Central & West Florida', checkedZip: directZip };
      }
      return { approved: false, checkedZip: directZip };
    }
    return { approved: false };
  }

  if (APPROVED_SOUTH_FL_ZIPS.includes(zip)) {
    return { approved: true, region: 'South Florida', checkedZip: zip };
  }
  if (APPROVED_CENTRAL_WEST_FL_ZIPS.includes(zip)) {
    return { approved: true, region: 'Central & West Florida', checkedZip: zip };
  }
  return { approved: false, checkedZip: zip };
}

export const SITUATION_OPTIONS: SituationOption[] = [
  {
    id: "years-repairing",
    iconName: "Wrench",
    text: "Llevo años reparando el mismo techo y ya no aguanto más."
  },
  {
    id: "recent-damage",
    iconName: "AlertTriangle",
    text: "Mi techo se dañó recientemente y necesito solución urgente."
  },
  {
    id: "preventive",
    iconName: "CalendarDays",
    text: "Mi techo está bien por ahora, pero sé que necesitará cambio pronto."
  },
  {
    id: "help-program",
    iconName: "ClipboardCheck",
    text: "Acabo de descubrir que podría calificar para un programa de ayuda."
  },
  {
    id: "property-value",
    iconName: "TrendingUp",
    text: "Quiero mejorar el valor y la apariencia de mi propiedad."
  }
];

export const ROOF_MATERIALS: RoofMaterial[] = [
  {
    id: "shingle",
    name: "Teja de Asfalto (Shingle)",
    description: "Económico, versátil y el más instalado en Florida. Resistencia equilibrada y garantizada.",
    benefits: [
      "Rentabilidad excepcional y fácil reparación",
      "Garantías de fabricante de 25 a 30 años",
      "Resistencia a vientos de hasta 130 mph"
    ],
    basePricePerSquare: 350,
    iconName: "Layers",
    color: "#4B5563" // Slate grey
  },
  {
    id: "metal",
    name: "Metal Galvalume",
    description: "Durabilidad extrema, altísima eficiencia energética al reflejar el calor del sol tropical.",
    benefits: [
      "Vida útil superior a 50 años",
      "Reduce el consumo de aire acondicionado hasta un 25%",
      "Instalación con tornillos ocultos ultra-resistente a huracanes"
    ],
    basePricePerSquare: 680,
    iconName: "ShieldAlert",
    color: "#9CA3AF" // Metallic silver
  },
  {
    id: "tile",
    name: "Teja de Arcilla o Concreto",
    description: "Estilo mediterráneo icónico de Florida con masa térmica insuperable y elegancia premium.",
    benefits: [
      "Estética clásica arquitectónica de alto standing",
      "Incombustible y resistente a la salinidad costera",
      "Garantía de por vida en la estructura de la teja"
    ],
    basePricePerSquare: 820,
    iconName: "Grid",
    color: "#EA580C" // Terracotta orange
  },
  {
    id: "flat",
    name: "Membrana Techo Plano (TPO)",
    description: "Diseño moderno y sellado termo-plástico impermeable absoluto para baja inclinación.",
    benefits: [
      "Impermeabilidad total del 100% sin juntas débiles",
      "Color blanco refleja hasta el 87% de radiación solar",
      "Soporta agua estancada y vientos huracanados sin filtración"
    ],
    basePricePerSquare: 490,
    iconName: "Maximize2",
    color: "#E5E7EB" // Clean white
  }
];

export const URGENCY_OPTIONS: UrgencyOption[] = [
  {
    id: "immediate",
    title: "Inmediato",
    timeframe: "Lo antes posible",
    description: "Tengo goteras activas, filtraciones o requerimiento inminente del seguro de hogar."
  },
  {
    id: "next-30-days",
    title: "Próximos 30 días",
    timeframe: "Dentro de este mes",
    description: "Planeo cerrar el trato e iniciar las obras de reemplazo dentro de las próximas semanas."
  },
  {
    id: "1-to-3-months",
    title: "1 a 3 meses",
    timeframe: "Proyección trimestral",
    description: "Me estoy organizando financieramente o esperando permisos para arrancar pronto."
  },
  {
    id: "just-browsing",
    title: "Solo investigando",
    timeframe: "Solo cotización",
    description: "Estoy recolectando información y presupuestos preliminares para tomar una decisión futura."
  }
];
