export function parseMaskToNumber(currentMode: number, mask: string): number {
  let mode = currentMode;
  const parts = mask.split(",");

  for (const part of parts) {
    const match = part.match(/^([ugoa]+)([+-=])([rwx]+)$/);
    if (!match) continue;

    const [, whoStr, operator, permStr] = match;

    if (!whoStr || !permStr) continue;

    let whoMask = 0;
    if (whoStr.includes("u")) whoMask |= 0o700;
    if (whoStr.includes("g")) whoMask |= 0o070;
    if (whoStr.includes("o")) whoMask |= 0o007;
    if (whoStr.includes("a")) whoMask |= 0o777;

    let permMask = 0;
    if (permStr.includes("r")) permMask |= 0o444;
    if (permStr.includes("w")) permMask |= 0o222;
    if (permStr.includes("x")) permMask |= 0o111;

    if (operator === "+") {
      mode |= whoMask & permMask;
    } else if (operator === "-") {
      mode &= ~(whoMask & permMask);
    } else if (operator === "=") {
      mode &= ~whoMask;
      mode |= whoMask & permMask;
    }
  }

  return mode;
}
