"use strict";

const form = document.querySelector("#sort-form");
const namesInput = document.querySelector("#names");
const countInput = document.querySelector("#group-count");
const error = document.querySelector("#error");
const empty = document.querySelector("#empty");
const results = document.querySelector("#groups");
const summary = document.querySelector("#summary");
const copyButton = document.querySelector("#copy");
const copyStatus = document.querySelector("#copy-status");

let currentGroups = [];

function readParticipants(value) {
  return value.split(/\r?\n/).map((name) => name.trim()).filter(Boolean);
}

function makeGroups(participants, count) {
  const shuffled = [...participants];

  // Fisher–Yates: sorteia a posição final de um participante a cada troca.
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  // Cada volta distribui uma pessoa para cada grupo.
  const groups = Array.from({ length: count }, () => []);
  shuffled.forEach((name, index) => groups[index % count].push(name));
  return groups;
}

function renderGroups(groups, participantCount) {
  const cards = groups.map((members, index) => {
    const card = document.createElement("article");
    const title = document.createElement("h3");
    const list = document.createElement("ul");

    card.className = "group";
    title.textContent = "Grupo " + (index + 1);
    for (const name of members) {
      const item = document.createElement("li");
      item.textContent = name;
      list.append(item);
    }

    card.append(title, list);
    return card;
  });

  results.replaceChildren(...cards);
  empty.hidden = true;
  copyButton.hidden = false;
  const groupLabel = groups.length === 1 ? "grupo" : "grupos";
  const participantLabel = participantCount === 1 ? "participante" : "participantes";
  summary.textContent = groups.length + " " + groupLabel + " · " + participantCount + " " + participantLabel;
}

function clearError() {
  error.hidden = true;
  namesInput.removeAttribute("aria-invalid");
  countInput.removeAttribute("aria-invalid");
}

function invalidate(input, message) {
  input.setAttribute("aria-invalid", "true");
  error.textContent = message;
  error.hidden = false;
  input.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError();

  const participants = readParticipants(namesInput.value);
  const count = countInput.valueAsNumber;

  if (participants.length === 0) {
    invalidate(namesInput, "Digite ao menos um nome antes de sortear.");
    return;
  }

  if (!Number.isInteger(count) || count < 1 || count > participants.length) {
    const message = participants.length === 1
      ? "Informe 1 grupo para o único participante."
      : "Informe um número inteiro de 1 a " + participants.length + ".";
    invalidate(countInput, message);
    return;
  }

  currentGroups = makeGroups(participants, count);
  copyStatus.textContent = "";
  renderGroups(currentGroups, participants.length);
});

form.addEventListener("input", clearError);

document.querySelector("#example").addEventListener("click", () => {
  namesInput.value = "Ana\nBruno\nCamila\nDiego\nElisa";
  countInput.value = 2;
  clearError();
  namesInput.focus();
});

copyButton.addEventListener("click", async () => {
  const text = currentGroups
    .map((members, index) => ["Grupo " + (index + 1), ...members].join("\n"))
    .join("\n\n");

  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = "Grupos copiados.";
  } catch {
    copyStatus.textContent = "A cópia automática está indisponível. Você pode selecionar e copiar os nomes acima.";
  }
});
