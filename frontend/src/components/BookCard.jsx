
function BookCard({ book, onClick }) {
  return (
    <article
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-100 cursor-pointer"
    >
      {/* Couverture du livre */}
      <div className="h-64 bg-[#F8F7F3] flex items-center justify-center p-4">
        {book.coverId ? (
          <img
            src={`https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`}
            alt={`Couverture de ${book.title}`}
            className="h-full max-w-full object-contain rounded-md"
          />
        ) : (
          <p className="text-sm text-gray-400 text-center">
            Couverture indisponible
          </p>
        )}
      </div>

      {/* Informations du livre */}
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-[#172C27] line-clamp-2">
          {book.title || 'Titre inconnu'}
        </h3>

        <p className="text-sm text-gray-600">
          {book.authors?.length
            ? book.authors.join(', ')
            : 'Auteur inconnu'}
        </p>

        <p className="text-xs text-gray-400">
          {book.year || 'Année inconnue'}
        </p>
      </div>
    </article>
  );
}

export default BookCard;
