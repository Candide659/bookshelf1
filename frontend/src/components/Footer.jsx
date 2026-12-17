
function Footer() {
  return (
    <footer className="bg-[#172C27] text-white py-8 mt-16">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-xl font-bold mb-3">
          Book<span className="text-[#C5A46D]">Shelf</span>
        </h2>

        <p className="text-sm text-gray-300">
          Votre bibliothèque numérique, accessible partout.
        </p>

        <div className="border-t border-gray-600 mt-6 pt-5">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} BookShelf. Tous droits réservés.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
