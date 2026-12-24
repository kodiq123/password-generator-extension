// Sem os caracteres parecidos: o O 0 i I l 1
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const LOWER = "abcdefghjkmnpqrstuvwxyz";
const DIGITS = "23456789";
const LETTERS = UPPER + LOWER;
const SPECIAL = "!@*$?&%_.-;=>#";
const ALNUM = LETTERS + DIGITS;
const ALL = ALNUM + SPECIAL;

const MIN_LENGTH = 6;
const MAX_LENGTH = 64;

// Sorteio criptográfico; descarta valores que favoreceriam alguns caracteres.
function pick(chars) {
  const limit = 256 - (256 % chars.length);
  const byte = new Uint8Array(1);
  do crypto.getRandomValues(byte); while (byte[0] >= limit);
  return chars[byte[0] % chars.length];
}

const hasAny = (text, chars) => [...text].some((c) => chars.includes(c));

// Vizinhos como ab, bA, 12 ou 21. Barrar o par já impede abc e 123.
function isSequential(a, b) {
  if (!ALNUM.includes(a) || !ALNUM.includes(b)) return false;
  const distance = a.toLowerCase().charCodeAt(0) - b.toLowerCase().charCodeAt(0);
  return Math.abs(distance) === 1;
}

function allowedChars(password, length) {
  // Sempre começa com letra.
  if (password === "") return LETTERS;
  const previous = password.at(-1);
  // Especial nunca no fim nem logo após outro especial.
  const base =
    password.length === length - 1 || SPECIAL.includes(previous) ? ALNUM : ALL;
  // Cada caractere só uma vez, sem sequências.
  return [...base].filter((c) => !password.includes(c) && !isSequential(previous, c));
}

function generatePassword(length) {
  for (;;) {
    let password = "";
    while (password.length < length) {
      const chars = allowedChars(password, length);
      if (chars.length === 0) break;
      password += pick(chars);
    }
    // Recomeça se faltou caractere ou algum dos quatro tipos.
    if (
      password.length === length &&
      [UPPER, LOWER, DIGITS, SPECIAL].every((set) => hasAny(password, set))
    ) {
      return password;
    }
  }
}
