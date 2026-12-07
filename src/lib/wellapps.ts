// Laeuft das Spiel im Portal WELLapps (iframe auf g2.wellapps.app)?
// Dort ist der Rahmen eine Sandbox ohne `allow-popups` und ohne Zugriff auf die
// Zwischenablage: Links mit `target="_blank"` und `navigator.clipboard` tun dort
// nichts. Die Knoepfe dafuer werden auf WELLapps ausgeblendet. Store-Apps und die
// eigene Web-Adresse sind davon nicht betroffen.
export const AUF_WELLAPPS = /(^|\.)wellapps\.app$/.test(globalThis.location?.hostname ?? '');
