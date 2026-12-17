
function BookDetails({ book }) {
  if (!book) {
    return (
      <p className="text-center text-gray-500 py-10">
        Aucun livre sélectionné.
      </p>
    );
  }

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

          <div className="pt-4">
            <button className="bg-[#172C27] text-white px-6 py-3 rounded-lg hover:bg-[#29463D] transition-colors">
              Lire le livre
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

export default BookDetails;
