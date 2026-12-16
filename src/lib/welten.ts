// Die vier Bars der Levelfolge (Josef, 16.12.2026: „Mehrere Bars als Welten"):
// alle 250 Level eine andere. Die Bilder hat Josef mit Gemini gemalt, Rohfassungen
// in tools/vorlagen/welten/. Je Bar eine Rueckwand (Hochformat) und ein Tresen
// (breiter Streifen, links und rechts wiederholbar).
//
// `grund`: die Farbe UNTER dem Tresen-Streifen (Front laeuft nach unten dunkel aus),
// `schleier`: wie stark die Rueckwand im Spiel abgedunkelt wird — die Saefte sind
// das Lauteste auf dem Schirm, eine helle Wand (Eisdiele) braucht mehr Schleier.
import strandWand from '../assets/welten/strand-wand.webp';
import strandTheke from '../assets/welten/strand-theke.webp';
import eisWand from '../assets/welten/eisdiele-wand.webp';
import eisTheke from '../assets/welten/eisdiele-theke.webp';
import neonWand from '../assets/welten/neon-wand.webp';
import neonTheke from '../assets/welten/neon-theke.webp';
import huetteWand from '../assets/welten/huette-wand.webp';
import huetteTheke from '../assets/welten/huette-theke.webp';

export interface Welt {
  id: 'strand' | 'eisdiele' | 'neon' | 'huette';
  wand: string;
  theke: string;
  /** Hoehe des Tresen-Streifens in CSS-Pixeln (Seitenverhaeltnis der Bilder) */
  thekeHoehe: number;
  grund: string;
  schleier: number;
}

export const LEVEL_JE_WELT = 250;

export const WELTEN: readonly Welt[] = [
  { id: 'strand', wand: strandWand, theke: strandTheke, thekeHoehe: 92, grund: '#5a3d1e', schleier: 0.38 },
  { id: 'eisdiele', wand: eisWand, theke: eisTheke, thekeHoehe: 92, grund: '#3f6b5e', schleier: 0.5 },
  { id: 'neon', wand: neonWand, theke: neonTheke, thekeHoehe: 86, grund: '#121417', schleier: 0.2 },
  { id: 'huette', wand: huetteWand, theke: huetteTheke, thekeHoehe: 108, grund: '#3a2a20', schleier: 0.34 },
];

/** Welt zu einem Levelindex (0-basiert) der Folge */
export function weltFuer(index: number): Welt {
  const k = Math.max(0, Math.min(WELTEN.length - 1, Math.floor(index / LEVEL_JE_WELT)));
  return WELTEN[k]!;
}

/** CSS-Variablen fuer Rueckwand und Tresen (an <main> gesetzt) */
export function weltStil(w: Welt): Record<string, string> {
  return {
    '--welt-theke': `url(${w.theke})`,
    '--welt-theke-h': `${w.thekeHoehe}px`,
    '--welt-grund': w.grund,
  };
}
