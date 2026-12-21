
function BookDetails({ book }) {
  if (!book) {
    return (
      <p className="text-center text-gray-500 py-10">
        Aucun livre sélectionné.
      </p>
    );
  }

  const handleReadBook = async () => {
  try {
    const isbn = Array.isArray(book.isbn)
      ? book.isbn[0]
      : book.isbn;

    if (!isbn) {
      alert("ISBN indisponible pour ce livre.");
      return;
    }

    const workId = book.id.split('/').pop();

    console.log('Chargement des disponibilités...');
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/books/availability?workId=${workId}`
    );

    const data = await response.json();
    console.log('Disponibilités reçues :', data);

    if (!response.ok) {
      throw new Error(data.error || data.message);
    }

    console.log('Disponibilités reçues :', data);

    const fullAccess = data.available?.find(
      item => item.readerURL
    );

    const borrowable = data.available?.find(
      item => item.itemURL && item.status.toLowerCase().includes("borrow")
    );

    if (fullAccess) {
      window.location.href = fullAccess.readerURL;
    } else if (borrowable) {
      window.location.href = borrowable.itemURL;
    } else {
      alert("Ce livre n'est pas actuellement disponible à la lecture.");
    }

  } catch (error) {
    console.error("Erreur de lecture :", error);
    alert("Impossible d'ouvrir ce livre : " + error.message);
  }
};

  return (
    <section className="max-w-5xl mx-auto px-6 py-12">

      <div className="bg-white rounded-2xl shadow-md p-6 md:p-10 flex flex-col md:flex-row gap-10">

        {/* Couverture du livre */}
        <div className="w-full md:w-1/3 flex justify-center">
          {book.coverId ? (
            <img
              src={`https://covers.openlibrary.org/b/id/${book.coverId}-L.jpg`}
              alt={`Couverture de ${book.title}`}
              className="w-64 h-80 object-contain rounded-lg"
            />
          ) : (
            <div className="w-64 h-80 bg-[#F8F7F3] rounded-lg flex items-center justify-center">
              <p className="text-gray-400 text-center">
                Couverture indisponible
              </p>
            </div>
          )}
        </div>

        {/* Informations du livre */}
        <div className="flex-1 space-y-5">

          <h1 className="text-3xl font-bold text-[#172C27]">
            {book.title}
          </h1>

          <p className="text-lg text-gray-600">
            Auteur : {book.author || 'Auteur inconnu'}
          </p>

          <p className="text-gray-500">
            Année de publication : {book.year || 'Inconnue'}
          </p>

          <div className="text-gray-600 leading-relaxed">
            <h2 className="font-semibold text-[#172C27] mb-2">
              Description
            </h2>
            <p>
              {typeof book.description === 'string'
                ? book.description
                : book.description?.value || 'Aucune description disponible.'}
            </p>
          </div>

          <div className="pt-4">
           <button
            onClick={handleReadBook}
            className="bg-[#172C27] text-white px-6 py-3 rounded-lg hover:bg-[#29463D] transition-colors"
           >
            Lire le livre
           </button>
          </div>

        </div>

      </div>
    </section>
  );
}

export default BookDetails;
