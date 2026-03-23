// src/api.js
// Centralise tous les appels vers l'API Symfony
// Adaptez BASE_URL si votre Symfony tourne sur un autre port

const BASE_URL = 'http://localhost:8000/api/v1';

// ─── Personnages ──────────────────────────────────────────────

/**
 * Récupère tous les personnages (filtrable par nom, classe, race)
 * @param {Object} params - { name, classId, raceId }
 */
export async function getCharacters(params = {}) {
  const url = new URL(`${BASE_URL}/characters`);
  if (params.name)    url.searchParams.set('name', params.name);
  if (params.classId) url.searchParams.set('class', params.classId);
  if (params.raceId)  url.searchParams.set('race', params.raceId);

  const response = await fetch(url.toString());
  if (!response.ok) throw new Error('Erreur lors du chargement des personnages');
  return response.json();
}

/**
 * Récupère le détail complet d'un personnage
 * @param {number} id
 */
export async function getCharacter(id) {
  const response = await fetch(`${BASE_URL}/characters/${id}`);
  if (!response.ok) throw new Error('Personnage introuvable');
  return response.json();
}

// ─── Races ────────────────────────────────────────────────────

export async function getRaces() {
  const response = await fetch(`${BASE_URL}/races`);
  if (!response.ok) throw new Error('Erreur lors du chargement des races');
  return response.json();
}

export async function getRace(id) {
  const response = await fetch(`${BASE_URL}/races/${id}`);
  if (!response.ok) throw new Error('Race introuvable');
  return response.json();
}

// ─── Classes ──────────────────────────────────────────────────

export async function getClasses() {
  const response = await fetch(`${BASE_URL}/classes`);
  if (!response.ok) throw new Error('Erreur lors du chargement des classes');
  return response.json();
}

export async function getClass(id) {
  const response = await fetch(`${BASE_URL}/classes/${id}`);
  if (!response.ok) throw new Error('Classe introuvable');
  return response.json();
}

// ─── Compétences ──────────────────────────────────────────────

export async function getSkills() {
  const response = await fetch(`${BASE_URL}/skills`);
  if (!response.ok) throw new Error('Erreur lors du chargement des compétences');
  return response.json();
}

// ─── Groupes (Parties) ────────────────────────────────────────

/**
 * Récupère tous les groupes
 * @param {Object} params - { available: true/false }
 */
export async function getParties(params = {}) {
  const url = new URL(`${BASE_URL}/parties`);
  if (params.available !== undefined) {
    url.searchParams.set('available', params.available ? '1' : '0');
  }

  const response = await fetch(url.toString());
  if (!response.ok) throw new Error('Erreur lors du chargement des groupes');
  return response.json();
}

/**
 * Récupère le détail d'un groupe avec ses membres
 * @param {number} id
 */
export async function getParty(id) {
  const response = await fetch(`${BASE_URL}/parties/${id}`);
  if (!response.ok) throw new Error('Groupe introuvable');
  return response.json();
}
