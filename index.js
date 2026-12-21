
import { createServer } from 'node:http';
import cors from 'cors';

const server = createServer(async (req, res) => {

  // Récupérer la méthode HTTP et l'URL demandée
  const { method } = req;

const url = new URL(req.url, `http://${req.headers.host}`);

// Autoriser les requêtes venant du frontend React
// Autoriser les requêtes venant du frontend React
const allowedOrigins = [
  'https://candide659.github.io',
  'http://localhost:5173'
];

const origin = req.headers.origin;

if (allowedOrigins.includes(origin)) {
  res.setHeader('Access-Control-Allow-Origin', origin);
}

res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

// Gérer les requêtes OPTIONS
if (method === 'OPTIONS') {
  res.writeHead(204);
  res.end();
  return;
}

  // Route d'accueil
  if (method === 'GET' && url.pathname === '/') {

    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8'
    });

    res.end('Bienvenue sur BookShelf !');

  }

 
  // Route pour récupérer et rechercher des livres
  else if (method === 'GET' && url.pathname === '/books') {
     
    const startTime = performance.now();
    // Récupérer le terme de recherche
    const search = (url.searchParams.get('search') || '').trim();

    try {
      const apiUrl = new URL('https://openlibrary.org/search.json');

      // Si la recherche est vide, récupérer les premiers résultats
     apiUrl.searchParams.set('q', search || 'subject:fiction');

      apiUrl.searchParams.set(
        'fields',
        'key,title,author_name,first_publish_year,cover_i,isbn'
      );

      apiUrl.searchParams.set('limit', '10');

      const apiStartTime = performance.now();
      // Envoyer une requête à Open Library
      const response = await fetch(apiUrl);

      console.log(
        'Temps de réponse Open Library :',
        (performance.now() - apiStartTime).toFixed(2),
        'ms'
      );

      if (!response.ok) {
        res.writeHead(502, {
          'Content-Type': 'application/json; charset=utf-8'
        });

        res.end(JSON.stringify({
          message: 'Impossible de récupérer les livres depuis Open Library.'
        }));

        return;
      }

      // Récupérer les données
      const data = await response.json();

      // Transformer les données des livres
      
// Transformer les données des livres
    const books = data.docs.map(book => ({
      id: book.key,
      title: book.title || 'Titre inconnu',
      authors: book.author_name || [],
      year: book.first_publish_year || null,
      coverId: book.cover_i || null,
      isbn: book.isbn?.[0] || null
    }));

      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
      });

      res.end(JSON.stringify({
        total: data.numFound,
        books: books
      }));

    } catch (error) {

      res.writeHead(500, {
        'Content-Type': 'application/json; charset=utf-8'
      });

      res.end(JSON.stringify({
        message: 'Une erreur est survenue lors de la récupération des livres.'
      }));

    }
  }


  // Route pour récupérer les disponibilités numériques d'un livre

  // Route pour récupérer les disponibilités numériques d'un livre
 else if (method === 'GET' && url.pathname === '/books/availability') {

  const workId = url.searchParams.get('workId');

  if (!workId) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      message: 'Veuillez fournir un identifiant Open Library.'
    }));
    return;
  }

  try {
    // Récupérer les éditions du livre depuis Open Library
    const editionsUrl = `https://openlibrary.org/works/${encodeURIComponent(workId)}/editions.json?limit=20`;

    const editionsResponse = await fetch(editionsUrl);

    if (!editionsResponse.ok) {
      throw new Error(`Open Library : ${editionsResponse.status}`);
    }

    const editionsData = await editionsResponse.json();

    // Récupérer les ISBN des différentes éditions
    const isbns = [
      ...new Set(
        (editionsData.entries || []).flatMap(edition => [
          ...(edition.isbn_13 || []),
          ...(edition.isbn_10 || [])
        ])
      )
    ].slice(0, 10);

    // Rechercher les disponibilités sur Archive.org
    const results = await Promise.all(
      isbns.map(async isbn => {
        const apiUrl = `https://openlibrary.org/api/volumes/brief/isbn/${encodeURIComponent(isbn)}.json`;

        const response = await fetch(apiUrl);

        if (!response.ok) return [];

        const data = await response.json();

        return (data.items || []).map(item => {
          const identifier = item.itemURL?.split('/stream/').pop();

          return {
            isbn,
            status: item.status,
            identifier,
            editionId: item['ol-edition-id'],
            workId: item['ol-work-id'],
            itemURL: item.itemURL,
            readerURL: item.status === 'full access' && identifier
              ? `https://archive.org/embed/${identifier}`
              : null
          };
        });
      })
    );

    const books = results.flat();

    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify({
      workId,
      available: books,
      total: books.length
    }));

  } catch (error) {
    console.error('Erreur disponibilités :', error);

    res.writeHead(500, {
      'Content-Type': 'application/json'
    });

    res.end(JSON.stringify({
      message: 'Erreur lors de la recherche des disponibilités.',
      error: error.message
    }));
  }
}




   // Route pour consulter un livre précis
  else if (method === 'GET' && /^\/books\/[^/]+$/.test(url.pathname)) {
    
    // Récupérer l'identifiant du livre depuis l'URL
    const bookKey = decodeURIComponent(url.pathname.slice('/books/'.length));
    console.log('URL reçue :', req.url);
    console.log('Identifiant décodé :', bookKey);
    const bookId = bookKey.split('/').pop();
    
    // Construire l'URL de l'API Open Library pour récupérer les détails du livre à partir de son identifiant
    const apiUrl = `https://openlibrary.org/works/${bookId}.json`;
    
     try {
        //Envoyer la requête
       const response = await fetch(apiUrl);
       console.log('URL Open Library :', apiUrl);
       console.log('Statut Open Library :', response.status);
       //Vérifier la réponse
        if (response.status === 404) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          message: 'Livre introuvable'
        }));
        return;
}

