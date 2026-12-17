
import BookCard from './BookCard';

function BookList({ books, onBookClick }) {
  if (!books || books.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10">
        Aucun livre trouvé.
      </p>
    );
  }

  return (
    <section
      id="bibliotheque"
      className="max-w-7xl mx-auto px-6 py-10"
    >
      <h2 className="text-2xl font-bold text-[#172C27] mb-8">
        Notre bibliothèque
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onClick={() => onBookClick(book)}
          />
        ))}
      </div>
    </section>
  );
}

export default BookList;
