const API_URL = "http://localhost:8000/api/v1";

// ─── PERSONNAGES ───────────────────────────────────────────────
export async function getCharacters() {
  const response = await fetch(`${API_URL}/characters`);
  if (!response.ok) throw new Error("Erreur lors du chargement des personnages");
  return response.json();
}

export async function getCharacter(id) {
  const response = await fetch(`${API_URL}/characters/${id}`);
  if (!response.ok) throw new Error("Personnage introuvable");
  return response.json();
}

// ─── GROUPES ───────────────────────────────────────────────────
export async function getParties() {
  const response = await fetch(`${API_URL}/partys`);
  if (!response.ok) throw new Error("Erreur lors du chargement des groupes");
  return response.json();
}

export async function getParty(id) {
  const response = await fetch(`${API_URL}/partys/${id}`);
  if (!response.ok) throw new Error("Groupe introuvable");
  return response.json();
}

// ─── RACES ─────────────────────────────────────────────────────
export async function getRaces() {
  const response = await fetch(`${API_URL}/races`);
  if (!response.ok) throw new Error("Erreur lors du chargement des races");
  return response.json();
}

// ─── CLASSES ───────────────────────────────────────────────────
export async function getClasses() {
  const response = await fetch(`${API_URL}/classes`);
  if (!response.ok) throw new Error("Erreur lors du chargement des classes");
  return response.json();
}
