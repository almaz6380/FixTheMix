// App teilen (16.12.2026): einmal am Tag (Ortstag) 30 Muenzen — so viel wie ein Video.
// Belohnt wird nur das Teilen selbst, nie eine Installation oder Bewertung (Store-Regeln).
// Bricht jemand das Teilen-Menue ab, gibt es nichts. Der Link get.html schickt iPhones in
// den App Store, Android-Handys zu Google Play, alle anderen zu WELLapps.
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { heute } from './serie.ts';
import { ladeMuenzen, speichereMuenzen } from './muenzen.ts';

export const TEILEN_MUENZEN = 30;
export const TEILEN_URL = 'https://fixthemix.almaz6380.workers.dev/get.html';
const SCHLUESSEL = 'fixthemix.teilen.v1';

export function heuteGeteilt(): boolean {
  try { return localStorage.getItem(SCHLUESSEL) === heute(); } catch { return false; }
}

/** Liefert die neuen Muenzen, wenn heute zum ersten Mal geteilt wurde; 0 = geteilt ohne Lohn; null = abgebrochen */
export async function appTeilen(text: string): Promise<number | null> {
  try {
    if (Capacitor.isNativePlatform()) await Share.share({ title: 'FixTheMix', text, url: TEILEN_URL });
    else if (navigator.share) await navigator.share({ title: 'FixTheMix', text, url: TEILEN_URL });
    else await navigator.clipboard.writeText(`${text} ${TEILEN_URL}`);
  } catch {
    return null;
  }
  if (heuteGeteilt()) return 0;
  try { localStorage.setItem(SCHLUESSEL, heute()); } catch { return 0; }
  const neu = ladeMuenzen() + TEILEN_MUENZEN;
  speichereMuenzen(neu);
  return neu;
}
