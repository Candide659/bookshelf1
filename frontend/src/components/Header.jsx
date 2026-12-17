
function Header() {
  return (
    <header className="bg-[#172C27] text-white shadow-md">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <a href="/bookshelf1/" className="text-2xl font-bold tracking-wide">
          Book<span className="text-[#C5A46D]">Shelf</span>
        </a>

        {/* Navigation */}
        <div className="flex items-center gap-8">
          <a
            href="/bookshelf1/"
            className="text-white hover:text-[#C5A46D] transition-colors"
          >
            Accueil
          </a>

          <a
            href="#bibliotheque"
            className="text-white hover:text-[#C5A46D] transition-colors"
          >
            Bibliothèque
          </a>
        </div>

      </nav>
    </header>
  );
}

export default Header;
