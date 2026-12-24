const output = document.getElementById("password");
const range = document.getElementById("range");
const number = document.getElementById("number");
const copyButton = document.getElementById("copy");

const DEFAULT_LENGTH = 16;
let length = clamp(localStorage.getItem("length") ?? DEFAULT_LENGTH);
let resetTimer;

function clamp(value) {
  const n = Math.round(Number(value)) || DEFAULT_LENGTH;
  return Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, n));
}

function setCopyLabel(text) {
  clearTimeout(resetTimer);
  copyButton.textContent = text;
}

function generate() {
  output.textContent = generatePassword(length);
  setCopyLabel("Copiar");
}

function setLength(value) {
  length = clamp(value);
  range.value = length;
  // Só o tamanho é salvo; a senha nunca é armazenada.
  localStorage.setItem("length", length);
  generate();
}

for (const input of [range, number]) {
  input.min = MIN_LENGTH;
  input.max = MAX_LENGTH;
  input.value = length;
}

range.addEventListener("input", () => {
  number.value = range.value;
  setLength(range.value);
});
// Enquanto digita, só aplica valores válidos; ao sair do campo, corrige.
number.addEventListener("input", () => {
  if (number.value && number.validity.valid) setLength(number.value);
});
number.addEventListener("change", () => {
  if (!number.validity.valid || !number.value) setLength(number.value);
  number.value = length;
});

document.getElementById("generate").addEventListener("click", generate);
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.textContent);
    setCopyLabel("Copiada!");
  } catch {
    setCopyLabel("Não copiou");
  }
  resetTimer = setTimeout(() => setCopyLabel("Copiar"), 1500);
});

generate();
