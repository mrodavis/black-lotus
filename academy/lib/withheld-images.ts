/**
 * Assets carried over from the BEOC portal that are not published with the
 * Academy: the Office Admin and Microsoft 365 course slide decks still show
 * BEOC branding and the old medical office setting, so lessons skip them until
 * trades versions are made.
 *
 * The Word, Excel and PowerPoint screenshots and practice files that used to
 * be listed here were removed from the Academy entirely in December 2026 and
 * replaced with original material.
 */
const WITHHELD_PREFIXES = ["/images/ms-office/", "/images/office-assistant/"];

const WITHHELD_FILES = new Set<string>([]);

export function isWithheldAsset(src: string | undefined): boolean {
  return !!src && (WITHHELD_FILES.has(src) || WITHHELD_PREFIXES.some((p) => src.startsWith(p)));
}

/** Kept for image call sites. */
export const isWithheldImage = isWithheldAsset;
