
import { useState } from 'react';

function SearchBar({ onSearch }) {
  const [search, setSearch] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (search.trim()) {
      onSearch(search);
    }
  }

  return (
    <section className="bg-[#172C27] px-6 pb-20 pt-12 text-white">
      <div className="mx-auto max-w-4xl">

        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[#C5A46D]">
          Bienvenue dans votre bibliothèque
        </p>

        <h2 className="mb-4 text-3xl font-bold leading-tight md:text-5xl">
          Explorez. Découvrez. Lisez.
        </h2>

        <p className="mb-8 max-w-xl text-base leading-relaxed text-gray-300">
          Découvrez des milliers de livres et trouvez votre prochaine lecture.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-2 rounded-xl bg-white p-2 shadow-xl sm:flex-row"
        >
          <input
            type="text"
            placeholder="Rechercher un livre, un auteur..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="min-w-0 flex-1 rounded-lg px-4 py-3 text-gray-800 outline-none placeholder:text-gray-400"
          />

          <button
            type="submit"
            className="rounded-lg bg-[#C5A46D] px-7 py-3 font-semibold text-[#172C27] transition hover:bg-[#D6B982]"
          >
            Rechercher
          </button>
        </form>

      </div>
    </section>
  );
}

export default SearchBar;