if (!response.ok) {
  res.writeHead(502, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    message: 'Erreur lors de la communication avec Open Library'
  }));
  return;
}

       //Récupérer les données
       const data = await response.json();


       //Retourner les données

        res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
        });

       res.end(JSON.stringify(data));
      
    } catch (error) {
      
      // Gérer les erreurs
      res.writeHead(500, {
        'Content-Type': 'application/json; charset=utf-8'
      });

      res.end(JSON.stringify({
        message: 'Une erreur est survenue lors de la récupération du livre.'
      }));

    }
  

 

  

  }

  // Route introuvable
  else {

    res.writeHead(404, {
      'Content-Type': 'text/plain; charset=utf-8'
    });

     res.end('Route introuvable.');

  }

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, '0.0.0.0', () => {
  console.log(`BookShelf démarré sur le port ${PORT}`);
});


/*
==================================================
1. CRÉATION D'UN SERVEUR WEB AVEC NODE.JS
==================================================

- createServer() : crée un serveur HTTP.
- req : représente la requête reçue par le serveur.
- res : représente la réponse envoyée au client.
- writeHead() : définit le statut HTTP et les en-têtes de la réponse.
- Content-Type : indique le type de contenu envoyé (JSON, texte, HTML...).
- write() : permet d'écrire des données dans la réponse.
- end() : termine la réponse HTTP.
- listen() : démarre le serveur sur un port.

STATUTS HTTP :
- 200 : requête réussie.
- 201 : ressource créée avec succès.
- 400 : requête incorrecte.
- 404 : ressource ou route introuvable.
- 500 : erreur interne du serveur.
- 502 : mauvaise réponse reçue d'un serveur externe.


==================================================
2. LES ROUTES HTTP
==================================================

- Une route associe une méthode HTTP et un chemin à un traitement.
- req.url : permet de récupérer l'URL demandée.
- req.method : permet de récupérer la méthode HTTP utilisée.
- URL() : permet de construire et analyser une URL.
- url.pathname : récupère le chemin de l'URL.
- url.searchParams : permet d'accéder aux paramètres de recherche.

LES PRINCIPALES MÉTHODES HTTP :
- GET : récupérer des informations.
- POST : envoyer des données pour créer une ressource.
- PUT : modifier une ressource.
- DELETE : supprimer une ressource.

IMPORTANT :
- Une route est identifiée par une méthode HTTP et un chemin.
- GET /books et POST /books sont deux routes différentes.
- if et else if permettent de déterminer quelle route exécuter.
- Chaque route doit retourner une réponse au client.


==================================================
3. CONNEXION À UNE API EXTERNE
==================================================

- Une API permet à différentes applications de communiquer et d'échanger des données.
- Une API externe est un service distant auquel notre backend fait appel.
- fetch() : permet d'envoyer une requête HTTP vers une API.
- await : attend le résultat d'une opération asynchrone.
- URLSearchParams : permet de gérer les paramètres d'une URL.
- response : représente la réponse reçue de l'API.
- response.ok : indique si la réponse HTTP est réussie (statut 200 à 299).
- response.status : permet de récupérer le statut HTTP.
- response.json() : convertit la réponse JSON en données JavaScript.

IMPORTANT :
- Notre backend communique avec Open Library pour récupérer les livres.
- fetch() permet d'interroger l'API externe.


==================================================
4. RÉCUPÉRATION ET TRAITEMENT DES DONNÉES
==================================================

- JSON : format courant d'échange de données entre applications.
- Les données reçues d'une API peuvent être transformées avant leur utilisation.
- map() : parcourt un tableau et retourne un nouveau tableau transformé.
- On peut sélectionner uniquement les propriétés nécessaires.
- On peut renommer et réorganiser les propriétés des données reçues.
- || [] : fournit un tableau vide si la valeur est absente.
- || null : fournit null si la valeur est absente.

IMPORTANT :
- Notre backend ne renvoie pas nécessairement toutes les données de l'API.
- Il peut adapter les données aux besoins de notre application.


==================================================
5. GESTION DES ERREURS
==================================================

- try : contient le code susceptible de provoquer une erreur.
- catch : récupère et permet de gérer les erreurs.
- if (!response.ok) : permet de détecter une réponse HTTP en erreur.
- return : permet de quitter le traitement en cours.

IMPORTANT :
- Une erreur HTTP et une erreur d'exécution ne sont pas exactement la même chose.
- Le backend doit renvoyer un statut HTTP adapté à la situation.
- Une erreur de communication avec une API externe doit être prise en compte.


==================================================
6. RÔLE DU BACKEND DANS BOOKSHELF
==================================================

Notre backend joue le rôle d'intermédiaire entre le frontend React et l'API Open Library.

Son fonctionnement :
1. Recevoir une requête du frontend.
2. Identifier la route correspondante.
3. Interroger Open Library si nécessaire.
4. Récupérer les données des livres.
5. Traiter et structurer les données.
6. Gérer les éventuelles erreurs.
7. Renvoyer une réponse au frontend au format JSON.

OBJECTIF :
- Centraliser le traitement des données.
- Séparer le frontend du backend.
- Permettre à React de communiquer avec notre serveur Node.js.

*/