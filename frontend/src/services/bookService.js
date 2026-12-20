
const API_URL = import.meta.env.VITE_API_URL;

// Récupérer et rechercher des livres
export async function searchBooks(search) {
  const response = await fetch(
    `${API_URL}/books?search=${encodeURIComponent(search)}`
  );

  if (!response.ok) {
    throw new Error('Impossible de récupérer les livres.');
  }

  return await response.json();
}

// Récupérer les détails d'un livre
export async function getBookDetails(id) {
  const response = await fetch(
    `${API_URL}/books/${encodeURIComponent(id)}`
  );

  if (!response.ok) {
    throw new Error('Impossible de récupérer les informations du livre.');
  }

  return await response.json();
}
