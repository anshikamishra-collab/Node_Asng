// src/logic.ts

// a) Split & prettify: "CentraLogic_Employee" -> "CentraLogic Employee"
export function splitAndPrettify(input: string): { revisedString: string } {
  // Replace one or more underscores/hyphens by a single space
  const revised = input.replace(/_+/g, ' ').replace(/-+/g, ' ').trim();
  return { revisedString: revised };
}

// b) Concatenate two params into one: "CentraLogic" + "Employee" -> "CentraLogicEmployee"
export function concatParams(a: string, b: string): { revisedString: string } {
  return { revisedString: `${a}${b}` };
}

/**
 * c) Leap year (Exercism):
 *  - divisible by 400 -> leap
 *  - else if divisible by 100 -> not leap
 *  - else if divisible by 4 -> leap
 *  - else not leap
 */
export function isLeapYear(year: number): { year: number; isLeap: boolean } {
  if (year % 400 === 0) return { year, isLeap: true };
  if (year % 100 === 0) return { year, isLeap: false };
  if (year % 4 === 0) return { year, isLeap: true };
  return { year, isLeap: false };
}

/**
 * d) Secret Handshake (Exercism):
 *  bit 1 (1)  -> "wink"
 *  bit 2 (2)  -> "double blink"
 *  bit 3 (4)  -> "close your eyes"
 *  bit 4 (8)  -> "jump"
 *  bit 5 (16) -> reverse the order
 */
export function secretHandshake(code: number): { code: number; actions: string[] } {
  const actions: string[] = [];
  if (code & 0b00001) actions.push('wink');
  if (code & 0b00010) actions.push('double blink');
  if (code & 0b00100) actions.push('close your eyes');
  if (code & 0b01000) actions.push('jump');

  const reversed = Boolean(code & 0b10000);
  return { code, actions: reversed ? actions.reverse() : actions };
}