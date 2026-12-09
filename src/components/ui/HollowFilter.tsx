/**
 * Turns solid text into outline-only text. The glyphs are shrunk (erode) and the shrunk copy is
 * cut out of the original, leaving just the edge in the text's own colour. Works for any colour,
 * and keeps working while the font weight animates.
 */
export default function HollowFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        <filter id="hollow-outline" x="-5%" y="-10%" width="110%" height="120%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="erode" radius="1.4" result="inner" />
          <feComposite in="SourceGraphic" in2="inner" operator="out" />
        </filter>
        <filter id="hollow-outline-lg" x="-5%" y="-10%" width="110%" height="120%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="erode" radius="2.2" result="inner" />
          <feComposite in="SourceGraphic" in2="inner" operator="out" />
        </filter>
      </defs>
    </svg>
  );
}
